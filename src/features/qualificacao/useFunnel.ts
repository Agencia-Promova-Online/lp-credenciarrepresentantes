import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  computeMonthlyInvestment,
  EMPTY_ANSWERS,
  STEPS,
  TOTAL_STEPS,
  type Answers,
  type ChoiceOption,
  type ChoiceStep,
  type StepId,
} from './config';
import { buildPayload, postLead, postLeadWithTimeout } from './api';
import { track, trackCustom } from './tracking';
import { funnelCopy } from './copy';

const PROGRESS_KEY = 'qa_progress';
const LEAD1_KEY = 'qa_lead1_sent';
const PROGRESS_VERSION = 2;

type Mode = 'intro' | 'funnel';

type SavedProgress = { stepIndex: number; answers: Answers; version?: number };

function clampStep(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(Math.max(value, 0), TOTAL_STEPS - 1);
}

/** Ajusta o progresso salvo antes da remoção da etapa de depoimento. */
function migrateRemovedProofStep(value: number): number {
  return value > 4 ? value - 1 : value;
}

function loadProgress(): SavedProgress | null {
  try {
    const raw = sessionStorage.getItem(PROGRESS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    const storedIndex = Number(parsed.stepIndex ?? 0);
    const stepIndex =
      parsed.version === PROGRESS_VERSION ? storedIndex : migrateRemovedProofStep(storedIndex);
    return {
      stepIndex: clampStep(stepIndex),
      answers: { ...EMPTY_ANSWERS, ...(parsed.answers ?? {}) },
      version: PROGRESS_VERSION,
    };
  } catch {
    return null;
  }
}

function clearProgress() {
  try {
    sessionStorage.removeItem(PROGRESS_KEY);
  } catch {
    /* sessão indisponível */
  }
}

function readStepFromHash(): number | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#etapa-')) return null;
  const value = Number(hash.slice('#etapa-'.length));
  if (Number.isNaN(value)) return null;
  const state = window.history.state as { qa?: string; version?: number } | null;
  const oldFunnelEntry = state?.qa === 'funnel' && state.version !== PROGRESS_VERSION;
  const stepIndex = value - 1;
  return clampStep(oldFunnelEntry ? migrateRemovedProofStep(stepIndex) : stepIndex);
}

/** Lê o painel da intro a partir de `#secao-N` (1-based). */
function readSectionFromHash(): number | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#secao-')) return null;
  const value = Number(hash.slice('#secao-'.length));
  return Number.isNaN(value) ? null : Math.max(0, value - 1);
}

export function useFunnel() {
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>(() => (readStepFromHash() !== null ? 'funnel' : 'intro'));
  const [stepIndex, setStepIndex] = useState<number>(() => {
    const fromHash = readStepFromHash();
    if (fromHash !== null) return fromHash;
    return loadProgress()?.stepIndex ?? 0;
  });
  const [answers, setAnswers] = useState<Answers>(() => loadProgress()?.answers ?? { ...EMPTY_ANSWERS });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  /** Painel atual da intro. Persiste ao entrar/sair do funil para restaurar a posição. */
  const [introIndex, setIntroIndex] = useState<number>(() => readSectionFromHash() ?? 0);
  /** true depois que o usuário saiu da intro para o funil (controla a animação do hero). */
  const [introDeparted, setIntroDeparted] = useState(false);

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const stepRef = useRef(stepIndex);
  stepRef.current = stepIndex;
  const busyRef = useRef(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify({ version: PROGRESS_VERSION, stepIndex, answers }),
      );
    } catch {
      /* sessão indisponível */
    }
  }, [stepIndex, answers]);

  useEffect(() => {
    const onPop = () => {
      const fromHash = readStepFromHash();
      if (fromHash !== null) {
        setMode('funnel');
        setStepIndex(fromHash);
      } else {
        setMode('intro');
        const section = readSectionFromHash();
        if (section !== null) setIntroIndex(section);
      }
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const goTo = useCallback((value: number) => {
    const next = clampStep(value);
    window.history.pushState({ qa: 'funnel', version: PROGRESS_VERSION }, '', `#etapa-${next + 1}`);
    setStepIndex(next);
    window.scrollTo(0, 0);
  }, []);

  /** Troca o painel da intro usando replaceState (não empilha histórico). */
  const goToSection = useCallback((value: number) => {
    const next = Math.max(0, value);
    setIntroIndex(next);
    window.history.replaceState({ qa: 'intro' }, '', `#secao-${next + 1}`);
  }, []);

  const start = useCallback(() => {
    trackCustom('QualificacaoInicio');
    setIntroDeparted(true);
    setMode('funnel');
    window.history.pushState(
      { qa: 'funnel', version: PROGRESS_VERSION },
      '',
      `#etapa-${stepRef.current + 1}`,
    );
    window.scrollTo(0, 0);
  }, []);

  const back = useCallback(() => {
    window.history.back();
  }, []);

  const eliminate = useCallback(
    async (stepId: StepId, merged: Answers) => {
      setIsSubmitting(true);
      trackCustom('LeadDesqualificado', { motivo: stepId });
      const payload = buildPayload(merged, {
        stage: 'disqualified',
        qualified: false,
        perfil: 'triagem',
        disqualifiedBy: stepId,
      });
      await postLeadWithTimeout(payload, 1500);
      clearProgress();
      navigate('/obrigado?perfil=triagem', { replace: true });
    },
    [navigate],
  );

  const selectOption = useCallback(
    async (step: ChoiceStep, option: ChoiceOption) => {
      if (busyRef.current) return;
      busyRef.current = true;
      const merged = { ...answersRef.current, [step.field]: option.value };
      setAnswers(merged);

      if (option.out) {
        await eliminate(step.id, merged);
        return;
      }

      setIsSubmitting(true);
      trackCustom('QualificacaoEtapa', { etapa: stepRef.current + 1 });
      window.setTimeout(() => {
        busyRef.current = false;
        setIsSubmitting(false);
        goTo(stepRef.current + 1);
      }, 260);
    },
    [goTo, eliminate],
  );

  const confirmDecision = useCallback(() => {
    trackCustom('QualificacaoDecisao', {
      etapa: stepRef.current + 1,
      investimentoMensal: computeMonthlyInvestment(answersRef.current),
    });
    goTo(stepRef.current + 1);
  }, [goTo]);

  const declineDecision = useCallback(async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    await eliminate('decisao', answersRef.current);
  }, [eliminate]);

  const submitContact1 = useCallback(
    (patch: Partial<Answers>) => {
      const merged = { ...answersRef.current, ...patch };
      setAnswers(merged);
      trackCustom('QualificacaoEtapa', { etapa: 1 });

      let alreadySent = true;
      try {
        alreadySent = sessionStorage.getItem(LEAD1_KEY) === '1';
        if (!alreadySent) sessionStorage.setItem(LEAD1_KEY, '1');
      } catch {
        /* sessão indisponível */
      }

      if (!alreadySent) {
        const payload = buildPayload(merged, {
          stage: 'lead1',
          qualified: null,
          perfil: null,
          disqualifiedBy: null,
        });
        void postLead(payload, 1);
      }

      goTo(1);
    },
    [goTo],
  );

  const finish = useCallback(
    async (patch: Partial<Answers>) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setIsSubmitting(true);
      setSubmitError('');
      const merged = { ...answersRef.current, ...patch };
      setAnswers(merged);

      const payload = buildPayload(merged, {
        stage: 'complete',
        qualified: true,
        perfil: 'qualificado',
        disqualifiedBy: null,
      });
      const ok = await postLead(payload, 2, 600);

      if (!ok) {
        busyRef.current = false;
        setIsSubmitting(false);
        setSubmitError(funnelCopy.contato2.errors.submit);
        return;
      }

      clearProgress();
      track('Lead');
      navigate('/obrigado');
    },
    [navigate],
  );

  useEffect(() => {
    if (mode !== 'funnel') return;
    const onKey = (event: KeyboardEvent) => {
      const step = STEPS[stepRef.current];
      if (!step) return;
      const target = event.target as HTMLElement | null;
      const typing = !!target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName);
      if (typing) return;

      if (step.kind === 'choice') {
        const index = event.key.toUpperCase().charCodeAt(0) - 65;
        if (index >= 0 && index < step.options.length) {
          event.preventDefault();
          void selectOption(step, step.options[index]);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, selectOption]);

  return {
    mode,
    start,
    back,
    stepIndex,
    step: STEPS[stepIndex],
    answers,
    isSubmitting,
    submitError,
    total: TOTAL_STEPS,
    selectOption,
    confirmDecision,
    declineDecision,
    submitContact1,
    finish,
    introIndex,
    introDeparted,
    goToSection,
  };
}

import { funnelCopy } from './copy';

/**
 * Ativa a mesma transição de cobertura (slide-over de 700 ms) entre as etapas
 * do funil. Quando false, o funil volta ao fade com translateY de 14 px.
 */
export const COVER_STEPS: boolean = true;

/** Campos coletados no funil. As chaves são iguais às chaves do payload do webhook. */
export type FunnelField =
  | 'name'
  | 'whatsapp'
  | 'isRepresentative'
  | 'segment'
  | 'teamSize'
  | 'currentRevenue'
  | 'adBudget'
  | 'marketingTeamBudget'
  | 'email'
  | 'cnpj'
  | 'city'
  | 'state';

export type Answers = Record<FunnelField, string>;

export type ChoiceOption = {
  value: string;
  label: string;
  /** true = elimina o lead e envia para a triagem. */
  out?: boolean;
};

export type StepId =
  | 'contato1'
  | 'representante'
  | 'segmento'
  | 'time'
  | 'prova'
  | 'faturamento'
  | 'verba'
  | 'verbaTime'
  | 'decisao'
  | 'contato2';

export type ChoiceStep = {
  id: StepId;
  kind: 'choice';
  field: FunnelField;
  title: string;
  support: string;
  options: ChoiceOption[];
  progressLabel?: string;
};

export type Step =
  | ChoiceStep
  | { id: StepId; kind: 'contact1' }
  | { id: StepId; kind: 'contact2' }
  | { id: StepId; kind: 'proof'; progressLabel?: string }
  | { id: StepId; kind: 'decision'; progressLabel?: string };

/** Perguntas que eliminam o lead quando a opção escolhida está marcada como `out`. */
const OUT_OPTIONS: Partial<Record<StepId, string[]>> = {
  representante: ['nao_representante'],
  faturamento: ['nao-faturo'],
  verba: ['sem-verba'],
  verbaTime: ['time-nao'],
};

function withOutFlag(stepId: StepId, options: { value: string; label: string }[]): ChoiceOption[] {
  const outValues = OUT_OPTIONS[stepId] ?? [];
  return options.map((option) => ({ ...option, out: outValues.includes(option.value) }));
}

export const STEPS: Step[] = [
  { id: 'contato1', kind: 'contact1' },
  {
    id: 'representante',
    kind: 'choice',
    field: 'isRepresentative',
    title: funnelCopy.representante.title,
    support: funnelCopy.representante.support,
    options: withOutFlag('representante', funnelCopy.representante.options),
  },
  {
    id: 'segmento',
    kind: 'choice',
    field: 'segment',
    title: funnelCopy.segmento.title,
    support: funnelCopy.segmento.support,
    options: withOutFlag('segmento', funnelCopy.segmento.options),
  },
  {
    id: 'time',
    kind: 'choice',
    field: 'teamSize',
    title: funnelCopy.time.title,
    support: funnelCopy.time.support,
    options: withOutFlag('time', funnelCopy.time.options),
  },
  {
    id: 'prova',
    kind: 'proof',
    progressLabel: funnelCopy.header.progressLabels[5],
  },
  {
    id: 'faturamento',
    kind: 'choice',
    field: 'currentRevenue',
    title: funnelCopy.faturamento.title,
    support: funnelCopy.faturamento.support,
    options: withOutFlag('faturamento', funnelCopy.faturamento.options),
  },
  {
    id: 'verba',
    kind: 'choice',
    field: 'adBudget',
    title: funnelCopy.verba.title,
    support: funnelCopy.verba.support,
    options: withOutFlag('verba', funnelCopy.verba.options),
  },
  {
    id: 'verbaTime',
    kind: 'choice',
    field: 'marketingTeamBudget',
    title: funnelCopy.verbaTime.title,
    support: funnelCopy.verbaTime.support,
    options: withOutFlag('verbaTime', funnelCopy.verbaTime.options),
  },
  {
    id: 'decisao',
    kind: 'decision',
    progressLabel: funnelCopy.header.progressLabels[9],
  },
  { id: 'contato2', kind: 'contact2' },
];

export const TOTAL_STEPS = STEPS.length;

export const EMPTY_ANSWERS: Answers = {
  name: '',
  whatsapp: '',
  isRepresentative: '',
  segment: '',
  teamSize: '',
  currentRevenue: '',
  adBudget: '',
  marketingTeamBudget: '',
  email: '',
  cnpj: '',
  city: '',
  state: '',
};

/* ============================================================
   Cálculo do investimento médio mensal
   Ajuste os valores abaixo se a estimativa por faixa mudar.
   ============================================================ */

/** Estimativa de verba mensal de anúncios a partir da faixa escolhida. */
export const AD_BUDGET_MONTHLY: Record<string, number> = {
  '1200-3000': 2000,
  '3000-5000': 4000,
  '5000+': 6000,
};

/** Valor mensal do time de marketing escolhido. */
export const TEAM_BUDGET_MONTHLY: Record<string, number> = {
  'time-1500': 1500,
  'time-2000': 2000,
  'time-3000': 3000,
};

export function computeMonthlyInvestment(
  answers: Pick<Answers, 'adBudget' | 'marketingTeamBudget'>,
): number {
  const ad = AD_BUDGET_MONTHLY[answers.adBudget] ?? 0;
  const team = TEAM_BUDGET_MONTHLY[answers.marketingTeamBudget] ?? 0;
  return ad + team;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}

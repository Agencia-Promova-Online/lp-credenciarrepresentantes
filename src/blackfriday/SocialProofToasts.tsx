import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { SOCIAL_PROOF_ENDPOINT } from './config';
import { usePrefersReducedMotion } from './effects';
import { cx } from './ui';

type ProofEvent = {
  type: 'checkout' | 'purchase' | 'aggregate';
  name?: string;
  city?: string;
  uf?: string;
  plan?: string;
  minutesAgo?: number;
  count?: number;
};

function track(event: string, data?: Record<string, unknown>) {
  const target = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
  target.dataLayer = target.dataLayer ?? [];
  target.dataLayer.push({ event, ...data });
}

function locationOf(event: ProofEvent) {
  if (event.city && event.uf) return `${event.city}/${event.uf}`;
  if (event.city) return event.city;
  return 'sua região';
}

function formatMessage(event: ProofEvent) {
  const where = locationOf(event);
  if (event.type === 'purchase') {
    const who = event.name ? `${event.name} de ${where}` : `Um representante de ${where}`;
    const plan = event.plan ?? 'plano';
    const when = event.minutesAgo && event.minutesAgo > 0 ? `há ${event.minutesAgo} min` : 'agora';
    return `${who} garantiu o ${plan} ${when}`;
  }
  if (event.type === 'aggregate') {
    return `${event.count} representantes abriram o checkout na última hora`;
  }
  const who = event.name ? `${event.name} de ${where}` : `Um representante de ${where}`;
  return `${who} abriu o checkout agora`;
}

/** 5.13.3 — Notificações flutuantes com dados reais (sem eventos reais, nenhum aviso é exibido). */
export default function SocialProofToasts() {
  const reduced = usePrefersReducedMotion();
  const [events, setEvents] = useState<ProofEvent[]>([]);
  const [current, setCurrent] = useState<ProofEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    let active = true;
    fetch(SOCIAL_PROOF_ENDPOINT)
      .then((response) => (response.ok ? response.json() : null))
      .then((data: unknown) => {
        if (!active || !data) return;
        const raw = Array.isArray(data)
          ? data
          : Array.isArray((data as { events?: unknown }).events)
            ? ((data as { events: unknown[] }).events as ProofEvent[])
            : [];
        const usable = raw.filter((item) => item.type !== 'aggregate' || (item.count ?? 0) > 0);
        setEvents(usable);
      })
      .catch(() => {
        /* sem eventos reais: nada é exibido */
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (dismissed || events.length === 0) return;

    let showTimer = 0;
    let hideTimer = 0;

    const showNext = () => {
      const next = events[indexRef.current % events.length];
      indexRef.current += 1;
      setCurrent(next);
      setVisible(true);
      track('social_proof_shown', { message: formatMessage(next) });
      hideTimer = window.setTimeout(() => setVisible(false), 5000);
      const gap = 12000 + Math.random() * 8000;
      showTimer = window.setTimeout(showNext, 5000 + gap);
    };

    const initial = window.setTimeout(showNext, 6000);
    return () => {
      window.clearTimeout(initial);
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [events, dismissed]);

  if (!visible || !current) return null;

  const handleClose = () => {
    setVisible(false);
    setDismissed(true);
    track('social_proof_closed', { message: formatMessage(current) });
  };

  return (
    <div
      className={cx(
        'fixed bottom-4 left-4 right-4 z-40 sm:right-auto sm:max-w-[340px]',
        !reduced && 'bf-toast'
      )}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3 rounded-xl border border-[rgba(201,162,39,0.5)] bg-black/95 p-4 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur">
        <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-[#e8c766]" />
        <p className="flex-1 text-xs leading-relaxed text-[#e5e5e5]">{formatMessage(current)}</p>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fechar aviso"
          className="text-[#8f8f8f] transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

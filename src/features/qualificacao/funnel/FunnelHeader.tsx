import { ArrowLeft } from 'lucide-react';
import { funnelCopy } from '../copy';

type FunnelHeaderProps = {
  stepNumber: number;
  total: number;
  progressLabel?: string;
  onBack: () => void;
};

export default function FunnelHeader({ stepNumber, total, progressLabel, onBack }: FunnelHeaderProps) {
  const percent = Math.round((stepNumber / total) * 100);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--qa-border)] bg-[var(--qa-bg)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
        <button
          type="button"
          onClick={onBack}
          className="qa-focus-ring inline-flex items-center gap-2 rounded text-sm text-[var(--qa-muted)] transition-colors hover:text-[var(--qa-text)]"
        >
          <ArrowLeft className="h-4 w-4" />
          {funnelCopy.header.back}
        </button>
        <span className="text-xs font-medium text-[var(--qa-muted)]">
          {stepNumber} de {total}
        </span>
      </div>

      <div className="mx-auto max-w-3xl px-6">
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div className="qa-progress rounded-full" style={{ width: `${percent}%` }} />
        </div>
      </div>

      {progressLabel ? (
        <div className="mx-auto max-w-3xl px-6 pb-3 pt-2">
          <p className="text-xs font-semibold text-[var(--qa-gold-200)]">{progressLabel}</p>
        </div>
      ) : (
        <div className="pb-1" />
      )}
    </header>
  );
}

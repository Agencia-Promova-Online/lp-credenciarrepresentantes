import { ArrowRight, Check } from 'lucide-react';
import type { Answers } from '../config';
import { computeMonthlyInvestment, formatBRL } from '../config';
import { funnelCopy } from '../copy';

type StepDecisionProps = {
  answers: Answers;
  isSubmitting: boolean;
  onConfirm: () => void;
  onDecline: () => void;
};

export default function StepDecision({
  answers,
  isSubmitting,
  onConfirm,
  onDecline,
}: StepDecisionProps) {
  const total = computeMonthlyInvestment(answers);
  const title = funnelCopy.decisao.title.replace('{valor}', formatBRL(total));

  return (
    <div className="qa-step-enter">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--qa-gold-200)]">
        {funnelCopy.decisao.eyebrow}
      </p>
      <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl lg:text-4xl">{title}</h1>
      <p className="mt-3 text-sm text-[var(--qa-muted)]">{funnelCopy.decisao.support}</p>

      <div className="mt-8 rounded-2xl border border-[var(--qa-border)] bg-[var(--qa-card)] p-6">
        <p className="text-sm font-semibold text-[var(--qa-text)]">
          {funnelCopy.decisao.stepsTitle}
        </p>
        <ul className="mt-4 space-y-3">
          {funnelCopy.decisao.steps.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-[var(--qa-muted)]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--qa-gold-200)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 space-y-3">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onConfirm}
          className="qa-btn qa-btn-primary w-full"
        >
          {funnelCopy.decisao.confirm}
          <ArrowRight className="qa-btn-arrow h-4 w-4" />
        </button>
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onDecline}
          className="qa-btn qa-btn-secondary w-full"
        >
          {funnelCopy.decisao.decline}
        </button>
      </div>

      <p className="mt-4 text-center text-xs text-[var(--qa-muted)]">{funnelCopy.decisao.note}</p>
    </div>
  );
}

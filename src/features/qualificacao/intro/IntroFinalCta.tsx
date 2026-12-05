import { ArrowRight } from 'lucide-react';
import { finalCtaCopy } from '../copy';

type IntroFinalCtaProps = { onStart: () => void };

export default function IntroFinalCta({ onStart }: IntroFinalCtaProps) {
  return (
    <section id="qa-cta-final" className="border-t border-white/5 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{finalCtaCopy.title}</h2>

        <div className="mt-9 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="qa-btn qa-btn-primary w-full sm:w-auto"
          >
            {finalCtaCopy.cta}
            <ArrowRight className="qa-btn-arrow h-4 w-4" />
          </button>
          <p className="text-xs text-[var(--qa-muted)]">{finalCtaCopy.microcopy}</p>
        </div>
      </div>
    </section>
  );
}

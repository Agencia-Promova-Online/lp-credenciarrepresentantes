import { Check, X } from 'lucide-react';
import { audienceCopy } from '../copy';

export default function IntroAudience() {
  return (
    <section className="border-t border-white/5 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{audienceCopy.title}</h2>
        <p className="mt-4 max-w-2xl text-base text-[var(--qa-muted)]">{audienceCopy.subtitle}</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--qa-gold-500)]/40 bg-[var(--qa-card)] p-7">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[var(--qa-gold-200)]">
              <Check className="h-5 w-5" />
              {audienceCopy.yesTitle}
            </h3>
            <ul className="mt-5 space-y-4">
              {audienceCopy.yes.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--qa-muted)]">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--qa-gold-500)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--qa-border)] bg-[var(--qa-card)] p-7">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[var(--qa-muted)]">
              <X className="h-5 w-5" />
              {audienceCopy.noTitle}
            </h3>
            <ul className="mt-5 space-y-4">
              {audienceCopy.no.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--qa-muted)]">
                  <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--qa-muted)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

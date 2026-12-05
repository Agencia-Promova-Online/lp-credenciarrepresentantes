import { Check } from 'lucide-react';
import { deliverablesCopy } from '../copy';

export default function IntroDeliverables() {
  return (
    <section className="border-t border-white/5 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{deliverablesCopy.title}</h2>

        <ul className="mt-10 space-y-4">
          {deliverablesCopy.items.map((item) => (
            <li key={item} className="flex gap-3 text-base">
              <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--qa-gold-500)]" />
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-8 border-l-2 border-[var(--qa-border)] pl-5 text-xs leading-relaxed text-[var(--qa-muted)]">
          {deliverablesCopy.note}
        </p>
      </div>
    </section>
  );
}

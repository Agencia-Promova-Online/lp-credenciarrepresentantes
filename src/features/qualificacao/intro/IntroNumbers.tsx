import cliente1 from '../../../assets/Resultados/Cliente-1.png';
import cliente2 from '../../../assets/Resultados/Cliente-2.png';
import { numbersCopy } from '../copy';

const IMAGES = [cliente1, cliente2];

export default function IntroNumbers() {
  return (
    <section id="qa-resultados" className="border-t border-white/5 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-extrabold sm:text-4xl">{numbersCopy.title}</h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {numbersCopy.cards.map((card, index) => (
            <article
              key={card.value}
              className="overflow-hidden rounded-2xl border border-[var(--qa-border)] bg-[var(--qa-card)]"
            >
              <img
                src={IMAGES[index]}
                alt={`Print do CRM com ${card.value} ${card.label}`}
                className="w-full border-b border-[var(--qa-border)]"
                loading="lazy"
              />
              <div className="p-6">
                <p className="text-3xl font-extrabold text-[var(--qa-gold-200)]">{card.value}</p>
                <p className="text-sm text-[var(--qa-muted)]">{card.label}</p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-[var(--qa-muted)]">
                  <span>{card.deals}</span>
                  <span>{card.ticket}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-[var(--qa-muted)]">
          {numbersCopy.caption}
        </p>
      </div>
    </section>
  );
}

import { problemCopy } from '../copy';

export default function IntroProblem() {
  return (
    <section className="border-t border-white/5 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{problemCopy.title}</h2>
        <p className="mt-4 max-w-2xl text-base text-[var(--qa-muted)]">{problemCopy.subtitle}</p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {problemCopy.cards.map((card) => (
            <article
              key={card.title}
              className="rounded-2xl border border-[var(--qa-border)] bg-[var(--qa-card)] p-6"
            >
              <h3 className="text-lg font-bold">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--qa-muted)]">{card.text}</p>
            </article>
          ))}
        </div>

        <p className="mt-10 border-l-2 border-[var(--qa-gold-500)] pl-5 text-base font-medium text-[var(--qa-gold-100)]">
          {problemCopy.closing}
        </p>
      </div>
    </section>
  );
}

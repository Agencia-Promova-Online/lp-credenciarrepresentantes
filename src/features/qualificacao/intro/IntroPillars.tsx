import { pillarsCopy } from '../copy';

export default function IntroPillars() {
  return (
    <section className="border-t border-white/5 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{pillarsCopy.title}</h2>
        <p className="mt-4 max-w-2xl text-base text-[var(--qa-muted)]">{pillarsCopy.subtitle}</p>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2">
          {pillarsCopy.pillars.map((pillar) => (
            <li
              key={pillar.number}
              className="rounded-2xl border border-[var(--qa-border)] bg-[var(--qa-card)] p-7"
            >
              <span className="text-sm font-bold tracking-widest text-[var(--qa-gold-500)]">
                {pillar.number}
              </span>
              <h3 className="mt-3 text-xl font-bold">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--qa-muted)]">{pillar.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

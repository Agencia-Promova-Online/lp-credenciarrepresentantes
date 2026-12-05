import equipe from '../../../assets/img/foto-equipe.webp';
import { teamCopy } from '../copy';

export default function IntroTeam() {
  return (
    <section className="border-t border-white/5 px-6 py-10 md:py-28">
      <div className="mx-auto grid max-w-5xl items-center gap-5 md:grid-cols-2 md:gap-10">
        <img
          src={equipe}
          alt={teamCopy.alt}
          className="h-[36svh] w-full rounded-2xl border border-[var(--qa-border)] object-cover md:h-auto"
          loading="lazy"
        />
        <div>
          <h2 className="text-3xl font-extrabold sm:text-4xl">{teamCopy.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--qa-muted)]">{teamCopy.text}</p>
        </div>
      </div>
    </section>
  );
}

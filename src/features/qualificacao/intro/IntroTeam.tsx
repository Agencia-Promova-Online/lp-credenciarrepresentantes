import equipe from '../../../assets/img/foto-equipe.webp';
import { teamCopy } from '../copy';

export default function IntroTeam() {
  return (
    <section className="border-t border-white/5 px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <img
          src={equipe}
          alt={teamCopy.alt}
          className="w-full rounded-2xl border border-[var(--qa-border)]"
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

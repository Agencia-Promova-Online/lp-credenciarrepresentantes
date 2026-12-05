import videoEzequias from '../../../assets/videos/video-ezequias.mp4';
import videoEvellyn from '../../../assets/videos/video-evellyn.mp4';
import videoIsabela from '../../../assets/videos/Video-Isabela.mp4';
import ProofVideo from '../ProofVideo';
import { testimonialsCopy } from '../copy';

const SOURCES = [videoEzequias, videoEvellyn, videoIsabela];

export default function IntroTestimonials() {
  return (
    <section id="qa-depoimentos" className="border-t border-white/5 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{testimonialsCopy.title}</h2>
        <p className="mt-4 text-base text-[var(--qa-muted)]">{testimonialsCopy.subtitle}</p>

        <div className="qa-scroll-x mt-10 pb-2">
          {testimonialsCopy.items.map((item, index) => (
            <figure key={SOURCES[index]} className="w-[240px] sm:w-[280px]">
              <ProofVideo
                src={SOURCES[index]}
                label={`Depoimento de ${item.name}`}
                className="aspect-[9/16] w-full"
              />
              <figcaption className="mt-3">
                <p className="text-sm font-semibold">{item.name}</p>
                <p className="text-xs text-[var(--qa-muted)]">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-[var(--qa-muted)]">
          {testimonialsCopy.caption}
        </p>
      </div>
    </section>
  );
}

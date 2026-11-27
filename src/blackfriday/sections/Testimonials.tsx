import { Reveal, SectionHeading, TiltCard } from '../ui';
import videoFernanda from '../../assets/videos/Video-Fernanda.mp4';
import videoIsabela from '../../assets/videos/Video-Isabela.mp4';
import videoWilliams from '../../assets/videos/Video-Williams.mp4';

type Testimonial = {
  angle: string;
  operation: string;
  video: string;
  quote: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    angle: 'Volume',
    operation: 'Vende mais sem depender de indicação',
    video: videoFernanda,
    quote: 'Frase real a confirmar — como passou a vender mais sem depender de indicação.',
  },
  {
    angle: 'Previsibilidade',
    operation: 'Sabe quantos leads recebe na semana',
    video: videoIsabela,
    quote: 'Frase real a confirmar — hoje sabe quantos leads recebe na semana.',
  },
  {
    angle: 'Tempo',
    operation: 'Parou de correr atrás de cliente',
    video: videoWilliams,
    quote: 'Frase real a confirmar — parou de correr atrás de cliente e passou a atender quem chega.',
  },
];

/** 5.6 — Depoimentos de vendedores (somente falas reais, com autorização de nome e imagem). */
export default function Testimonials() {
  return (
    <section className="bg-[#f7f5f0] px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Depoimentos"
          title="O que dizem os"
          highlight="vendedores"
          subtitle="Três ângulos diferentes: volume, previsibilidade e tempo. Textos reais a confirmar com autorização de nome e imagem."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.angle} delay={index * 100} className="h-full">
              <TiltCard className="flex h-full flex-col overflow-hidden rounded-2xl border border-[rgba(201,162,39,0.4)] bg-white">
                <div className="relative aspect-[9/16] bg-black">
                  <video controls preload="metadata" playsInline className="h-full w-full object-cover">
                    <source src={item.video} type="video/mp4" />
                    Seu navegador não suporta o elemento de vídeo.
                  </video>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8a6d0b]">
                    {item.angle}
                  </span>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4a4a4a]">{item.quote}</p>
                  <div className="mt-5 border-t border-[rgba(201,162,39,0.3)] pt-4">
                    <div className="font-bold text-[#0a0a0a]">[nome a confirmar]</div>
                    <div className="text-sm text-[#6d6d6d]">{item.operation}</div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

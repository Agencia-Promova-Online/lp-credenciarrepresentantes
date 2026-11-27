import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button, Pill, Reveal } from '../ui';
import { usePointerParallax } from '../effects';
import { scrollToForm, scrollToOffer, WHATSAPP_URL } from '../config';

const PROOFS = [
  { value: 'R$ 7,2 mi', label: 'em vendas ganhas — Cliente 1' },
  { value: 'R$ 6,9 mi', label: 'em vendas ganhas — Cliente 2' },
];

/** 5.2 — Hero (sem vídeo), com prova social real abaixo do CTA. */
export default function Hero() {
  const pointerRef = usePointerParallax<HTMLDivElement>();

  return (
    <section className="bf-perspective relative overflow-hidden px-4 pb-16 pt-2 sm:pb-24 sm:pt-6">
      <div className="bf-orb left-[-12%] top-[-4rem] h-80 w-80 bg-[#c9a227]/25" aria-hidden="true" />
      <div
        className="bf-orb right-[-10%] top-24 h-72 w-72 bg-[#e8c766]/15"
        style={{ animationDelay: '2.5s' }}
        aria-hidden="true"
      />

      <div ref={pointerRef} className="relative mx-auto max-w-5xl text-center">
        <Reveal>
          <Pill className="mb-6">Oferta Black Friday</Pill>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mx-auto max-w-4xl text-[2rem] font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Representante que depende do orgânico as vendas morrem,{' '}
            <span className="bf-gold-text">com estrutura, escala com previsibilidade.</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#b8b8b8] sm:text-lg">
            Você precisa de uma maquina de geração de demanda, um metódo validado que tem ajudado mais de 40 representantes venderem de forma consistente!
            Essa é a melhor condição de <span className="font-semibold text-[#e8c766]">Black Friday</span> do mercado!.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button onClick={scrollToForm} className="w-full sm:w-auto">
Como entrar para essa estrutura?
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button variant="ghost" onClick={scrollToOffer} className="w-full sm:w-auto">
              Ver a oferta
            </Button>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            {PROOFS.map((proof) => (
              <div key={proof.label} className="text-center">
                <div className="bf-display text-3xl font-extrabold text-[#e8c766] sm:text-4xl">
                  {proof.value}
                </div>
                <div className="mt-1 text-xs text-[#b8b8b8] sm:text-sm">{proof.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={400}>
          <p className="mx-auto mt-6 max-w-2xl text-xs leading-relaxed text-[#8f8f8f] sm:text-sm">
         Resultado em vendas ganhas por dois clientes que operam com a nossa
            estrutura e metódo.
          </p>
        </Reveal>

        {WHATSAPP_URL && (
          <Reveal delay={460}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#b8b8b8] underline-offset-4 transition-colors hover:text-[#e8c766] hover:underline"
            >
              <MessageCircle className="h-4 w-4" />
              Prefere tirar dúvidas antes? Fale no WhatsApp
            </a>
          </Reveal>
        )}
      </div>

      <div className="bf-grid-floor" aria-hidden="true" />
    </section>
  );
}

import { ArrowRight, MessageCircle } from 'lucide-react';
import { CAMPAIGN_DEADLINE_LABEL, PRICE, scrollToForm, WHATSAPP_URL } from '../config';
import { Button, Reveal } from '../ui';

/** 5.12 — CTA final. */
export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[#0a0a0a] px-4 py-20 sm:py-28">
      <div className="bf-orb left-1/2 top-0 h-72 w-72 -translate-x-1/2 bg-[#c9a227]/20" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl">
            Quem espera a indicação aparecer continua no{' '}
            <span className="bf-gold-text">mesmo patamar.</span>
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#b8b8b8] sm:text-lg">
            A condição Black Friday acaba em {CAMPAIGN_DEADLINE_LABEL}. Depois dela, o valor volta a{' '}
            <span className="font-semibold text-white">{PRICE.real}</span> desde o primeiro mês.
          </p>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button onClick={scrollToForm} className="w-full sm:w-auto">
              Garantir minha vaga
              <ArrowRight className="h-5 w-5" />
            </Button>
            {WHATSAPP_URL && (
              <Button
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                Tirar dúvidas no WhatsApp
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

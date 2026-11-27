import { Check, Sparkles } from 'lucide-react';
import type { PlanId } from '../config';
import { CAMPAIGN_DEADLINE, PRICE, scrollToForm } from '../config';
import { useCountdown } from '../effects';
import { Button, CountdownDigits, Pill, Reveal, SectionHeading, TiltCard } from '../ui';

type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  from: string;
  to: string;
  toNote: string;
  features: string[];
  cta: string;
  featured: boolean;
};

const PLANS: Plan[] = [
  {
    id: 'mensal',
    name: 'Plano Mensal',
    tagline: 'Para começar agora e sentir o primeiro mês.',
    from: `De ${PRICE.real}`,
    to: `${PRICE.blackFriday} no 1º mês`,
    toNote: `A partir do 2º mês: ${PRICE.real}/mês, se você quiser continuar.`,
    features: [
      'Site profissional com formulário de captação',
      'Tráfego pago: 1 segmento e 4 criativos',
      'CRM Basic grátis por 30 dias',
    ],
    cta: 'Quero o Plano Mensal',
    featured: false,
  },
  {
    id: 'trimestral',
    name: 'Plano Trimestral',
    tagline: 'Para quem quer resultado de verdade.',
    from: `De ${PRICE.trimestralFull}`,
    to: `${PRICE.trimestralBlackFriday} à vista`,
    toNote: `3 × ${PRICE.blackFriday} — economia de ${PRICE.trimestralEconomia}.`,
    features: [
      'Tudo do Plano Mensal+',
      'CRM lite grátis nos 3 meses.',
      'SDR AI (Qualifica e Agenda Reunião) grátis nos 3 meses. ',
    ],
    cta: 'Quero o Plano Trimestral',
    featured: true,
  },
];

type Props = {
  selectedPlan: PlanId;
  onSelectPlan: (plan: PlanId) => void;
};

/** 5.8 — Oferta Black Friday. */
export default function Offer({ selectedPlan, onSelectPlan }: Props) {
  const countdown = useCountdown(CAMPAIGN_DEADLINE);
  const expired = countdown.expired;

  const values = [
    { value: countdown.days, label: 'dias' },
    { value: countdown.hours, label: 'horas' },
    { value: countdown.minutes, label: 'min' },
    { value: countdown.seconds, label: 'seg' },
  ];

  const handleSelect = (plan: PlanId) => {
    onSelectPlan(plan);
    scrollToForm();
  };

  return (
    <section id="bf-oferta" className="relative bg-[#0a0a0a] px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          tone="dark"
          eyebrow="Oferta Black Friday"
          title="Apenas"
          highlight="R$ 800 no primeiro mês"
          subtitle="Estrutura real de marketing e venda completo, com a melhor oferta de Black Friday, para você iniciar hoje de forma profissional."
        />

        <Reveal>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b8b8b8]">
              A oferta termina em
            </span>
            <CountdownDigits values={values} expired={expired} tone="dark" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {PLANS.map((plan, index) => {
            const isSelected = selectedPlan === plan.id;
            return (
              <Reveal key={plan.id} delay={index * 100}>
                <TiltCard
                  className={
                    'relative flex h-full flex-col rounded-2xl border bg-[#141414] p-8 ' +
                    (plan.featured
                      ? 'border-[rgba(201,162,39,0.6)] shadow-[0_30px_80px_-40px_rgba(232,199,102,0.6)]'
                      : 'border-[rgba(201,162,39,0.3)]')
                  }
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Pill>
                        <Sparkles className="h-3.5 w-3.5" />
                        Mais escolhido
                      </Pill>
                    </span>
                  )}

                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-1 text-sm text-[#b8b8b8]">{plan.tagline}</p>

                  <div className="mt-6">
                    {expired ? (
                      <>
                        <span className="text-xs uppercase tracking-[0.14em] text-[#b8b8b8]">
                          Valor normal
                        </span>
                        <div className="bf-display mt-1 text-4xl font-extrabold text-white">
                          {PRICE.real}
                          <span className="text-lg font-semibold text-[#b8b8b8]"> /mês</span>
                        </div>
                        <p className="mt-2 text-sm text-[#b8b8b8]">Condição Black Friday encerrada.</p>
                      </>
                    ) : (
                      <>
                        <span className="text-sm text-[#8f8f8f] line-through">{plan.from}</span>
                        <div className="bf-display mt-1 text-4xl font-extrabold text-[#e8c766]">
                          {plan.to}
                        </div>
                        <p className="mt-2 text-sm text-[#b8b8b8]">{plan.toNote}</p>
                      </>
                    )}
                  </div>

                  <ul className="mt-7 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-[#e5e5e5]">
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#c9a227]/20 text-[#e8c766]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => handleSelect(plan.id)}
                    variant={plan.featured ? 'gold' : 'ghost'}
                    className="mt-8 w-full"
                    ariaLabel={expired ? `Assinar o ${plan.name} por ${PRICE.real}/mês` : plan.cta}
                  >
                    {expired ? `Assinar por ${PRICE.real}/mês` : plan.cta}
                  </Button>

                  {isSelected && (
                    <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#e8c766]">
                      Plano selecionado
                    </p>
                  )}
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-base leading-relaxed text-[#b8b8b8]">
            O primeiro mês monta tudo e o tráfego amadurece depois.{' '}
            <span className="font-semibold text-white">Por isso quem quer resultado escolhe o Trimestral.</span>
          </p>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-[#8f8f8f]">
            Após o pagamento, você recebe no WhatsApp cadastrado o convite para um grupo exclusivo com a equipe
            responsável pela sua entrega. É ali dentro eles vão fazer todo acompanhamento, configurar sua estrutura de marketing e acompanha os prazos.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

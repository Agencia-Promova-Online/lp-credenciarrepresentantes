import { Reveal, SectionHeading } from '../ui';

const STEPS = [
  {
    number: '01',
    title: 'Escolha o plano e preencha o formulário',
    text: 'Selecione Mensal ou Trimestral na oferta e complete a qualificação.',
  },
  {
    number: '02',
    title: 'Pague na Peatch',
    text: 'O pagamento é processado com segurança na plataforma de checkout.',
  },
  {
    number: '03',
    title: 'Entre no grupo e faça o onboarding',
    text: 'Grupo de WhatsApp com a equipe de entregae criado automaticamente após o pagamento.',
  },
  {
    number: '04',
    title: 'Após a compra,7 dias no máximo as campanhas está no ar',
    text: 'Com o credenciamento aprovado na Eixo, a campanha entra no ar.',
  },
];

/** 5.9 — Como funciona. */
export default function HowItWorks() {
  return (
    <section className="bg-[#f7f5f0] px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Como funciona" title="Do cadastro à" highlight="campanha no ar" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 90}>
              <div className="h-full rounded-2xl border border-[rgba(201,162,39,0.35)] bg-white p-7 shadow-[0_20px_50px_-34px_rgba(10,10,10,0.45)]">
                <span className="bf-display text-4xl font-extrabold text-[#c9a227]">{step.number}</span>
                <h3 className="mt-4 text-base font-bold text-[#0a0a0a]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a4a4a]">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm font-semibold text-[#8a6d0b]">
            Nenhum anúncio vai ao ar antes da aprovação do credenciamento na Eixo.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

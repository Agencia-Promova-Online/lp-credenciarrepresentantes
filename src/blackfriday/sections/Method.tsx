import { Reveal, SectionHeading, TiltCard } from '../ui';

const PILLARS = [
  {
    number: '01',
    title: 'Geração de demanda',
    text: 'Estrutura todo o seu processo de aquisição para gerar demanda de forma previsível.',
    status: 'Incluído',
    detail: 'Tráfego pago, 1 segmento, 4 criativos.',
    included: true,
  },
  {
    number: '02',
    title: 'Infraestrutura de conversão',
    text: 'Estrutura o processo comercial para transformar leads em vendas.',
    status: 'Incluído',
    detail: 'Site e CRM.',
    included: true,
  },
  {
    number: '03',
    title: 'Capacitação técnica',
    text: 'Treinamento para vender com autoridade.',
    status: 'Incluído',
    detail: '',
    included: false,
  },
  {
    number: '04',
    title: 'Suporte estratégico',
    text: 'Acompanhamento contínuo da equipe.',
    status: 'Incluído',
    detail: '',
    included: false,
  },
];

/** 5.4 — O Método Eixo: os 4 pilares da escala. */
export default function Method() {
  return (
    <section className="bg-[#f7f5f0] px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="O Método Eixo"
          title="Os 4 pilares da"
          highlight="escala"
          subtitle="O método que organiza aquisição, conversão, capacitação e suporte para você sair da instabilidade."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, index) => (
            <Reveal key={pillar.number} delay={index * 90}>
              <TiltCard className="flex h-full flex-col rounded-2xl border border-[rgba(201,162,39,0.35)] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(10,10,10,0.4)]">
                <span className="bf-display text-4xl font-extrabold text-[#c9a227]">{pillar.number}</span>
                <h3 className="mt-4 text-lg font-bold text-[#0a0a0a]">{pillar.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4a4a4a]">{pillar.text}</p>
                <div className="mt-5 border-t border-[rgba(201,162,39,0.3)] pt-4">
                  <span
                    className={
                      'text-xs font-bold uppercase tracking-[0.14em] ' +
                      (pillar.included ? 'text-[#8a6d0b]' : 'text-[#9a9a9a]')
                    }
                  >
                    {pillar.status}
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#6d6d6d]">{pillar.detail}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

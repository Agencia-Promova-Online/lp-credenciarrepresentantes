import { ClipboardList, Target, TrendingUp, Users } from 'lucide-react';
import { Reveal, SectionHeading, TiltCard } from '../ui';

const PAINS = [
  {
    icon: Users,
    title: 'Falta de leads qualificados',
    text: 'Dependência de OLX, Canal Pro, marketplaces, indicação e prospecção orgânica, que não são escaláveis nem previsíveis.',
    deliverable: 'No plano: tráfego pago.',
  },
  {
    icon: Target,
    title: 'Campanhas que não convertem',
    text: 'Investimento em anúncios sem retorno por falta de qualificação técnica, estratégia com método e criativos profissionais.',
    deliverable: 'No plano: 4 criativos profissionais.',
  },
  {
    icon: ClipboardList,
    title: 'Falta de gestão',
    text: 'Leads se perdendo no funil por falta de acompanhamento e de ferramentas de controle.',
    deliverable: 'No plano: CRM Basic.',
  },
  {
    icon: TrendingUp,
    title: 'Dificuldade em escalar',
    text: 'O faturamento não cresce na proporção do esforço, e o resultado é estagnação e frustração.',
    deliverable: 'No plano: a estrutura completa.',
  },
];

/** 5.3 — A dor do representante. */
export default function Problem() {
  return (
    <section className="relative bg-[#0a0a0a] px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          tone="dark"
          eyebrow="A dor do representante"
          title="O problema dos representantes: você não tem problema de vendas, tem problema de"
          highlight="demanda."
          subtitle="A maioria dos representantes de consórcio está presa em um ciclo de instabilidade, sem conseguir escalar de forma consistente."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {PAINS.map((pain, index) => (
            <Reveal key={pain.title} delay={index * 90}>
              <TiltCard className="h-full rounded-2xl border border-[rgba(201,162,39,0.3)] bg-[#141414] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c9a227]/15 text-[#e8c766]">
                  <pain.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{pain.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b8b8b8]">{pain.text}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#e8c766]">
                  {pain.deliverable}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-12 rounded-2xl border border-[rgba(201,162,39,0.3)] bg-black p-7 text-center sm:p-9">
            <p className="text-lg font-semibold leading-relaxed text-white sm:text-xl">
              <span className="bf-gold-text">Sem estrutura profissional,</span> você está competindo com uma
              mão amarrada nas costas contra quem já tem uma estrutura profissional de marketing e vendas.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

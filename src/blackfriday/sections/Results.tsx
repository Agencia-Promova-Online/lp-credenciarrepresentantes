import { ShieldAlert } from 'lucide-react';
import { Reveal, SectionHeading, TiltCard } from '../ui';
import cliente1 from '../../assets/Resultados/Cliente-1.png';
import cliente2 from '../../assets/Resultados/Cliente-2.png';

const CLIENTS = [
  { label: 'Cliente 1', image: cliente1, sales: 'R$ 7.202.833,70', count: '19', ticket: 'R$ 379 mil' },
  { label: 'Cliente 2', image: cliente2, sales: 'R$ 6.933.471,82', count: '15', ticket: 'R$ 462 mil' },
];

/** 5.5 — Resultados reais de clientes. */
export default function Results() {
  return (
    <section className="bg-[#0a0a0a] px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          tone="dark"
          eyebrow="Prova social"
          title="Resultados de quem já opera com a"
          highlight="estrutura Eixo"
          subtitle="Panorama de vendas ganhas registradas no CRM de dois clientes."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {CLIENTS.map((client, index) => (
            <Reveal key={client.label} delay={index * 100}>
              <TiltCard className="rounded-2xl border border-[rgba(201,162,39,0.35)] bg-[#141414] p-8">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#e8c766]">
                  {client.label}
                </span>
                <img
                  src={client.image}
                  alt={`Print do CRM com as vendas ganhas do ${client.label}`}
                  loading="lazy"
                  className="mt-5 w-full rounded-xl border border-[rgba(201,162,39,0.3)]"
                />
                <div className="mt-5">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#b8b8b8]">Vendas ganhas</span>
                  <div className="bf-display mt-1 text-3xl font-extrabold text-[#e8c766] sm:text-4xl">
                    {client.sales}
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[rgba(201,162,39,0.25)] pt-5">
                  <div>
                    <span className="text-xs uppercase tracking-[0.14em] text-[#b8b8b8]">Nº de vendas</span>
                    <div className="mt-1 text-2xl font-bold text-white">{client.count}</div>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-[0.14em] text-[#b8b8b8]">Ticket médio</span>
                    <div className="mt-1 text-2xl font-bold text-white">{client.ticket}</div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[rgba(201,162,39,0.3)] bg-[#141414] p-5">
            <ShieldAlert className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#e8c766]" />
            <div className="text-xs leading-relaxed text-[#b8b8b8]">
              <p>
                Resultados de clientes específicos, sem garantia de resultado igual. Os prints do CRM serão
                publicados após tratamento dos dados (nomes de leads cobertos — LGPD) e legenda do período de
                apuração.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

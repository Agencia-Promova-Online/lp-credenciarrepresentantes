import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Reveal, SectionHeading } from '../ui';
import { PRICE } from '../config';

const DELIVERABLES = [
  {
    name: 'Site de alta conversão',
    what: 'Página de vendas do seu segmento feita estrategicamente para gerar conversão.',
    when: 'R$   1000/mês',
  },
  {
    name: 'Tráfego pago',
    what: '1 segmento, 4 criativos.',
    when: 'R$ 2500/mês',
  },
  {
    name: 'CRM Basic',
    what: `Gestão dos leads (${PRICE.crm}/mês depois do período grátis).`,
    when: 'R$ 197/mês',
  },
  {
    name: 'SDR AI Trabalha 24h/7d',
    what: 'Agente de AI que faz a qualificação e agendamento, deixando tudo pronto apenas para entrar fazer o fechamento da venda.',
    when: 'R$ 3000/anual',
  },
];

/** 5.7 — O que está incluso. */
export default function Included() {
  return (
    <section className="bg-[#f7f5f0] px-4 pb-20 pt-4 sm:pb-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="O que está incluso"
          title="Tudo o que você recebe no"
          highlight="plano"
        />

        <Reveal>
          <div className="mt-14 overflow-hidden rounded-2xl border border-[rgba(201,162,39,0.35)] bg-white shadow-[0_24px_60px_-40px_rgba(10,10,10,0.5)]">
            {DELIVERABLES.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-2 border-b border-[rgba(201,162,39,0.2)] p-6 last:border-b-0 sm:flex-row sm:items-start sm:gap-6 sm:p-7"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#fbf6e6] text-[#8a6d0b]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-[#0a0a0a]">{item.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4a4a4a]">{item.what}</p>
                </div>
                <div className="sm:w-64 sm:text-right">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6d6d6d]">
                    Prazo
                  </span>
                  <p className="mt-1 text-sm text-[#0a0a0a]">{item.when}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[rgba(201,162,39,0.35)] bg-white p-6">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6d6d6d]">
              Você pagaria:
            </span>
            <div className="bf-display mt-1 text-3xl font-extrabold text-[#0a0a0a]">
              R$ 5697
            </div>            
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-[rgba(201,162,39,0.45)] bg-[#fbf6e6] p-6">
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#8a6d0b]" />
            <p className="text-sm leading-relaxed text-[#6d5a12]">
              Mais o investimento em anúncios por conta do representante.
              e <span className="font-semibold">Não está incluída</span> no plano.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

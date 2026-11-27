import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PRICE } from '../config';
import { cx, Reveal, SectionHeading } from '../ui';

const FAQ_ITEMS = [
  {
    question: 'Tenho garantia de resultado?',
    answer:
      'Não. Entregamos a estrutura e as ferramente necessarias para você escalar e ter resultados com nosso acompanhamento. ',
  },
  
  {
    question: 'Quem paga os anúncios?',
    answer: 'O investimento em anúncios é feito exclusivamente pelo proprio cliente.',
  },
  {
    question: 'Posso cancelar?',
    answer: 'Sim, conforme o termo. Na compra online você também tem todos os seud direitos resguardados.',
  },
  {
    question: 'Quando o CRM passa a ser cobrado?',
    answer: `Só se você optar por continuar, a ${PRICE.crm}/mês. Avisamos 7 dias antes do fim do período de oferta.`,
  },
  {
    question: 'Em quanto tempo minha campanha vai ao ar?',
    answer: 'No maximo em 7 dias suas campanhas está no 100% rodando.',
  },
];

/** 5.11 — FAQ (acordeão). */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f7f5f0] px-4 pb-20 pt-4 sm:pb-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Dúvidas frequentes" title="Perguntas" highlight="frequentes" />

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={item.question} delay={index * 50}>
                <div className="overflow-hidden rounded-2xl border border-[rgba(201,162,39,0.35)] bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-bold text-[#0a0a0a]">{item.question}</span>
                    <ChevronDown
                      className={cx(
                        'h-5 w-5 flex-shrink-0 text-[#c9a227] transition-transform duration-300',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  <div className={cx('bf-accordion-body', isOpen && 'is-open')}>
                    <div>
                      <p className="px-6 pb-6 text-sm leading-relaxed text-[#4a4a4a]">{item.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

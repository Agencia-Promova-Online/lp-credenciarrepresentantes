import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqCopy } from '../copy';

export default function IntroFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-t border-white/5 px-6 py-10 md:py-28">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{faqCopy.title}</h2>

        <div className="mt-10 border-y border-white/10">
          {faqCopy.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q} className="border-b border-white/10 last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="qa-focus-ring flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-base font-semibold">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 flex-shrink-0 text-[var(--qa-gold-200)] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div className={`qa-accordion-body ${isOpen ? 'is-open' : ''}`}>
                  <div>
                    <p className="pb-5 text-sm leading-relaxed text-[var(--qa-muted)]">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

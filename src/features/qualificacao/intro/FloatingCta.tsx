import { useContext, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { floatingCtaCopy } from '../copy';
import { FullPageContext } from '../FullPageStack';

type FloatingCtaProps = { onStart: () => void };

/** Botão fixo no rodapé (mobile). Aparece a partir do painel 2 e some no CTA final. */
export default function FloatingCta({ onStart }: FloatingCtaProps) {
  const fullpage = useContext(FullPageContext);
  const stacked = fullpage?.stacked ?? false;
  const [scrollVisible, setScrollVisible] = useState(false);

  useEffect(() => {
    if (stacked) return;
    const onScroll = () => {
      const finalSection = document.getElementById('qa-cta-final');
      const finalVisible = finalSection
        ? finalSection.getBoundingClientRect().top < window.innerHeight * 0.9
        : false;
      setScrollVisible(window.scrollY > 700 && !finalVisible);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [stacked]);

  const visible =
    fullpage && stacked
      ? fullpage.active >= 1 && fullpage.active < fullpage.count - 1
      : scrollVisible;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[var(--qa-border)] bg-[var(--qa-bg)]/95 p-3 backdrop-blur transition-transform duration-300 lg:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <button type="button" onClick={onStart} className="qa-btn qa-btn-primary w-full">
        {floatingCtaCopy.label}
        <ArrowRight className="qa-btn-arrow h-4 w-4" />
      </button>
    </div>
  );
}

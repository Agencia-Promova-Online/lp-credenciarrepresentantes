import { ArrowRight, ChevronDown } from 'lucide-react';
import logo from '../../../assets/img/logo-eixo-branca.png';
import { heroCopy } from '../copy';
import { useFullPage } from '../FullPageStack';

/** Índice do painel de depoimentos na pilha da intro (0 = Hero). */
const TESTIMONIALS_INDEX = 4;

type IntroHeroProps = {
  onStart: () => void;
  /** Roda a sequência de entrada apenas no primeiro carregamento. */
  animateEntrance?: boolean;
};

export default function IntroHero({ onStart, animateEntrance = true }: IntroHeroProps) {
  const { goTo } = useFullPage();
  const itemClass = animateEntrance ? 'qa-intro-item' : '';
  const delay = (ms: number) => (animateEntrance ? { animationDelay: `${ms}ms` } : undefined);

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pb-16 pt-20 text-center">
      <img src={logo} alt="Eixo Consórcios" className="mb-10 h-9 w-auto" />

      <h1 className={`${itemClass} max-w-4xl text-4xl font-extrabold sm:text-5xl lg:text-6xl`} style={delay(0)}>
        {heroCopy.headline}
      </h1>

      <p
        className={`${itemClass} mt-6 max-w-2xl text-base text-[var(--qa-muted)] sm:text-lg`}
        style={delay(120)}
      >
        {heroCopy.subtitle}
      </p>

      <div className={`${itemClass} mt-9 flex w-full flex-col items-center gap-3`} style={delay(240)}>
        <button
          type="button"
          onClick={onStart}
          className="qa-btn qa-btn-primary w-full sm:w-auto"
        >
          {heroCopy.ctaPrimary}
          <ArrowRight className="qa-btn-arrow h-4 w-4" />
        </button>
        <p className="text-xs text-[var(--qa-muted)]">{heroCopy.microcopy}</p>
      </div>

      <button
        type="button"
        onClick={() => goTo(TESTIMONIALS_INDEX)}
        className={`${itemClass} qa-focus-ring mt-8 inline-flex items-center gap-2 rounded text-sm font-medium text-[var(--qa-gold-200)] transition-colors hover:text-[var(--qa-gold-100)]`}
        style={delay(360)}
      >
        {heroCopy.ctaSecondary}
        <ChevronDown className="h-4 w-4" />
      </button>
    </section>
  );
}

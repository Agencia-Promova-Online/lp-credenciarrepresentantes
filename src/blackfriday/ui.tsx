import type { ReactNode, CSSProperties, MouseEventHandler } from 'react';
import { useInView, useTilt } from './effects';

export function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ');
}

/* ------------------------------------------------------------------ */
/* Reveal — entrada suave ao entrar na viewport                        */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cx('bf-reveal', inView && 'is-visible', className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* TiltCard — cartão com inclinação 3D que segue o mouse               */
/* ------------------------------------------------------------------ */
export function TiltCard({
  children,
  className,
  max = 8,
  style,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  style?: CSSProperties;
}) {
  const ref = useTilt<HTMLDivElement>(max);

  return (
    <div ref={ref} className={cx('bf-tilt', className)} style={style}>
      {children}
      <span className="bf-tilt__glare" aria-hidden="true" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Botões                                                             */
/* ------------------------------------------------------------------ */
type ButtonProps = {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLElement>;
  href?: string;
  variant?: 'gold' | 'ghost' | 'dark';
  className?: string;
  ariaLabel?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
};

const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-bold ' +
  'transition-all duration-200 min-h-[52px] text-center leading-none';

const BUTTON_VARIANTS: Record<string, string> = {
  gold: 'bf-btn bg-gradient-to-r from-[#e8c766] to-[#c9a227] text-black shadow-[0_14px_38px_-16px_rgba(232,199,102,0.9)]',
  ghost:
    'border border-[rgba(201,162,39,0.45)] text-[#e8c766] bg-white/0 hover:bg-[rgba(201,162,39,0.12)] hover:border-[#e8c766]',
  dark: 'bf-btn bg-black text-[#e8c766] border border-[rgba(201,162,39,0.5)]',
};

export function Button({
  children,
  onClick,
  href,
  variant = 'gold',
  className,
  ariaLabel,
  target,
  rel,
  type = 'button',
}: ButtonProps) {
  const classes = cx(BUTTON_BASE, BUTTON_VARIANTS[variant], className);

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} aria-label={ariaLabel} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Selo pílula                                                        */
/* ------------------------------------------------------------------ */
export function Pill({
  children,
  tone = 'gold',
  className,
}: {
  children: ReactNode;
  tone?: 'gold' | 'dark' | 'light';
  className?: string;
}) {
  const tones: Record<string, string> = {
    gold: 'bg-gradient-to-r from-[#e8c766] to-[#c9a227] text-black',
    dark: 'bg-black/70 text-[#e8c766] border border-[rgba(201,162,39,0.4)]',
    light: 'bg-[#fbf6e6] text-[#8a6d0b] border border-[rgba(201,162,39,0.5)]',
  };

  return <span className={cx('bf-pill', tones[tone], className)}>{children}</span>;
}

/* ------------------------------------------------------------------ */
/* Cabeçalho de seção                                                 */
/* ------------------------------------------------------------------ */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  tone = 'light',
  align = 'center',
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  tone?: 'light' | 'dark';
  align?: 'center' | 'left';
}) {
  const isDark = tone === 'dark';

  return (
    <div className={cx('max-w-3xl', align === 'center' ? 'mx-auto text-center' : 'text-left')}>
      {eyebrow && (
        <Reveal>
          <span
            className={cx(
              'mb-5 inline-block text-[0.7rem] font-bold uppercase tracking-[0.28em]',
              isDark ? 'text-[#e8c766]' : 'text-[#8a6d0b]'
            )}
          >
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2
          className={cx(
            'text-3xl font-extrabold leading-[1.12] md:text-[2.85rem]',
            isDark ? 'text-white' : 'text-[#0a0a0a]'
          )}
        >
          {title} {highlight && <span className={isDark ? 'bf-gold-text' : 'text-[#8a6d0b]'}>{highlight}</span>}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={160}>
          <p
            className={cx(
              'mt-5 text-base leading-relaxed md:text-lg',
              isDark ? 'text-[#b8b8b8]' : 'text-[#4a4a4a]'
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Faixa em rolagem contínua                                          */
/* ------------------------------------------------------------------ */
export function Marquee({
  items,
  reverse = false,
  duration = 48,
  tilt = 0,
  className,
}: {
  items: string[];
  reverse?: boolean;
  duration?: number;
  tilt?: number;
  className?: string;
}) {
  const style = {
    '--bf-marquee-duration': `${duration}s`,
    transform: `rotate(${tilt}deg)`,
  } as CSSProperties;

  return (
    <div
      className={cx(
        'relative overflow-hidden bg-gradient-to-r from-[#c9a227] via-[#e8c766] to-[#c9a227] py-3.5',
        className
      )}
      style={style}
      aria-hidden="true"
    >
      <div className={cx('bf-marquee', reverse && 'bf-marquee--reverse')}>
        {[0, 1].map((groupIndex) => (
          <div key={groupIndex} className="bf-marquee__group">
            {items.map((item, index) => (
              <span
                key={`${groupIndex}-${index}`}
                className="flex shrink-0 items-center gap-4 px-6 text-sm font-extrabold uppercase tracking-[0.18em] text-black md:text-base"
              >
                {item}
                <span className="text-black/60">★</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bloco de contagem regressiva                                       */
/* ------------------------------------------------------------------ */
export function CountdownDigits({
  values,
  expired,
  tone = 'dark',
}: {
  values: Array<{ value: string; label: string }>;
  expired: boolean;
  tone?: 'dark' | 'light';
}) {
  if (expired) {
    return (
      <span
        className={cx(
          'bf-pill',
          tone === 'dark' ? 'bg-black/60 text-[#e8c766]' : 'bg-[#fbf6e6] text-[#8a6d0b]'
        )}
      >
        Encerrado
      </span>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {values.map((item, index) => (
        <div key={item.label} className="flex items-center gap-2">
          <div
            className={cx(
              'flex min-w-[54px] flex-col items-center rounded-lg px-2.5 py-1.5',
              tone === 'dark'
                ? 'bg-black/60 ring-1 ring-[rgba(201,162,39,0.35)]'
                : 'bg-white ring-1 ring-[rgba(201,162,39,0.45)]'
            )}
          >
            <span
              className={cx(
                'bf-display text-lg font-extrabold leading-none tabular-nums md:text-xl',
                tone === 'dark' ? 'text-[#e8c766]' : 'text-[#8a6d0b]'
              )}
            >
              {item.value}
            </span>
            <span
              className={cx(
                'mt-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em]',
                tone === 'dark' ? 'text-[#b8b8b8]' : 'text-[#6d6d6d]'
              )}
            >
              {item.label}
            </span>
          </div>
          {index < values.length - 1 && (
            <span className={cx('text-lg font-bold', tone === 'dark' ? 'text-[#c9a227]' : 'text-[#8a6d0b]')}>
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

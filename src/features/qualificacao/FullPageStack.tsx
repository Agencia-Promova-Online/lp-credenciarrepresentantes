import {
  Children,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

/* ============================================================
   FullPageStack — "full-page slide-over"
   Cada filho vira um painel de tela cheia. Um gesto (swipe, roda
   do mouse ou seta do teclado) dispara a troca: o painel seguinte
   sobe de baixo e cobre o atual em uma animação automática de
   700 ms. Não é scroll-linked — o movimento dispara e termina só.
   Sem biblioteca externa: apenas React + CSS.
   ============================================================ */

/** Tempo da animação (ms) usado pela trava de gestos. */
const LOCK_MS = 800;
/** Janela extra de bloqueio do wheel após a trava soltar (inércia do trackpad). */
const WHEEL_GRACE_MS = 150;
/** Distância mínima (px) de um swipe para valer como troca de painel. */
const SWIPE_MIN = 50;
/** DeltaY mínimo (px) da roda para valer como troca de painel. */
const WHEEL_MIN = 40;
/** Tolerância (px) para considerar o painel no topo/fim da rolagem. */
const EDGE = 2;

type FullPageContextValue = {
  active: number;
  count: number;
  /** true = modo empilhado (slide-over); false = fluxo normal (prefers-reduced-motion). */
  stacked: boolean;
  goTo: (index: number) => void;
  next: () => void;
  prev: () => void;
};

export const FullPageContext = createContext<FullPageContextValue | null>(null);

/** Acesso ao controle da pilha (goTo, índice ativo, etc.). */
export function useFullPage(): FullPageContextValue {
  const ctx = useContext(FullPageContext);
  if (!ctx) throw new Error('useFullPage precisa estar dentro de <FullPageStack>.');
  return ctx;
}

type FullPageStackProps = {
  children: ReactNode;
  /** Painel inicial (modo não controlado). Usado para abrir direto em #secao-N. */
  initialIndex?: number;
  /** Índice controlado (funil). Quando informado, o índice vem de fora. */
  index?: number;
  /** Notificado a cada troca de painel. */
  onIndexChange?: (index: number) => void;
  /** Liga os gestos (swipe, roda, teclado). Desligado no funil. */
  gestures?: boolean;
  /** Mostra o indicador lateral de bolinhas. Desligado no funil. */
  showDots?: boolean;
  /**
   * O que renderizar em modo fluxo (prefers-reduced-motion):
   * 'stack' = todos os painéis em sequência (intro); 'active' = só o ativo (funil).
   */
  flowMode?: 'stack' | 'active';
  /** Elemento fixo renderizado dentro do provider (ex.: CTA flutuante). */
  floating?: ReactNode;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function mediaMatches(query: string): boolean {
  return typeof window !== 'undefined' && window.matchMedia(query).matches;
}

export default function FullPageStack({
  children,
  initialIndex = 0,
  index,
  onIndexChange,
  gestures = true,
  showDots = true,
  flowMode = 'stack',
  floating,
}: FullPageStackProps) {
  const items = Children.toArray(children);
  const count = items.length;
  const controlled = index !== undefined;

  const [reduced, setReduced] = useState<boolean>(() => mediaMatches('(prefers-reduced-motion: reduce)'));
  const [compact, setCompact] = useState<boolean>(() => mediaMatches('(max-width: 767px)'));

  const stacked = !reduced;

  const [internalActive, setInternalActive] = useState(() => clamp(initialIndex, 0, Math.max(0, count - 1)));
  const active = clamp(controlled ? (index as number) : internalActive, 0, Math.max(0, count - 1));

  /** Índices que devem saltar sem transição (saltos distantes). */
  const [instant, setInstant] = useState<number[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(active);
  activeRef.current = active;
  const countRef = useRef(count);
  countRef.current = count;
  const stackedRef = useRef(stacked);
  stackedRef.current = stacked;
  const controlledRef = useRef(controlled);
  controlledRef.current = controlled;
  const onIndexChangeRef = useRef(onIndexChange);
  onIndexChangeRef.current = onIndexChange;

  const lockUntilRef = useRef(0);
  const touchRef = useRef<{ x: number; y: number; atTop: boolean; atBottom: boolean } | null>(null);
  const mountedRef = useRef(false);

  /* ---------- media queries ---------- */
  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cmp = window.matchMedia('(max-width: 767px)');
    const onRm = () => setReduced(rm.matches);
    const onCmp = () => setCompact(cmp.matches);
    onRm();
    onCmp();
    rm.addEventListener('change', onRm);
    cmp.addEventListener('change', onCmp);
    return () => {
      rm.removeEventListener('change', onRm);
      cmp.removeEventListener('change', onCmp);
    };
  }, []);

  /* ---------- limpa a marcação "instantânea" no frame seguinte ---------- */
  useEffect(() => {
    if (instant.length === 0) return;
    const id = window.requestAnimationFrame(() => setInstant([]));
    return () => window.cancelAnimationFrame(id);
  }, [instant]);

  /* ---------- estado de borda do painel (topo/fim) ---------- */
  const edgeState = useCallback((i: number) => {
    const panel = panelRefs.current[i];
    if (!panel) return { atTop: true, atBottom: true };
    return {
      atTop: panel.scrollTop <= EDGE,
      atBottom: panel.scrollTop + panel.clientHeight >= panel.scrollHeight - EDGE,
    };
  }, []);

  /* ---------- troca de painel ---------- */
  const commit = useCallback((target: number) => {
    const prev = activeRef.current;
    if (target === prev) return;

    // Em saltos distantes, os painéis intermediários pulam direto para a
    // posição final (sem animação). Só o destino sobe por cima.
    if (Math.abs(target - prev) > 1) {
      const from = Math.min(prev, target) + 1;
      const to = Math.max(prev, target) - 1;
      const list: number[] = [];
      for (let i = from; i <= to; i += 1) list.push(i);
      setInstant(list);
    } else {
      setInstant([]);
    }

    lockUntilRef.current = performance.now() + LOCK_MS;
    activeRef.current = target;
    onIndexChangeRef.current?.(target);
    if (!controlledRef.current) setInternalActive(target);
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const next = clamp(target, 0, countRef.current - 1);
      if (!stackedRef.current) {
        panelRefs.current[next]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (performance.now() < lockUntilRef.current) return;
      commit(next);
    },
    [commit],
  );

  const next = useCallback(() => goTo(activeRef.current + 1), [goTo]);
  const prev = useCallback(() => goTo(activeRef.current - 1), [goTo]);

  /* ---------- gestos ---------- */
  useEffect(() => {
    if (!stacked || !gestures) return;
    const node = containerRef.current;
    if (!node) return;

    const locked = () => performance.now() < lockUntilRef.current;

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) {
        touchRef.current = null;
        return;
      }
      const t = event.touches[0];
      const { atTop, atBottom } = edgeState(activeRef.current);
      touchRef.current = { x: t.clientX, y: t.clientY, atTop, atBottom };
    };

    const onTouchEnd = (event: TouchEvent) => {
      const start = touchRef.current;
      touchRef.current = null;
      if (!start || locked()) return;
      const t = event.changedTouches[0];
      if (!t) return;
      const dy = start.y - t.clientY;
      const dx = start.x - t.clientX;
      // Só troca se o movimento for claramente vertical (preserva o carrossel).
      if (Math.abs(dy) <= SWIPE_MIN || Math.abs(dy) <= Math.abs(dx)) return;
      if (dy > 0 && start.atBottom) next();
      else if (dy < 0 && start.atTop) prev();
    };

    const onWheel = (event: WheelEvent) => {
      const now = performance.now();
      if (now < lockUntilRef.current) {
        event.preventDefault();
        return;
      }
      // Ignora a inércia do trackpad logo após a trava soltar.
      if (now < lockUntilRef.current + WHEEL_GRACE_MS) return;
      if (Math.abs(event.deltaY) <= WHEEL_MIN) return;
      const { atTop, atBottom } = edgeState(activeRef.current);
      if (event.deltaY > 0 && atBottom) {
        event.preventDefault();
        next();
      } else if (event.deltaY < 0 && atTop) {
        event.preventDefault();
        prev();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
      if (locked()) return;
      const { atTop, atBottom } = edgeState(activeRef.current);
      if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ' || event.key === 'Spacebar') {
        if (atBottom) {
          event.preventDefault();
          next();
        }
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        if (atTop) {
          event.preventDefault();
          prev();
        }
      }
    };

    node.addEventListener('touchstart', onTouchStart, { passive: true });
    node.addEventListener('touchend', onTouchEnd, { passive: true });
    node.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      node.removeEventListener('touchstart', onTouchStart);
      node.removeEventListener('touchend', onTouchEnd);
      node.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [stacked, gestures, next, prev, edgeState]);

  /* ---------- efeitos por troca (inert, foco, vídeos, rolagem) ---------- */
  useEffect(() => {
    if (!stacked) return;

    panelRefs.current.forEach((panel, i) => {
      if (!panel) return;
      if (i === active) {
        panel.removeAttribute('inert');
        panel.removeAttribute('aria-hidden');
      } else {
        panel.setAttribute('inert', '');
        panel.setAttribute('aria-hidden', 'true');
        panel.querySelectorAll('video').forEach((video) => video.pause());
      }
    });

    const current = panelRefs.current[active];
    if (!current) return;

    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }

    current.scrollTop = 0;
    const title = current.querySelector<HTMLElement>('h1, h2, h3, [data-panel-title]');
    if (title) {
      title.setAttribute('tabindex', '-1');
      title.focus({ preventScroll: true });
    }
  }, [active, stacked]);

  const ctxValue = useMemo<FullPageContextValue>(
    () => ({ active, count, stacked, goTo, next, prev }),
    [active, count, stacked, goTo, next, prev],
  );

  /* ---------- modo fluxo normal (prefers-reduced-motion) ---------- */
  if (!stacked) {
    const list = flowMode === 'active' ? [items[active]] : items;
    return (
      <FullPageContext.Provider value={ctxValue}>
        {list.map((child, i) => {
          const index = flowMode === 'active' ? active : i;
          return (
            <div
              key={index}
              ref={(el) => {
                panelRefs.current[index] = el;
              }}
            >
              {child}
            </div>
          );
        })}
        {floating}
      </FullPageContext.Provider>
    );
  }

  /* ---------- modo empilhado (slide-over) ---------- */
  const panelStyle = (i: number): CSSProperties => {
    let transform = 'translateY(0)';
    if (i < active) {
      // Painel já coberto: encolhe um pouco (some no mobile).
      transform = compact ? 'translateY(0)' : 'translateY(0) scale(0.94)';
    } else if (i > active) {
      // Painel esperando: fica logo abaixo da tela.
      transform = 'translateY(100%)';
    }
    return {
      transform,
      zIndex: i,
      ...(instant.includes(i) ? { transition: 'none' } : null),
    };
  };

  const overlayOpacity = (i: number) => (!compact && i < active ? 0.45 : 0);

  return (
    <FullPageContext.Provider value={ctxValue}>
      <div ref={containerRef} className="qa-fullpage">
        {items.map((child, i) => (
          <div
            key={i}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            className="qa-fullpage__panel"
            style={panelStyle(i)}
          >
            {child}
            <div aria-hidden="true" className="qa-fullpage__overlay" style={{ opacity: overlayOpacity(i) }} />
          </div>
        ))}
      </div>

      {showDots && count > 1 ? (
        <nav className="qa-fullpage__dots" aria-label="Seções da página">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ir para a seção ${i + 1}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => goTo(i)}
              className={`qa-fullpage__dot${i === active ? ' is-active' : ''}`}
            />
          ))}
        </nav>
      ) : null}

      {floating}
    </FullPageContext.Provider>
  );
}

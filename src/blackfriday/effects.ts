import { useEffect, useRef, useState } from 'react';

/** Respeita a preferência do usuário por menos movimento. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener('change', handler);
    return () => query.removeEventListener('change', handler);
  }, []);

  return reduced;
}

/** Dispara uma única vez quando o elemento entra na viewport. */
export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -60px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/**
 * Parallax vertical por scroll. Aplica o deslocamento direto no elemento,
 * via requestAnimationFrame, sem re-render do React.
 */
export function useParallax<T extends HTMLElement>(strength = 0.16) {
  const ref = useRef<T | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
      el.style.transform = `translate3d(0, ${(-progress * strength * 100).toFixed(2)}px, 0)`;
    };

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (frame) window.cancelAnimationFrame(frame);
      el.style.transform = '';
    };
  }, [strength, reduced]);

  return ref;
}

/** Publica a posição do ponteiro em variáveis CSS (--bf-mx / --bf-my). */
export function usePointerParallax<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const onMove = (event: MouseEvent) => {
      const x = event.clientX / (window.innerWidth || 1) - 0.5;
      const y = event.clientY / (window.innerHeight || 1) - 0.5;
      el.style.setProperty('--bf-mx', x.toFixed(3));
      el.style.setProperty('--bf-my', y.toFixed(3));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced]);

  return ref;
}

/** Inclinação 3D que segue o mouse dentro do cartão. */
export function useTilt<T extends HTMLElement>(max = 9) {
  const ref = useRef<T | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const onMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / (rect.width || 1) - 0.5;
      const py = (event.clientY - rect.top) / (rect.height || 1) - 0.5;
      el.style.transform = `perspective(1100px) rotateY(${(px * max * 2).toFixed(2)}deg) rotateX(${(
        -py *
        max *
        2
      ).toFixed(2)}deg) translate3d(0, -6px, 0)`;
      el.style.setProperty('--bf-glare-x', `${((px + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--bf-glare-y', `${((py + 0.5) * 100).toFixed(1)}%`);
    };

    const onLeave = () => {
      el.style.transform = '';
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [max, reduced]);

  return ref;
}

/** Contagem regressiva para um instante único, igual para todos os visitantes. */
export function useCountdown(targetIso: string) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = Math.max(0, new Date(targetIso).getTime() - now);
  const total = Math.floor(diff / 1000);

  return {
    days: String(Math.floor(total / 86400)).padStart(2, '0'),
    hours: String(Math.floor((total % 86400) / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((total % 3600) / 60)).padStart(2, '0'),
    seconds: String(total % 60).padStart(2, '0'),
    expired: diff <= 0,
  };
}

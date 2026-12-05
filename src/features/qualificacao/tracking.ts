/**
 * Rastreamento do funil: Pixel do Meta e captura de atribuição.
 * Sem dependências novas. Tudo protegido contra ausência das globais.
 */

type FbqFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: FbqFn;
  }
}

export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  fbclid: string;
  fbp: string;
  fbc: string;
};

const ATTR_KEY = 'qa_attribution';

export const EMPTY_ATTRIBUTION: Attribution = {
  utm_source: '',
  utm_medium: '',
  utm_campaign: '',
  utm_content: '',
  utm_term: '',
  fbclid: '',
  fbp: '',
  fbc: '',
};

function readCookie(name: string): string {
  const match = document.cookie.match(new RegExp('(^|;\\s*)' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[2]) : '';
}

/** Lê UTMs/fbclid/cookies do Meta e guarda na sessão. Chamar uma vez no load. */
export function captureAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const attribution: Attribution = {
    utm_source: params.get('utm_source') ?? '',
    utm_medium: params.get('utm_medium') ?? '',
    utm_campaign: params.get('utm_campaign') ?? '',
    utm_content: params.get('utm_content') ?? '',
    utm_term: params.get('utm_term') ?? '',
    fbclid: params.get('fbclid') ?? '',
    fbp: readCookie('_fbp'),
    fbc: readCookie('_fbc'),
  };
  try {
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(attribution));
  } catch {
    /* sessão indisponível */
  }
  return attribution;
}

export function getAttribution(): Attribution {
  try {
    const raw = sessionStorage.getItem(ATTR_KEY);
    if (raw) return { ...EMPTY_ATTRIBUTION, ...(JSON.parse(raw) as Partial<Attribution>) };
  } catch {
    /* sessão indisponível */
  }
  return { ...EMPTY_ATTRIBUTION };
}

/** Evento padrão do Pixel. */
export function track(event: string, params?: Record<string, unknown>) {
  window.fbq?.('track', event, params);
}

/** Evento personalizado do Pixel. */
export function trackCustom(event: string, params?: Record<string, unknown>) {
  window.fbq?.('trackCustom', event, params);
}

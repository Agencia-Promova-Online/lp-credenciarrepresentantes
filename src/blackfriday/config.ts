/** Constantes de campanha compartilhadas pela página /blackfriday. */

/** Prazo único da campanha (horário de Brasília), igual para todos os visitantes. */
export const CAMPAIGN_DEADLINE = '2026-11-30T23:59:00-03:00';

export const CAMPAIGN_DEADLINE_LABEL = '30/11/2026, 23:59 (horário de Brasília)';

export const PRICE = {
  real: 'R$ 1.395',
  blackFriday: 'R$ 800',
  trimestralFull: 'R$ 4.185',
  trimestralBlackFriday: 'R$ 2.400',
  trimestralEconomia: 'R$ 1.785',
  crm: 'R$ 197',
} as const;

/** Links de checkout na Peatch — edite diretamente os links de cada plano abaixo. */
export const CHECKOUT_URLS = {
  mensal: 'https://pay.hypercash.com.br/pt/checkout/aaba3e75-6a0e-4dda-81bf-aae053cea467', // TODO: colar o link do checkout Peatch do plano mensal
  trimestral: 'https://pay.hypercash.com.br/pt/checkout/1e613ae4-d2d7-44d2-abe8-eb96ce695eae', // TODO: colar o link do checkout Peatch do plano trimestral
} as const;

/** WhatsApp comercial — cole o link do wa.me. */
export const WHATSAPP_URL = ''; // TODO: colar link do WhatsApp (ex.: https://wa.me/55DDDNUMERO)

/** Endpoint de prova social (somente dados reais; vazio = nenhum aviso exibido). */
export const SOCIAL_PROOF_ENDPOINT = '/api/social-proof';

/** Endpoint único do webhook do formulário (CRM/automação). */
export const FORM_WEBHOOK_URL = 'https://n8n.promovaonline.com.br/webhook/leads-lp-captarepresentantes';

/** Termo de compromisso — versão registrada no aceite e link do documento completo. */
export const TERM_VERSION = 'BF-2026-v1.1';
export const TERM_URL = '#'; // TODO: colar o link do documento do termo

export const FORM_SECTION_ID = 'bf-form';

/** Metadados dos planos usados na oferta e no formulário. */
export const PLAN_LABEL: Record<PlanId, string> = {
  mensal: 'Plano Mensal',
  trimestral: 'Plano Trimestral',
};

export const PLAN_CHECKOUT_LABEL: Record<PlanId, string> = {
  mensal: 'R$ 800 no 1º mês, depois R$ 1.395/mês',
  trimestral: 'R$ 2.400 à vista (3 × R$ 800)',
};

export function scrollToForm() {
  document.getElementById(FORM_SECTION_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function scrollToOffer() {
  document.getElementById('bf-oferta')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export type PlanId = 'mensal' | 'trimestral';

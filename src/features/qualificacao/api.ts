import { computeMonthlyInvestment } from './config';
import type { Answers } from './config';
import { getAttribution } from './tracking';

/** Em desenvolvimento usa o proxy; em produção vai direto ao n8n. */
const WEBHOOK_URL = import.meta.env.DEV
  ? '/api/webhook'
  : 'https://n8n.promovaonline.com.br/webhook/leads-lp-captarepresentantes';

export type LeadStage = 'lead1' | 'disqualified' | 'complete';

export type LeadPayload = Answers & {
  country: string;
  qualified: boolean | null;
  perfil: 'qualificado' | 'triagem' | null;
  disqualifiedBy: string | null;
  stage: LeadStage;
  monthlyInvestment: number;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  fbclid: string;
  fbp: string;
  fbc: string;
  url: string;
  timestamp: string;
  userAgent: string;
};

type PayloadMeta = {
  stage: LeadStage;
  qualified: boolean | null;
  perfil: 'qualificado' | 'triagem' | null;
  disqualifiedBy: string | null;
};

export function buildPayload(answers: Answers, meta: PayloadMeta): LeadPayload {
  const attr = getAttribution();
  return {
    ...answers,
    country: 'Brasil',
    qualified: meta.qualified,
    perfil: meta.perfil,
    disqualifiedBy: meta.disqualifiedBy,
    stage: meta.stage,
    monthlyInvestment: computeMonthlyInvestment(answers),
    utm_source: attr.utm_source,
    utm_medium: attr.utm_medium,
    utm_campaign: attr.utm_campaign,
    utm_content: attr.utm_content,
    utm_term: attr.utm_term,
    fbclid: attr.fbclid,
    fbp: attr.fbp,
    fbc: attr.fbc,
    url: window.location.href,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Envia o payload com retry. Nunca lança erro. */
export async function postLead(
  payload: LeadPayload,
  attempts = 3,
  delayMs = 600,
): Promise<boolean> {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) return true;
    } catch {
      /* tentativa seguinte */
    }
    if (attempt < attempts - 1) await sleep(delayMs);
  }
  return false;
}

/** Usado na eliminação: espera no máximo `timeoutMs` e segue em frente de qualquer forma. */
export async function postLeadWithTimeout(
  payload: LeadPayload,
  timeoutMs: number,
): Promise<boolean> {
  let ok = false;
  await Promise.race([
    postLead(payload, 1).then((result) => {
      ok = result;
    }),
    sleep(timeoutMs),
  ]);
  return ok;
}

import { useMemo, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { CheckCircle2, Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import type { PlanId } from '../config';
import {
  CHECKOUT_URLS,
  FORM_SECTION_ID,
  FORM_WEBHOOK_URL,
  PLAN_LABEL,
  TERM_URL,
  TERM_VERSION,
  WHATSAPP_URL,
} from '../config';
import { Button, Reveal, SectionHeading, cx } from '../ui';

const UFS = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR',
  'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO', 'Outro (exterior)',
];

const SELECT_PLACEHOLDER = 'Selecione uma opção';

type Contact = {
  name: string;
  whatsapp: string;
  email: string;
  city: string;
  uf: string;
  country: string;
};

type Qualification = {
  representante: string;
  segmento: string;
  vendedores: string;
  vendaMensal: string;
  leadsPorDia: string;
};

const initialContact: Contact = {
  name: '',
  whatsapp: '',
  email: '',
  city: '',
  uf: '',
  country: 'Brasil',
};

const initialQualification: Qualification = {
  representante: '',
  segmento: '',
  vendedores: '',
  vendaMensal: '',
  leadsPorDia: '',
};

const inputClass =
  'w-full rounded-[10px] border border-[#d9d9d9] bg-white px-4 py-3 text-sm text-[#0a0a0a] ' +
  'outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-[#c9a227] focus:ring-2 focus:ring-[#c9a227]/25';
const labelClass = 'mb-2 block text-sm font-semibold text-[#0a0a0a]';
const errorClass = 'mt-1 text-xs font-medium text-[#b00020]';

function maskPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function isValidWhatsapp(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function scoreLead(q: Qualification) {
  let score = 0;
  if (q.representante === 'sim_com_escritorio') score += 3;
  else if (q.representante === 'sim_sem_escritorio') score += 2;

  score += q.vendedores === 'somente_eu' ? 1 : 2;

  if (q.vendaMensal === '1m' || q.vendaMensal === '2m' || q.vendaMensal === '3m_mais') score += 3;
  else if (q.vendaMensal === '500k') score += 2;

  if (q.leadsPorDia !== '1_a_3') score += 2;

  return score;
}

function routeFor(score: number): 'qualificado' | 'parcial' | 'baixa' {
  if (score >= 8) return 'qualificado';
  if (score >= 4) return 'parcial';
  return 'baixa';
}

async function sendEvent(payload: Record<string, unknown>) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(FORM_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) return true;
    } catch {
      /* tentativa seguinte */
    }
    await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
  }
  return false;
}

function getUtmParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    source: params.get('utm_source') ?? '',
    medium: params.get('utm_medium') ?? '',
    campaign: params.get('utm_campaign') ?? '',
    content: params.get('utm_content') ?? '',
    term: params.get('utm_term') ?? '',
  };
}

function buildCheckoutUrl(plan: PlanId, contact: Contact, leadId: string) {
  const base = CHECKOUT_URLS[plan];
  if (!base) return '';
  const params = new URLSearchParams({
    name: contact.name,
    email: contact.email,
    whatsapp: contact.whatsapp,
    lead_id: leadId,
    ...getUtmParams(),
  });
  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}${params.toString()}`;
}

type Result = { route: 'qualificado' | 'parcial' | 'baixa'; score: number; plan: PlanId } | null;

type Props = {
  selectedPlan: PlanId;
  onChangePlan: (plan: PlanId) => void;
};

/** 5.10 + seção 6 — Formulário de qualificação em 2 etapas. */
export default function QualificationForm({ selectedPlan, onChangePlan }: Props) {
  const [step, setStep] = useState<1 | 2>(1);
  const [contact, setContact] = useState<Contact>(initialContact);
  const [qualification, setQualification] = useState<Qualification>(initialQualification);
  const [termAccepted, setTermAccepted] = useState(false);
  const [lgpdConsent, setLgpdConsent] = useState(false);
  const [socialProofConsent, setSocialProofConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<Result>(null);

  const leadId = useMemo(
    () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `lead-${Date.now()}`),
    []
  );

  const whatsappValid = isValidWhatsapp(contact.whatsapp);
  const emailValid = isValidEmail(contact.email);

  const step1Valid =
    contact.name.trim().length > 2 &&
    whatsappValid &&
    emailValid &&
    contact.city.trim().length > 1 &&
    contact.uf !== '' &&
    contact.country.trim().length > 1;

  const qualificationComplete =
    qualification.representante !== '' &&
    qualification.segmento !== '' &&
    qualification.vendedores !== '' &&
    qualification.vendaMensal !== '' &&
    qualification.leadsPorDia !== '';

  const canSubmit = qualificationComplete && termAccepted && lgpdConsent && !isSubmitting;

  const handleContact =
    (field: keyof Contact) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const rawValue = event.target.value;
      setContact((previous) => ({
        ...previous,
        [field]: field === 'whatsapp' ? maskPhone(rawValue) : rawValue,
      }));
    };

  const handleQualification =
    (field: keyof Qualification) => (event: ChangeEvent<HTMLSelectElement>) => {
      setQualification((previous) => ({ ...previous, [field]: event.target.value }));
    };

  const goToStep2 = async (event: FormEvent) => {
    event.preventDefault();
    if (!step1Valid) return;

    await sendEvent({
      event: 'lead_created',
      lead_id: leadId,
      timestamp: new Date().toISOString(),
      contact,
      consent: { lgpd: lgpdConsent },
      utm: getUtmParams(),
      page: { url: window.location.href, referrer: document.referrer },
    });

    setStep(2);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;

    setIsSubmitting(true);
    const score = scoreLead(qualification);
    const route = routeFor(score);
    const timestamp = new Date().toISOString();
    const utm = getUtmParams();

    const base = {
      lead_id: leadId,
      contact,
      qualification,
      score,
      route,
      plan_selected: selectedPlan,
      consent: { lgpd: lgpdConsent, social_proof: socialProofConsent },
      utm,
      page: { url: window.location.href, referrer: document.referrer },
      user_agent: navigator.userAgent,
    };

    await Promise.all([
      sendEvent({ event: 'lead_qualified', timestamp, ...base }),
      sendEvent({
        event: 'term_accepted',
        timestamp,
        accepted_at: timestamp,
        term_version: TERM_VERSION,
        ...base,
      }),
    ]);

    if (route === 'qualificado') {
      const checkoutUrl = buildCheckoutUrl(selectedPlan, contact, leadId);
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
        return;
      }
    }

    setResult({ route, score, plan: selectedPlan });
    setIsSubmitting(false);
  };

  if (result) {
    const isQualified = result.route === 'qualificado';
    return (
      <section id={FORM_SECTION_ID} className="bg-[#0a0a0a] px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[rgba(201,162,39,0.35)] bg-[#141414] p-8 text-center sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#c9a227]/15 text-[#e8c766]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h2 className="mt-6 text-2xl font-extrabold text-white sm:text-3xl">
            {isQualified ? 'Perfil aprovado. Siga para o pagamento.' : 'Recebemos seus dados.'}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#b8b8b8]">
            {isQualified
              ? `Plano ${PLAN_LABEL[result.plan]} selecionado. Finalize o pagamento na Peatch para garantir sua vaga.`
              : result.route === 'parcial'
                ? 'Nosso time vai falar com você no WhatsApp em instantes para tirar dúvidas e enviar o link de pagamento.'
                : 'Vamos te incluir no fluxo de conteúdo e avisar sobre a próxima condição.'}
          </p>
          {isQualified && !CHECKOUT_URLS[result.plan] && (
            <p className="mt-4 rounded-lg bg-[#fbf6e6] px-4 py-3 text-xs leading-relaxed text-[#8a6d0b]">
              Link de checkout do plano ainda não configurado. Preencha o link em
              CHECKOUT_URLS (src/blackfriday/config.ts) para o redirecionamento automático à Peatch.
            </p>
          )}
          {WHATSAPP_URL && (
            <Button
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              className="mt-8 w-full"
            >
              <MessageCircle className="h-5 w-5" />
              Falar com a equipe no WhatsApp
            </Button>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id={FORM_SECTION_ID} className="relative bg-[#0a0a0a] px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          tone="dark"
          eyebrow="Última etapa"
          title="Garanta sua vaga e siga para o"
          highlight="pagamento"
          subtitle="Leva menos de 1 minuto. Seus dados são protegidos pela LGPD."
        />

        <Reveal delay={80}>
          <div className="mt-12 rounded-2xl bg-white p-6 shadow-2xl sm:p-9">
            {/* Barra de progresso dourada */}
            <div className="mb-8">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#6d6d6d]">
                <span className={step === 1 ? 'text-[#8a6d0b]' : undefined}>1. Seus dados</span>
                <span className={step === 2 ? 'text-[#8a6d0b]' : undefined}>2. Qualificação</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#eee7d6]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#c9a227] to-[#e8c766] transition-all duration-500"
                  style={{ width: step === 1 ? '50%' : '100%' }}
                />
              </div>
            </div>

            {step === 1 ? (
              <form onSubmit={goToStep2} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="bf-name" className={labelClass}>
                    Nome completo *
                  </label>
                  <input
                    id="bf-name"
                    type="text"
                    value={contact.name}
                    onChange={handleContact('name')}
                    className={inputClass}
                    placeholder="Seu nome completo"
                    autoComplete="name"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="bf-whatsapp" className={labelClass}>
                      WhatsApp com DDD *
                    </label>
                    <input
                      id="bf-whatsapp"
                      type="tel"
                      value={contact.whatsapp}
                      onChange={handleContact('whatsapp')}
                      className={inputClass}
                      placeholder="(00) 00000-0000"
                      autoComplete="tel"
                      aria-invalid={contact.whatsapp !== '' && !whatsappValid}
                    />
                    {contact.whatsapp !== '' && !whatsappValid && (
                      <p className={errorClass}>Informe um WhatsApp válido com DDD.</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bf-email" className={labelClass}>
                      E-mail *
                    </label>
                    <input
                      id="bf-email"
                      type="email"
                      value={contact.email}
                      onChange={handleContact('email')}
                      className={inputClass}
                      placeholder="seu@email.com"
                      autoComplete="email"
                      aria-invalid={contact.email !== '' && !emailValid}
                    />
                    {contact.email !== '' && !emailValid && (
                      <p className={errorClass}>Informe um e-mail válido.</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="bf-city" className={labelClass}>
                      Cidade *
                    </label>
                    <input
                      id="bf-city"
                      type="text"
                      value={contact.city}
                      onChange={handleContact('city')}
                      className={inputClass}
                      placeholder="Sua cidade"
                      autoComplete="address-level2"
                    />
                  </div>

                  <div>
                    <label htmlFor="bf-uf" className={labelClass}>
                      Estado (UF) *
                    </label>
                    <select
                      id="bf-uf"
                      value={contact.uf}
                      onChange={handleContact('uf')}
                      className={inputClass}
                    >
                      <option value="">{SELECT_PLACEHOLDER}</option>
                      {UFS.map((uf) => (
                        <option key={uf} value={uf}>
                          {uf}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="bf-country" className={labelClass}>
                      País *
                    </label>
                    <input
                      id="bf-country"
                      type="text"
                      value={contact.country}
                      onChange={handleContact('country')}
                      className={inputClass}
                      autoComplete="country-name"
                    />
                  </div>
                </div>

                <Button type="submit" className={cx('w-full', !step1Valid && 'pointer-events-none opacity-50')}>
                  Continuar
                </Button>

                <p className="flex items-center justify-center gap-2 text-center text-xs text-[#6d6d6d]">
                  <Lock className="h-3.5 w-3.5" />
                  Seus dados são protegidos pela LGPD.
                </p>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="bf-p1" className={labelClass}>
                    P1. Você já atua como representante de consórcio? *
                  </label>
                  <select
                    id="bf-p1"
                    value={qualification.representante}
                    onChange={handleQualification('representante')}
                    className={inputClass}
                  >
                    <option value="">{SELECT_PLACEHOLDER}</option>
                    <option value="sim_com_escritorio">Sim, com escritório próprio</option>
                    <option value="sim_sem_escritorio">Sim, mas sem escritório</option>
                    <option value="nao_atuo">Ainda não, mas quero começar</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bf-p2" className={labelClass}>
                    P2. Qual segmento você trabalha hoje? *
                  </label>
                  <select
                    id="bf-p2"
                    value={qualification.segmento}
                    onChange={handleQualification('segmento')}
                    className={inputClass}
                  >
                    <option value="">{SELECT_PLACEHOLDER}</option>
                    <option value="imoveis">Imóveis</option>
                    <option value="veiculos_leves">Veículos leves</option>
                    <option value="pesados">Pesados</option>
                    <option value="motos">Motos</option>
                    <option value="servicos">Serviços</option>
                    <option value="mais_de_um">Mais de um segmento</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bf-p3" className={labelClass}>
                    P3. Quantos vendedores trabalham na sua operação atual? *
                  </label>
                  <select
                    id="bf-p3"
                    value={qualification.vendedores}
                    onChange={handleQualification('vendedores')}
                    className={inputClass}
                  >
                    <option value="">{SELECT_PLACEHOLDER}</option>
                    <option value="somente_eu">Somente eu</option>
                    <option value="2_a_5">2 a 5 vendedores</option>
                    <option value="mais_de_5">Mais de 5 vendedores</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bf-p4" className={labelClass}>
                    P4. Quanto você vende hoje com consórcio, por mês? *
                  </label>
                  <select
                    id="bf-p4"
                    value={qualification.vendaMensal}
                    onChange={handleQualification('vendaMensal')}
                    className={inputClass}
                  >
                    <option value="">{SELECT_PLACEHOLDER}</option>
                    <option value="abaixo_500k">Abaixo de 500 mil</option>
                    <option value="500k">500 mil</option>
                    <option value="1m">1 milhão</option>
                    <option value="2m">2 milhões</option>
                    <option value="3m_mais">3 milhões ou mais</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bf-p5" className={labelClass}>
                    P5. Quantos leads qualificados você deseja receber por dia? *
                  </label>
                  <select
                    id="bf-p5"
                    value={qualification.leadsPorDia}
                    onChange={handleQualification('leadsPorDia')}
                    className={inputClass}
                  >
                    <option value="">{SELECT_PLACEHOLDER}</option>
                    <option value="1_a_3">1 a 3</option>
                    <option value="4_a_10">4 a 10</option>
                    <option value="11_a_20">11 a 20</option>
                    <option value="mais_de_20">Mais de 20</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="bf-p6" className={labelClass}>
                    P6. Plano escolhido *
                  </label>
                  <select
                    id="bf-p6"
                    value={selectedPlan}
                    onChange={(event) => onChangePlan(event.target.value as PlanId)}
                    className={inputClass}
                  >
                    <option value="mensal">Plano Mensal</option>
                    <option value="trimestral">Plano Trimestral</option>
                  </select>
                </div>

                {/* Termo de compromisso */}
                <div className="rounded-xl border border-[rgba(201,162,39,0.45)] bg-[#fbf6e6] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-[#6d5a12]">Termo de compromisso</span>
                    <a
                      href={TERM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#8a6d0b] underline underline-offset-2"
                    >
                      Ler termo completo
                    </a>
                  </div>
                  <div className="mt-3 max-h-32 overflow-y-auto rounded-lg border border-[rgba(201,162,39,0.35)] bg-white p-3 text-xs leading-relaxed text-[#4a4a4a]">
                    <p>
                      Ao aderir ao plano, você contrata a estrutura de site, tráfego pago (1 segmento, 4
                      criativos), CRM Basic e onboarding com a equipe de entrega, sob a condição promocional
                      Black Friday. Não há garantia de resultado ou faturamento. A verba de mídia não está
                      incluída no plano. A veiculação de anúncios ocorre somente após a aprovação do
                      credenciamento na Eixo. O CRM passa a ser cobrado apenas se você optar por continuar,
                      com aviso prévio de 7 dias. Há direito de arrependimento em 7 dias na compra online
                      (CDC, art. 49).
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-start gap-3 text-sm text-[#0a0a0a]">
                    <input
                      type="checkbox"
                      checked={termAccepted}
                      onChange={(event) => setTermAccepted(event.target.checked)}
                      className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#c9a227]"
                    />
                    <span>Li e aceito o termo de compromisso. *</span>
                  </label>

                  <label className="flex items-start gap-3 text-sm text-[#0a0a0a]">
                    <input
                      type="checkbox"
                      checked={lgpdConsent}
                      onChange={(event) => setLgpdConsent(event.target.checked)}
                      className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#c9a227]"
                    />
                    <span>
                      Autorizo o contato e o tratamento dos meus dados conforme a Política de Privacidade
                      (LGPD). *
                    </span>
                  </label>

                  <label className="flex items-start gap-3 text-sm text-[#4a4a4a]">
                    <input
                      type="checkbox"
                      checked={socialProofConsent}
                      onChange={(event) => setSocialProofConsent(event.target.checked)}
                      className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#c9a227]"
                    />
                    <span>
                      Autorizo exibir meu primeiro nome e cidade em avisos nesta página. (opcional)
                    </span>
                  </label>
                </div>

                <Button type="submit" className={cx('w-full', !canSubmit && 'pointer-events-none opacity-50')}>
                  {isSubmitting ? 'Enviando...' : 'Finalizar e ir para o pagamento'}
                </Button>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full text-center text-xs font-semibold text-[#6d6d6d] underline underline-offset-4 transition-colors hover:text-[#8a6d0b]"
                >
                  Voltar para a etapa anterior
                </button>

                <p className="flex items-center justify-center gap-2 text-center text-xs text-[#6d6d6d]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Seus dados são protegidos pela LGPD.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

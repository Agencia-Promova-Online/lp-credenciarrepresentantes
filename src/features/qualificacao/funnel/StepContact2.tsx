import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Answers } from '../config';
import { funnelCopy } from '../copy';

const UFS = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR',
  'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
];

type ContactFields = Pick<Answers, 'email' | 'cnpj' | 'city' | 'state'>;

type StepContact2Props = {
  initial: ContactFields;
  isSubmitting: boolean;
  submitError: string;
  onSubmit: (patch: ContactFields) => void;
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function maskCnpj(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 14);
  let out = digits;
  if (digits.length > 2) out = `${digits.slice(0, 2)}.${digits.slice(2)}`;
  if (digits.length > 5) out = `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5)}`;
  if (digits.length > 8) out = `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`;
  if (digits.length > 12) out = `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12)}`;
  return out;
}

function isValidCnpj(value: string): boolean {
  return value.replace(/\D/g, '').length === 14;
}

export default function StepContact2({ initial, isSubmitting, submitError, onSubmit }: StepContact2Props) {
  const [email, setEmail] = useState(initial.email);
  const [cnpj, setCnpj] = useState(initial.cnpj);
  const [city, setCity] = useState(initial.city);
  const [state, setState] = useState(initial.state);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFields, string>>>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFields, string>> = {};
    if (!isValidEmail(email)) nextErrors.email = funnelCopy.contato2.errors.email;
    if (!isValidCnpj(cnpj)) nextErrors.cnpj = funnelCopy.contato2.errors.cnpj;
    if (city.trim().length < 2) nextErrors.city = funnelCopy.contato2.errors.city;
    if (!state) nextErrors.state = funnelCopy.contato2.errors.state;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      email: email.trim(),
      cnpj: cnpj.trim(),
      city: city.trim(),
      state,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="qa-step-enter">
      <h1 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">{funnelCopy.contato2.title}</h1>
      <p className="mt-3 text-sm text-[var(--qa-muted)]">{funnelCopy.contato2.support}</p>

      <div className="mt-10 space-y-8">
        <div>
          <label htmlFor="qa-email" className="sr-only">
            E-mail
          </label>
          <input
            id="qa-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={funnelCopy.contato2.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            className="qa-input"
          />
          {errors.email ? (
            <p className="mt-2 text-xs font-medium text-[var(--qa-danger)]">{errors.email}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="qa-cnpj" className="sr-only">
            CNPJ
          </label>
          <input
            id="qa-cnpj"
            name="cnpj"
            inputMode="numeric"
            autoComplete="off"
            value={cnpj}
            onChange={(event) => setCnpj(maskCnpj(event.target.value))}
            placeholder={funnelCopy.contato2.cnpjPlaceholder}
            aria-invalid={Boolean(errors.cnpj)}
            className="qa-input"
          />
          {errors.cnpj ? (
            <p className="mt-2 text-xs font-medium text-[var(--qa-danger)]">{errors.cnpj}</p>
          ) : null}
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <label htmlFor="qa-city" className="sr-only">
              Cidade
            </label>
            <input
              id="qa-city"
              name="city"
              autoComplete="address-level2"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder={funnelCopy.contato2.cityPlaceholder}
              aria-invalid={Boolean(errors.city)}
              className="qa-input"
            />
            {errors.city ? (
              <p className="mt-2 text-xs font-medium text-[var(--qa-danger)]">{errors.city}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="qa-state" className="sr-only">
              UF
            </label>
            <select
              id="qa-state"
              name="state"
              value={state}
              onChange={(event) => setState(event.target.value)}
              aria-invalid={Boolean(errors.state)}
              className="qa-input"
            >
              <option value="">{funnelCopy.contato2.ufPlaceholder}</option>
              {UFS.map((uf) => (
                <option key={uf} value={uf}>
                  {uf}
                </option>
              ))}
            </select>
            {errors.state ? (
              <p className="mt-2 text-xs font-medium text-[var(--qa-danger)]">{errors.state}</p>
            ) : null}
          </div>
        </div>
      </div>

      <button type="submit" disabled={isSubmitting} className="qa-btn qa-btn-primary mt-10 w-full">
        {isSubmitting ? funnelCopy.contato2.sending : funnelCopy.contato2.button}
        {!isSubmitting ? <ArrowRight className="qa-btn-arrow h-4 w-4" /> : null}
      </button>

      {submitError ? (
        <p className="mt-4 text-center text-sm font-medium text-[var(--qa-danger)]">{submitError}</p>
      ) : null}

      <p className="mt-4 text-center text-xs text-[var(--qa-muted)]">{funnelCopy.contato2.microcopy}</p>
      <p className="mt-2 text-center text-xs text-[var(--qa-muted)]">
        {funnelCopy.contato2.consentBefore}
        <Link to="/privacidade" className="underline hover:text-[var(--qa-gold-200)]">
          {funnelCopy.contato2.consentLink}
        </Link>
        {funnelCopy.contato2.consentAfter}
      </p>
    </form>
  );
}

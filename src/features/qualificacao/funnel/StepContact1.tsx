import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { funnelCopy } from '../copy';

type StepContact1Props = {
  initialName: string;
  initialWhatsapp: string;
  onSubmit: (patch: { name: string; whatsapp: string }) => void;
};

function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function isValidName(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length >= 3 && trimmed.includes(' ');
}

function isValidWhatsapp(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11;
}

export default function StepContact1({ initialName, initialWhatsapp, onSubmit }: StepContact1Props) {
  const [name, setName] = useState(initialName);
  const [whatsapp, setWhatsapp] = useState(initialWhatsapp);
  const [errors, setErrors] = useState<{ name?: string; whatsapp?: string }>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; whatsapp?: string } = {};
    if (!isValidName(name)) nextErrors.name = funnelCopy.contato1.nameError;
    if (!isValidWhatsapp(whatsapp)) nextErrors.whatsapp = funnelCopy.contato1.whatsappError;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSubmit({ name: name.trim(), whatsapp });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="qa-step-enter">
      <h1 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">{funnelCopy.contato1.title}</h1>
      <p className="mt-3 text-sm text-[var(--qa-muted)]">{funnelCopy.contato1.support}</p>

      <div className="mt-10 space-y-8">
        <div>
          <label htmlFor="qa-name" className="sr-only">
            Nome completo
          </label>
          <input
            id="qa-name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={funnelCopy.contato1.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            className="qa-input"
          />
          {errors.name ? (
            <p className="mt-2 text-xs font-medium text-[var(--qa-danger)]">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="qa-whatsapp" className="sr-only">
            WhatsApp com DDD
          </label>
          <input
            id="qa-whatsapp"
            name="whatsapp"
            inputMode="tel"
            autoComplete="tel"
            value={whatsapp}
            onChange={(event) => setWhatsapp(maskPhone(event.target.value))}
            placeholder={funnelCopy.contato1.whatsappPlaceholder}
            aria-invalid={Boolean(errors.whatsapp)}
            className="qa-input"
          />
          {errors.whatsapp ? (
            <p className="mt-2 text-xs font-medium text-[var(--qa-danger)]">{errors.whatsapp}</p>
          ) : null}
        </div>
      </div>

      <button type="submit" className="qa-btn qa-btn-primary mt-10 w-full">
        {funnelCopy.contato1.button}
        <ArrowRight className="qa-btn-arrow h-4 w-4" />
      </button>
    </form>
  );
}

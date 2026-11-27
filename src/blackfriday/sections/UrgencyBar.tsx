import { CAMPAIGN_DEADLINE, CAMPAIGN_DEADLINE_LABEL } from '../config';
import { useCountdown } from '../effects';
import { CountdownDigits } from '../ui';

/** 5.1 — Barra de urgência com contagem regressiva única (igual para todos os visitantes). */
export default function UrgencyBar() {
  const countdown = useCountdown(CAMPAIGN_DEADLINE);

  const values = [
    { value: countdown.days, label: 'dias' },
    { value: countdown.hours, label: 'horas' },
    { value: countdown.minutes, label: 'min' },
    { value: countdown.seconds, label: 'seg' },
  ];

  return (
    <div className="sticky top-0 z-50 border-b border-[rgba(201,162,39,0.3)] bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-2.5 text-center">
        <span className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-[#e8c766] sm:text-xs">
          Black Friday Eixo Representantes
        </span>
        <span className="hidden h-3.5 w-px bg-[rgba(201,162,39,0.4)] sm:block" aria-hidden="true" />
        <span className="text-[0.66rem] font-medium text-[#b8b8b8] sm:text-xs">
          Condição válida até {CAMPAIGN_DEADLINE_LABEL}
        </span>
        <CountdownDigits values={values} expired={countdown.expired} tone="dark" />
      </div>
    </div>
  );
}

import type { ChoiceOption, ChoiceStep } from '../config';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

type StepChoiceProps = {
  step: ChoiceStep;
  selected: string;
  disabled: boolean;
  onSelect: (option: ChoiceOption) => void;
};

export default function StepChoice({ step, selected, disabled, onSelect }: StepChoiceProps) {
  return (
    <div className="qa-step-enter">
      <h1 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">{step.title}</h1>
      <p className="mt-3 text-sm text-[var(--qa-muted)]">{step.support}</p>

      <div className="mt-8 space-y-3" role="group" aria-label={step.title}>
        {step.options.map((option, index) => (
          <button
            key={option.value}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(option)}
            aria-pressed={selected === option.value}
            className={`qa-option ${selected === option.value ? 'is-selected' : ''}`}
          >
            <span className="qa-option__badge">{LETTERS[index]}</span>
            <span className="text-sm font-medium sm:text-base">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

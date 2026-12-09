import type { CalculatorAction } from '@/lib/calculator';

type KeyTone = 'digit' | 'function' | 'operator' | 'equals';

type KeyDefinition = {
  label: string;
  ariaLabel: string;
  action: CalculatorAction;
  tone: KeyTone;
  span?: 'col-span-2' | 'col-span-3';
};

type CalculatorKeypadProps = {
  onAction: (action: CalculatorAction) => void;
};

const toneClasses: Record<KeyTone, string> = {
  digit: 'bg-background text-foreground hover:bg-surface-raised',
  function: 'bg-surface-raised text-muted-foreground hover:bg-background',
  operator: 'bg-surface-raised text-accent hover:bg-background',
  equals: 'bg-accent text-accent-foreground hover:brightness-110',
};

const baseKeyClass =
  'flex h-16 cursor-pointer items-center justify-center rounded-2xl font-sans text-2xl font-medium transition-colors duration-150 active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

function digitKey(digit: string): KeyDefinition {
  return { label: digit, ariaLabel: digit, action: { type: 'digit', digit }, tone: 'digit' };
}

const keypadKeys: KeyDefinition[] = [
  { label: 'C', ariaLabel: 'Clear', action: { type: 'clear' }, tone: 'function', span: 'col-span-3' },
  { label: '\u00f7', ariaLabel: 'Divide', action: { type: 'operator', operator: '/' }, tone: 'operator' },
  digitKey('7'),
  digitKey('8'),
  digitKey('9'),
  { label: '\u00d7', ariaLabel: 'Multiply', action: { type: 'operator', operator: '*' }, tone: 'operator' },
  digitKey('4'),
  digitKey('5'),
  digitKey('6'),
  { label: '\u2212', ariaLabel: 'Subtract', action: { type: 'operator', operator: '-' }, tone: 'operator' },
  digitKey('1'),
  digitKey('2'),
  digitKey('3'),
  { label: '+', ariaLabel: 'Add', action: { type: 'operator', operator: '+' }, tone: 'operator' },
  { ...digitKey('0'), span: 'col-span-2' },
  { label: '.', ariaLabel: 'Decimal point', action: { type: 'decimal' }, tone: 'digit' },
  { label: '=', ariaLabel: 'Equals', action: { type: 'equals' }, tone: 'equals' },
];

export function CalculatorKeypad({ onAction }: CalculatorKeypadProps) {
  return (
    <div className="mt-4 grid grid-cols-4 gap-3">
      {keypadKeys.map((keyDefinition) => (
        <button
          key={keyDefinition.ariaLabel}
          type="button"
          aria-label={keyDefinition.ariaLabel}
          onClick={() => onAction(keyDefinition.action)}
          className={`${baseKeyClass} ${toneClasses[keyDefinition.tone]} ${keyDefinition.span ?? ''}`}
        >
          {keyDefinition.label}
        </button>
      ))}
    </div>
  );
}

type CalculatorDisplayProps = {
  expression: string;
  value: string;
};

function getValueSizeClass(value: string): string {
  if (value.length > 12) return 'text-2xl';
  if (value.length > 8) return 'text-3xl';
  return 'text-5xl';
}

export function CalculatorDisplay({ expression, value }: CalculatorDisplayProps) {
  return (
    <div className="flex min-h-32 flex-col justify-end gap-2 rounded-2xl bg-background px-5 py-4">
      <p className="min-h-5 truncate text-right font-mono text-sm text-muted-foreground">{expression}</p>
      <output
        aria-live="polite"
        aria-atomic="true"
        className={`block break-all text-right font-mono font-medium tabular-nums text-foreground ${getValueSizeClass(value)}`}
      >
        {value}
      </output>
    </div>
  );
}

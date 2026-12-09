export type Operator = '+' | '-' | '*' | '/';

export type CalculatorAction =
  | { type: 'digit'; digit: string }
  | { type: 'decimal' }
  | { type: 'operator'; operator: Operator }
  | { type: 'equals' }
  | { type: 'clear' };

export interface CalculatorState {
  display: string;
  stored: number | null;
  operator: Operator | null;
  overwrite: boolean;
  error: boolean;
}

export const DIVIDE_BY_ZERO_MESSAGE = 'Cannot divide by zero';
const ERROR_DISPLAY = 'Error';
const MAX_DIGITS = 12;

export const initialState: CalculatorState = {
  display: '0',
  stored: null,
  operator: null,
  overwrite: false,
  error: false,
};

const errorState: CalculatorState = {
  ...initialState,
  display: ERROR_DISPLAY,
  overwrite: true,
  error: true,
};

export const operatorSymbols: Record<Operator, string> = {
  '+': '+',
  '-': '\u2212',
  '*': '\u00d7',
  '/': '\u00f7',
};

export function calculate(left: number, right: number, operator: Operator): number | null {
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      return right === 0 ? null : left / right;
  }
}

export function formatNumber(value: number): string {
  return String(Number(value.toPrecision(12)));
}

function inputDigit(state: CalculatorState, digit: string): CalculatorState {
  if (state.error) return { ...initialState, display: digit };
  if (state.overwrite) return { ...state, display: digit, overwrite: false };
  if (state.display === '0') return { ...state, display: digit };
  if (state.display.replace(/[-.]/g, '').length >= MAX_DIGITS) return state;
  return { ...state, display: `${state.display}${digit}` };
}

function inputDecimal(state: CalculatorState): CalculatorState {
  if (state.error) return { ...initialState, display: '0.' };
  if (state.overwrite) return { ...state, display: '0.', overwrite: false };
  if (state.display.includes('.')) return state;
  return { ...state, display: `${state.display}.` };
}

function chooseOperator(state: CalculatorState, operator: Operator): CalculatorState {
  if (state.error) return state;

  const current = Number(state.display);

  if (state.operator !== null && state.stored !== null && !state.overwrite) {
    const result = calculate(state.stored, current, state.operator);
    if (result === null) return errorState;
    return { display: formatNumber(result), stored: result, operator, overwrite: true, error: false };
  }

  return {
    ...state,
    stored: state.operator === null ? current : state.stored,
    operator,
    overwrite: true,
  };
}

function evaluate(state: CalculatorState): CalculatorState {
  if (state.error || state.operator === null || state.stored === null) return state;

  const result = calculate(state.stored, Number(state.display), state.operator);
  if (result === null) return errorState;

  return { ...initialState, display: formatNumber(result), overwrite: true };
}

export function calculatorReducer(state: CalculatorState, action: CalculatorAction): CalculatorState {
  switch (action.type) {
    case 'digit':
      return inputDigit(state, action.digit);
    case 'decimal':
      return inputDecimal(state);
    case 'operator':
      return chooseOperator(state, action.operator);
    case 'equals':
      return evaluate(state);
    case 'clear':
      return initialState;
  }
}

export function getExpression(state: CalculatorState): string {
  if (state.error) return DIVIDE_BY_ZERO_MESSAGE;
  if (state.stored === null || state.operator === null) return '';
  return `${formatNumber(state.stored)} ${operatorSymbols[state.operator]}`;
}

export function actionForKey(key: string): CalculatorAction | null {
  if (/^[0-9]$/.test(key)) return { type: 'digit', digit: key };

  switch (key) {
    case '.':
    case ',':
      return { type: 'decimal' };
    case '+':
    case '-':
    case '*':
    case '/':
      return { type: 'operator', operator: key as Operator };
    case 'Enter':
    case '=':
      return { type: 'equals' };
    case 'Escape':
    case 'Delete':
    case 'c':
    case 'C':
      return { type: 'clear' };
    default:
      return null;
  }
}

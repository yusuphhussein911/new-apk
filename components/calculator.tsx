'use client';

import { useEffect, useReducer } from 'react';
import { CalculatorDisplay } from '@/components/calculator-display';
import { CalculatorKeypad } from '@/components/calculator-keypad';
import { actionForKey, calculatorReducer, getExpression, initialState } from '@/lib/calculator';

export function Calculator() {
  const [state, dispatch] = useReducer(calculatorReducer, initialState);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const action = actionForKey(event.key);
      if (!action) return;

      event.preventDefault();
      dispatch(action);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="w-full max-w-xs rounded-3xl bg-surface p-4 shadow-xl">
      <CalculatorDisplay expression={getExpression(state)} value={state.display} />
      <CalculatorKeypad onAction={dispatch} />
    </div>
  );
}

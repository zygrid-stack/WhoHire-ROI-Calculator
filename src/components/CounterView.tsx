import React, { useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';

interface CounterLogEntry {
  id: string;
  action: string;
  value: number;
  time: string;
}

export function CounterView() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState<1 | 5 | 10>(1);
  const [history, setHistory] = useState<CounterLogEntry[]>([]);

  const recordAction = (action: string, nextValue: number) => {
    const time = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setHistory((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        action,
        value: nextValue,
        time,
      },
      ...prev.slice(0, 7),
    ]);
  };

  const handleUpdate = (delta: number, label: string) => {
    const next = count + delta;
    setCount(next);
    recordAction(label, next);
  };

  const handleReset = () => {
    setCount(0);
    recordAction('Reset to 0', 0);
  };

  return (
    <section aria-labelledby="counter-heading" className="space-y-6">
      <div>
        <h1
          id="counter-heading"
          className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-slate-100"
        >
          Interactive Counter
        </h1>
        <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400">
          State demonstration with configurable step increments and action log.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-500 dark:text-slate-400">
              Current Value
            </span>
            <div
              role="group"
              aria-label="Step size"
              className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-100 p-1 dark:border-slate-800 dark:bg-slate-950"
            >
              {([1, 5, 10] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setStep(size)}
                  className={`min-h-[30px] rounded-md px-2.5 py-1 font-mono text-xs tabular-nums transition-colors duration-150 ${
                    step === size
                      ? 'bg-white text-neutral-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                      : 'text-neutral-600 hover:text-neutral-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  +{size}
                </button>
              ))}
            </div>
          </div>

          <div className="my-10 text-center">
            <span className="font-mono text-6xl font-semibold tracking-tight tabular-nums text-neutral-900 dark:text-slate-100">
              {count}
            </span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleUpdate(-step, `Decremented by ${step}`)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono tabular-nums">{step}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={() => handleUpdate(step, `Incremented by ${step}`)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus-visible:ring-offset-slate-900 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono tabular-nums">{step}</span>
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3 dark:border-slate-800">
            <h2 className="text-sm font-medium text-neutral-900 dark:text-slate-100">
              Recent Changes
            </h2>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setHistory([])}
                className="text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-900 dark:text-slate-400 dark:hover:text-slate-100"
              >
                Clear Log
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="px-4 py-12 text-center text-sm text-neutral-500 dark:text-slate-400">
              Use the counter controls to record state updates here.
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200 dark:divide-slate-800">
              {history.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate text-neutral-800 dark:text-slate-200">
                      {entry.action}
                    </p>
                    <p className="font-mono text-xs tabular-nums text-neutral-500 dark:text-slate-400">
                      {entry.time}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-medium tabular-nums text-neutral-900 dark:text-slate-100">
                    {entry.value}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

import React, { useMemo, useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';

interface NotesViewProps {
  note: string;
  onChangeNote: (value: string) => void;
}

export function NotesView({ note, onChangeNote }: NotesViewProps) {
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = note.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = note.length;
    const lines = note ? note.split('\n').length : 0;
    return { words, chars, lines };
  }, [note]);

  const handleCopy = async () => {
    if (!note) return;
    try {
      await navigator.clipboard.writeText(note);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section aria-labelledby="notes-heading" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h1
            id="notes-heading"
            className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-slate-100"
          >
            Scratchpad
          </h1>
          <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400">
            Plain-text notes automatically saved in your browser.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-slate-400 font-mono tabular-nums">
          <span>{stats.words} words</span>
          <span aria-hidden="true">·</span>
          <span>{stats.chars} chars</span>
          <span aria-hidden="true">·</span>
          <span>{stats.lines} lines</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-2.5 dark:border-slate-800">
          <span className="text-xs font-medium text-neutral-500 dark:text-slate-400">
            Draft Pad
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!note}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onChangeNote('')}
              disabled={!note}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors duration-150 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-red-950/40 dark:hover:text-red-400 whitespace-nowrap shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <label htmlFor="scratchpad-textarea" className="sr-only">
          Scratchpad notes
        </label>
        <textarea
          id="scratchpad-textarea"
          value={note}
          onChange={(e) => onChangeNote(e.target.value)}
          rows={14}
          placeholder="Write meeting notes, outlines, or quick reminders..."
          className="block w-full resize-y bg-transparent p-4 text-sm leading-relaxed text-neutral-900 placeholder:text-neutral-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
        />
      </div>
    </section>
  );
}

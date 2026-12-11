import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  Bookmark,
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  Edit3,
  FileText,
  Filter,
  Folder,
  Home,
  Layers,
  Moon,
  Plus,
  Search,
  Settings,
  Share2,
  Star,
  Sun,
  Trash2,
  Upload,
  X,
  type LucideIcon,
} from 'lucide-react';

interface IconEntry {
  name: string;
  category: string;
  Icon: LucideIcon;
}

const ICON_CATALOG: IconEntry[] = [
  { name: 'Home', category: 'Navigation', Icon: Home },
  { name: 'Search', category: 'Actions', Icon: Search },
  { name: 'Plus', category: 'Actions', Icon: Plus },
  { name: 'Check', category: 'Status', Icon: Check },
  { name: 'X', category: 'Actions', Icon: X },
  { name: 'Trash2', category: 'Actions', Icon: Trash2 },
  { name: 'Edit3', category: 'Editing', Icon: Edit3 },
  { name: 'Copy', category: 'Editing', Icon: Copy },
  { name: 'Calendar', category: 'Time', Icon: Calendar },
  { name: 'Clock', category: 'Time', Icon: Clock },
  { name: 'Folder', category: 'Files', Icon: Folder },
  { name: 'FileText', category: 'Files', Icon: FileText },
  { name: 'Bookmark', category: 'Saved', Icon: Bookmark },
  { name: 'Star', category: 'Saved', Icon: Star },
  { name: 'Bell', category: 'Alerts', Icon: Bell },
  { name: 'Settings', category: 'System', Icon: Settings },
  { name: 'Sun', category: 'Theme', Icon: Sun },
  { name: 'Moon', category: 'Theme', Icon: Moon },
  { name: 'Filter', category: 'Controls', Icon: Filter },
  { name: 'ArrowUpRight', category: 'Navigation', Icon: ArrowUpRight },
  { name: 'Download', category: 'Transfer', Icon: Download },
  { name: 'Upload', category: 'Transfer', Icon: Upload },
  { name: 'Share2', category: 'Transfer', Icon: Share2 },
  { name: 'Layers', category: 'Layout', Icon: Layers },
];

export function IconsView() {
  const [query, setQuery] = useState('');
  const [iconSize, setIconSize] = useState<16 | 20 | 24>(20);
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);

  const filteredIcons = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ICON_CATALOG;
    return ICON_CATALOG.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  const handleCopySnippet = async (name: string) => {
    const snippet = `<${name} size={${iconSize}} />`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedIcon(name);
      window.setTimeout(() => {
        setCopiedIcon((current) => (current === name ? null : current));
      }, 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section aria-labelledby="icons-heading" className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h1
            id="icons-heading"
            className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-slate-100"
          >
            Lucide Icon Explorer
          </h1>
          <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400">
            Click any icon to copy its JSX component snippet.
          </p>
        </div>

        <span className="text-xs font-mono tabular-nums text-neutral-500 dark:text-slate-400">
          {filteredIcons.length} of {ICON_CATALOG.length} icons
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 dark:text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search icons or categories..."
            aria-label="Search icons"
            className="min-h-[40px] w-full rounded-lg border border-neutral-200 bg-white pl-9 pr-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/20 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-neutral-600 dark:text-slate-400">
            Preview Size
          </span>
          <div
            role="group"
            aria-label="Icon preview size"
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-100 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {([16, 20, 24] as const).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setIconSize(size)}
                className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-mono tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  iconSize === size
                    ? 'bg-white text-neutral-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                    : 'text-neutral-600 hover:text-neutral-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {size}px
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredIcons.length === 0 ? (
        <div className="rounded-xl border border-neutral-200 bg-white px-6 py-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-neutral-900 dark:text-slate-100">
            No icons match &ldquo;{query}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Show All Icons
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {filteredIcons.map(({ name, category, Icon }) => {
            const isCopied = copiedIcon === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => handleCopySnippet(name)}
                className="group flex flex-col items-center justify-center gap-2.5 rounded-xl border border-neutral-200 bg-white p-4 text-center transition-colors duration-150 hover:border-blue-500/60 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60 dark:hover:bg-slate-800/60"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 transition-colors group-hover:text-blue-600 dark:bg-slate-800 dark:text-slate-200 dark:group-hover:text-blue-400">
                  {isCopied ? (
                    <Check size={iconSize} className="text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Icon size={iconSize} />
                  )}
                </div>
                <div className="w-full min-w-0">
                  <p className="truncate font-mono text-xs font-medium text-neutral-900 dark:text-slate-100">
                    {isCopied ? 'Copied!' : name}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-neutral-500 dark:text-slate-400">
                    {category}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

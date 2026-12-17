// Shared Tailwind class strings for form controls (kept out of .jsx files so
// component files only export components).

export const inputClass =
  'h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-sm text-ink outline-none placeholder:text-placeholder focus:border-brand-400 focus:ring-3 focus:ring-brand-500/10 disabled:bg-surface-sunken disabled:text-faint'

export const textareaClass = `${inputClass} h-auto min-h-28 py-2.5 leading-relaxed`

export const selectClass = `${inputClass} cursor-pointer`

// Small uppercase label above a heading ("Explore services"); add a text colour.
export const kickerClass =
  'inline-flex items-center gap-[7px] text-xs font-extrabold uppercase tracking-[1.2px]'

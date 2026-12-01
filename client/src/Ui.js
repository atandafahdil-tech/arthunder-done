// Shared Tailwind class strings so buttons, inputs and cards look the same everywhere.

export const field =
  "w-full resize-y rounded-lg border border-slate-300 bg-transparent px-3 py-2.5 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-3 focus:ring-violet-600/25 dark:border-white/15 dark:placeholder:text-slate-500 dark:focus:border-violet-400 dark:focus:ring-violet-400/25";

const btnBase =
  "inline-block cursor-pointer rounded-lg border px-4 py-2 text-center font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:cursor-not-allowed disabled:opacity-50";

export const btn = `${btnBase} border-slate-300 hover:bg-slate-100 dark:border-white/15 dark:hover:bg-white/10`;

export const btnPrimary = `${btnBase} border-violet-600 bg-violet-600 text-white hover:bg-violet-700 dark:hover:bg-violet-500`;

export const btnDanger = `${btnBase} border-red-600 bg-red-600 text-white hover:bg-red-700`;

export const card =
  "rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/5 dark:shadow-none";

export const page = "mx-auto max-w-2xl px-5 pb-20 pt-10";
export const wide = "mx-auto max-w-5xl px-5";

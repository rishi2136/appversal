import { HelpCircle, Sparkles } from "lucide-react";
export function Header() {
  return (
    <header className="flex h-[68px] items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
      <div className="flex items-center gap-2.5 font-display text-xl font-bold text-slate-900">
        <span className="grid size-8 place-items-center rounded-[10px] bg-brand text-white">
          <Sparkles size={18} />
        </span>
        <span>
          app<span className="text-brand">versal</span>
        </span>
      </div>
      <div className="flex items-center gap-3 sm:gap-5">
        <span className="hidden items-center gap-2 text-xs text-slate-500 sm:flex">
          <i className="size-1.5 rounded-full bg-brand" />
          All changes saved
        </span>
        <button aria-label="Help" className="text-slate-500">
          <HelpCircle size={19} />
        </button>
        <span className="grid size-8 place-items-center rounded-full bg-green-100 text-[11px] font-bold text-brand-dark">
          AS
        </span>
      </div>
    </header>
  );
}

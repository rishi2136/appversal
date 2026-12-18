import { ChevronDown } from "lucide-react";
export function Section({
  title,
  icon: Icon,
  children,
  open = true,
  onToggle,
}) {
  return (
    <section className="mb-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-4 py-4 text-left font-bold"
      >
        <span className="flex items-center gap-2 text-sm">
          <Icon size={16} className="text-brand-dark" />
          {title}
        </span>
        <ChevronDown
          size={16}
          className={`text-slate-400 transition ${open ? "" : "-rotate-90"}`}
        />
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </section>
  );
}

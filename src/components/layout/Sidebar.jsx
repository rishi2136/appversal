import {
  BarChart3,
  ChevronDown,
  Layers3,
  PanelLeft,
  Settings2,
  Sparkles,
} from "lucide-react";
export function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 flex-col border-r border-slate-200 bg-white p-3.5 md:flex">
      <div className="mb-7 flex items-center gap-2 rounded-lg border border-slate-200 p-2">
        <span className="grid size-7 place-items-center rounded-md bg-slate-800 font-bold text-white">
          S
        </span>
        <span className="min-w-0 flex-1">
          <b className="block truncate text-xs">Summer campaign</b>
          <small className="block text-[11px] text-slate-400">
            Survey workspace
          </small>
        </span>
        <ChevronDown size={15} className="text-slate-400" />
      </div>
      <nav className="grid gap-1.5">
        <a className="flex items-center gap-3 rounded-lg bg-green-50 px-3 py-2.5 text-sm font-semibold text-brand-dark">
          <PanelLeft size={18} />
          Builder
        </a>
        <a className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500">
          <BarChart3 size={18} />
          Analytics
        </a>
        <a className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500">
          <Layers3 size={18} />
          Campaigns
        </a>
      </nav>
      <div className="mt-auto">
        <a className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500">
          <Settings2 size={18} />
          Settings
        </a>
      </div>
    </aside>
  );
}

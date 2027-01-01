import { Search } from "lucide-react";

export function AdminPageHeader({ eyebrow, title, description, actions, compact = false }) {
  return <div className={`flex flex-wrap items-end justify-between ${compact ? "gap-3" : "gap-5"}`}><div><p className={`${compact ? "text-[10px] tracking-[2px]" : "text-xs tracking-[3px]"} font-bold uppercase text-red-300`}>{eyebrow}</p><h2 className={`font-black tracking-tight ${compact ? "mt-1.5 text-2xl sm:text-3xl" : "mt-2 text-3xl sm:text-4xl"}`}>{title}</h2><p className={`max-w-2xl text-gray-400 ${compact ? "mt-1 text-xs" : "mt-2 text-sm"}`}>{description}</p></div>{actions && <div className="flex flex-wrap gap-2">{actions}</div>}</div>;
}

export function AdminPanel({ children, className = "" }) {
  return <section className={`rounded-2xl border border-white/10 bg-[#171216] ${className}`}>{children}</section>;
}

export function AdminPanelHeader({ title, description, action }) {
  return <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-5 sm:px-6"><div><h3 className="text-lg font-bold">{title}</h3>{description && <p className="mt-1 text-xs text-gray-500">{description}</p>}</div>{action}</div>;
}

export function AdminSearch({ value, onChange, placeholder = "Search" }) {
  return <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#100D10] px-3.5"><Search size={17} className="text-gray-500" /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600" /></label>;
}

export function AdminSelect({ value, onChange, options }) {
  return <select value={value} onChange={(event) => onChange(event.target.value)} className="rounded-xl border border-white/10 bg-[#100D10] px-3.5 py-3 text-sm text-gray-300 outline-none focus:border-red-500">{options.map((option) => <option key={option}>{option}</option>)}</select>;
}

export function StatusPill({ children, tone = "gray" }) {
  const colors = { green: "bg-green-500/10 text-green-300", amber: "bg-amber-500/10 text-amber-200", red: "bg-red-500/10 text-red-300", violet: "bg-violet-500/10 text-violet-200", blue: "bg-blue-500/10 text-blue-200", gray: "bg-white/5 text-gray-400" };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${colors[tone] || colors.gray}`}>{children}</span>;
}

export function MiniStat({ label, value, detail, icon: Icon, tone = "red", compact = false }) {
  const colors = { red: "bg-red-500/15 text-red-300", green: "bg-green-500/15 text-green-300", amber: "bg-amber-500/15 text-amber-200", violet: "bg-violet-500/15 text-violet-300" };
  return <div className={`rounded-xl border border-white/10 bg-[#171216] ${compact ? "p-3.5" : "p-5"}`}><div className="flex items-center gap-2.5"><span className={`flex shrink-0 items-center justify-center rounded-lg ${compact ? "h-8 w-8" : "h-10 w-10 rounded-xl"} ${colors[tone]}`}><Icon size={compact ? 16 : 19} /></span><p className="text-xs text-gray-500">{label}</p></div><div className="mt-2 flex items-baseline justify-between gap-2"><strong className={`${compact ? "text-xl" : "text-2xl"} font-black`}>{value}</strong>{detail && <span className="text-[10px] font-semibold text-gray-500">{detail}</span>}</div></div>;
}

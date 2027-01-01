import { ArrowLeft, Construction } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function AdminPlaceholder() {
  const location = useLocation();
  const label = location.pathname.split("/").pop().replaceAll("-", " ");
  return <div className="flex min-h-[calc(100vh-76px)] items-center justify-center px-6 py-16"><div className="max-w-md rounded-3xl border border-white/10 bg-[#171216] p-10 text-center"><Construction size={42} className="mx-auto text-red-300" /><p className="mt-5 text-xs font-bold uppercase tracking-[3px] text-red-300">Super Admin module</p><h2 className="mt-3 text-3xl font-black capitalize">{label}</h2><p className="mt-3 text-sm leading-6 text-gray-400">This screen is reserved for the next Super Admin module. The dashboard shell and navigation are ready.</p><Link to="/admin/dashboard" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold"><ArrowLeft size={16} />Back to overview</Link></div></div>;
}

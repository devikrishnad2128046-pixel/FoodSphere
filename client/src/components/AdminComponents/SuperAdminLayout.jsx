import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Bell, Building2, ChevronDown, ClipboardList, LayoutDashboard, Leaf, Menu, Settings, ShieldCheck, ShoppingBag, Users, X } from "lucide-react";

const navigation = [
  { label: "Overview", path: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Hotels", path: "/admin/hotels", icon: Building2 },
  { label: "Customers", path: "/admin/customers", icon: Users },
  { label: "Food Rescue", path: "/admin/rescue", icon: Leaf },
  { label: "Menu Catalogue", path: "/admin/menu", icon: ClipboardList },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];

function Logo() {
  return <Link to="/admin/dashboard" className="flex items-center gap-2.5"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-red-800 text-xl shadow-lg shadow-red-950/40">🍴</span><span className="text-lg font-black tracking-tight text-white">Food<span className="text-red-400">Sphere</span><small className="ml-2 rounded-full border border-red-400/20 bg-red-500/10 px-1.5 py-0.5 align-middle text-[9px] font-bold uppercase tracking-wider text-red-200">Admin</small></span></Link>;
}

export default function SuperAdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const goBack = () => {
    if (location.pathname === "/admin/dashboard") {
      navigate("/");
    } else if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/admin/dashboard");
    }
  };
  const pageTitle = location.pathname.startsWith("/admin/customers/")
    ? "Customer details"
    : navigation.find((item) => item.path === location.pathname)?.label || "Overview";

  return <div className="min-h-screen bg-[#0d0b0e] text-white"><aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-[#151116] px-5 py-6 transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}><div className="flex items-center justify-between"><Logo /><button type="button" onClick={() => setSidebarOpen(false)} className="rounded-lg p-2 text-gray-500 hover:bg-white/5 hover:text-white lg:hidden"><X size={19} /></button></div><div className="mt-10 rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-500/15 to-transparent p-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/20 text-sm font-black text-red-200">SA</div><div><p className="text-sm font-bold">Super Admin</p><p className="mt-0.5 text-xs text-gray-500">Platform operations</p></div><ShieldCheck size={16} className="ml-auto text-green-300" /></div></div><nav className="mt-8 flex-1 space-y-1">{navigation.map(({ label, path, icon: Icon }) => <NavLink key={path} to={path} onClick={() => setSidebarOpen(false)} className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${isActive ? "bg-red-500 text-white shadow-lg shadow-red-950/30" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}><Icon size={18} />{label}{label === "Orders" && <span className="ml-auto rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] text-amber-200">12</span>}</NavLink>)}</nav><div className="border-t border-white/10 pt-5"><Link to="/" className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-gray-500 transition hover:bg-white/5 hover:text-white">← Back to FoodSphere</Link></div></aside><div className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden ${sidebarOpen ? "block" : "hidden"}`} onClick={() => setSidebarOpen(false)} /><main className="lg:pl-72"><header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/10 bg-[#0d0b0e]/90 px-5 backdrop-blur-xl sm:px-8"><div className="flex items-center gap-4"><button type="button" onClick={() => setSidebarOpen(true)} className="rounded-xl border border-white/10 p-2.5 text-gray-300 lg:hidden"><Menu size={19} /></button><button
  type="button"
  onClick={goBack}
  aria-label="Go back"
  className="group flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-gray-300 transition-all duration-200 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
>
  <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
  <span>Back</span>
</button>
<div><p className="text-xs font-medium text-gray-500">Super Admin /</p><h1 className="mt-0.5 text-lg font-bold">{pageTitle}</h1></div></div><div className="flex items-center gap-3"><button type="button" className="relative rounded-xl border border-white/10 p-2.5 text-gray-400 transition hover:border-red-400/40 hover:text-white"><Bell size={19} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-red-400" /></button><div className="hidden h-8 w-px bg-white/10 sm:block" /><button type="button" className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-left hover:bg-white/5"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-red-400 to-red-800 text-xs font-black">SA</span><span className="hidden sm:block"><strong className="block text-xs">Admin Team</strong><small className="text-[11px] text-gray-500">Super Admin</small></span><ChevronDown size={15} className="hidden text-gray-500 sm:block" /></button></div></header><div className="min-h-[calc(100vh-76px)] bg-[radial-gradient(circle_at_top_right,rgba(185,33,37,0.12),transparent_34%)]"><Outlet /></div></main></div>;
}

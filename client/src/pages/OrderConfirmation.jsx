import { Link, useParams } from "react-router-dom";
import { CheckCircle2, MapPin, PackageCheck } from "lucide-react";

export default function OrderConfirmation() {
  const { id } = useParams();
  const order = (() => {
    try {
      return JSON.parse(localStorage.getItem("foodsphereOrders") || "[]")
        .find((item) => item.id === id);
    } catch {
      return null;
    }
  })();

  if (!order) {
    return <main className="min-h-screen bg-[#100D10] px-6 py-40 text-center text-white"><h1 className="text-3xl font-bold">Order not found</h1><Link to="/food-menu" className="mt-5 inline-block text-red-300">Continue shopping</Link></main>;
  }

  const total = order.items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);

  return <main className="min-h-screen bg-[#100D10] px-6 py-32 text-white"><section className="mx-auto max-w-3xl rounded-3xl border border-green-500/20 bg-[#191417] p-8 text-center shadow-2xl"><CheckCircle2 size={64} className="mx-auto text-green-400" /><p className="mt-5 text-sm font-bold tracking-[3px] text-green-300">ORDER CONFIRMED</p><h1 className="mt-3 text-4xl font-black">Your meal is on the way.</h1><p className="mt-3 text-gray-400">Order ID: <strong className="text-white">{order.id}</strong></p><div className="mt-8 grid gap-4 text-left sm:grid-cols-2"><div className="rounded-2xl border border-white/10 bg-black/20 p-5"><p className="text-xs uppercase tracking-widest text-gray-500">Delivery address</p><p className="mt-3 text-sm text-gray-300"><MapPin size={16} className="mr-2 inline text-red-300" />{order.deliveryAddress}</p></div><div className="rounded-2xl border border-white/10 bg-black/20 p-5"><p className="text-xs uppercase tracking-widest text-gray-500">Order status</p><p className="mt-3 font-bold text-green-300"><PackageCheck size={17} className="mr-2 inline" />{order.status}</p></div></div><div className="mt-6 flex justify-between border-t border-white/10 pt-5 text-xl font-bold"><span>Total</span><span className="text-red-300">₹{total.toFixed(2)}</span></div><div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/food-menu" className="rounded-xl bg-red-600 px-5 py-3 font-bold">Order more food</Link><Link to="/" className="rounded-xl border border-white/10 px-5 py-3 font-semibold">Back home</Link></div></section></main>;
}

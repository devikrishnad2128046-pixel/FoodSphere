import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Clock3, MapPin } from "lucide-react";
import { useRescue } from "../context/RescueContext";
import { formatRescueDate } from "../utils/rescueUtils";

export default function RescueOrderConfirmation() {
  const { id } = useParams();
  const { orders } = useRescue();
  const [savedOrders] = useState(() => { try { return JSON.parse(localStorage.getItem("foodsphereRescueOrders") || "[]"); } catch { return []; } });
  const order = orders.find((item) => item.id === id) || savedOrders.find((item) => item.id === id);
  if (!order) return <main className="min-h-screen bg-[#100D10] px-6 py-40 text-center text-white"><h1 className="text-3xl font-bold">Rescue order not found</h1></main>;
  const total = order.items.reduce((sum, item) => sum + item.rescuePrice * item.quantity, 0);
  return <main className="min-h-screen bg-[#100D10] px-6 py-32 text-white"><section className="mx-auto max-w-3xl rounded-3xl border border-green-500/20 bg-[#191417] p-8 text-center shadow-2xl"><CheckCircle2 size={64} className="mx-auto text-green-400" /><p className="mt-5 text-sm font-bold tracking-[3px] text-green-300">RESERVATION CONFIRMED</p><h1 className="mt-3 text-4xl font-black">Your food is waiting to be rescued.</h1><p className="mt-3 text-gray-400">Order ID: <strong className="text-white">{order.id}</strong></p><div className="mt-8 grid gap-4 text-left sm:grid-cols-2"><div className="rounded-2xl border border-white/10 bg-black/20 p-5"><p className="text-xs uppercase tracking-widest text-gray-500">Pickup location</p><p className="mt-2 font-bold"><MapPin size={16} className="mr-2 inline text-red-300" />{order.pickupSlot.hotelName}</p><p className="mt-1 text-sm text-gray-400">{order.pickupSlot.address}</p><p className="mt-3 text-sm text-gray-300"><Clock3 size={16} className="mr-2 inline text-red-300" />{formatRescueDate(order.pickupSlot.start)} – {formatRescueDate(order.pickupSlot.end)}</p></div><div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-5"><p className="text-xs uppercase tracking-widest text-red-200">Pickup verification code</p><p className="mt-3 text-4xl font-black tracking-widest text-red-100">{order.verificationCode}</p></div></div><div className="mt-6 flex justify-between border-t border-white/10 pt-5 text-xl font-bold"><span>Total paid at pickup</span><span className="text-red-300">₹{total.toFixed(2)}</span></div><div className="mt-8 flex flex-wrap justify-center gap-3"><Link to={`/rescue-track/${order.id}`} className="rounded-xl bg-red-600 px-5 py-3 font-bold">Track rescue order</Link><Link to="/food-rescue" className="rounded-xl border border-white/10 px-5 py-3 font-semibold">Find more deals</Link></div></section></main>;
}

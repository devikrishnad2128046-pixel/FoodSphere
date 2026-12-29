import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Circle, MapPin } from "lucide-react";
import { useRescue } from "../context/RescueContext";

const stages = ["Reserved", "Confirmed", "Preparing for Pickup", "Ready for Pickup", "Collected"];
export default function RescueTrack() {
  const { id } = useParams(); const { orders } = useRescue();
  const [savedOrders] = useState(() => { try { return JSON.parse(localStorage.getItem("foodsphereRescueOrders") || "[]"); } catch { return []; } });
  const order = orders.find((item) => item.id === id) || savedOrders.find((item) => item.id === id);
  if (!order) return <main className="min-h-screen bg-[#100D10] px-6 py-40 text-center text-white">Order not found</main>;
  const current = stages.indexOf(order.status);
  return <main className="min-h-screen bg-[#100D10] px-6 py-32 text-white"><section className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-[#191417] p-8"><p className="text-sm font-bold tracking-[3px] text-red-300">RESCUE TRACKING</p><h1 className="mt-3 text-4xl font-black">{order.id}</h1><p className="mt-2 text-gray-400"><MapPin size={16} className="mr-2 inline text-red-300" />Pickup at {order.pickupSlot.hotelName}</p><div className="mt-10 space-y-4">{stages.map((stage, index) => <div key={stage} className={`flex items-center gap-4 rounded-xl p-4 ${index <= current ? "bg-red-500/10 text-white" : "bg-black/20 text-gray-500"}`}>{index <= current ? <CheckCircle2 className="text-green-300" /> : <Circle />}<span className="font-semibold">{stage}</span></div>)}</div><Link to="/my-rescue-orders" className="mt-8 inline-block text-red-300">Back to my rescue orders</Link></section></main>;
}

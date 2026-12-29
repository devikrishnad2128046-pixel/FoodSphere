import { Link, useParams } from "react-router-dom";
import RescueCard from "../components/rescue/RescueCard";
import RescueHeader from "../components/rescue/RescueHeader";
import { useRescue } from "../context/RescueContext";
import { partnerHotels } from "../data/rescueFoods";
export default function HotelListings() { const { id } = useParams(); const { listings } = useRescue(); const hotel = partnerHotels.find((item) => item.id === id); const items = listings.filter((item) => item.hotelId === id); return <main className="min-h-screen bg-[#100D10] text-white"><RescueHeader eyebrow={hotel?.name || "HOTEL LISTINGS"} /><section className="mx-auto max-w-6xl px-6 py-12 md:px-12"><Link to="/partner-hotels" className="text-sm text-red-300">← All partner hotels</Link><div className="mt-8 grid gap-6 md:grid-cols-2">{items.map((item) => <RescueCard key={item.id} listing={item} />)}</div></section></main>; }

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";

import {
  CheckCircle2,
  ShieldCheck,
  Star,
  Utensils,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  ImagePlus,
  ArrowLeft,
  X,
  Save
} from "lucide-react";

import {
  AdminPageHeader,
  AdminSearch,
  MiniStat,
  StatusPill
} from "../../../components/AdminComponents/AdminPrimitives";

import {
  adminHotels,
  adminStatusTone
} from "../../../data/adminMockData";

const STORAGE_KEY = "foodsphereAdminHotels";

const emptyForm = {
  name: "",
  owner: "",
  email: "",
  phone: "",
  hotelType: "",
  location: "",
  district: "",
  pincode: "",
  fssai: "",
  description: "",
  image: ""
};

const districts = [
  "Thiruvananthapuram",
  "Kollam",
  "Pathanamthitta",
  "Alappuzha",
  "Kottayam",
  "Idukki",
  "Ernakulam",
  "Thrissur",
  "Palakkad",
  "Malappuram",
  "Kozhikode",
  "Wayanad",
  "Kannur",
  "Kasaragod"
];

function loadHotels() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "null"
    );

    if (Array.isArray(saved)) return saved;
  } catch {
    // Fall back to demo data.
  }

  return adminHotels.map((hotel, index) => ({
    ...hotel,
    id: `hotel-${index}`
  }));
}

export default function AdminHotels() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [rows, setRows] = useState(loadHotels);
  const [showForm, setShowForm] = useState(false);
  const [partnerStep, setPartnerStep] = useState(0);

  useEffect(() => {
    if (!showForm) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [showForm]);

  const [selectedHotel, setSelectedHotel] = useState(null);
  const [newOnly, setNewOnly] = useState(false);
  const partner = rows.find(hotel => hotel.id === selectedHotel);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  const filtered = rows.filter(hotel =>
    (!newOnly || Boolean(hotel.createdAt)) &&
    `${hotel.name} ${hotel.owner} ${hotel.location}`
      .toLowerCase()
      .includes(query.toLowerCase()) &&
    (status === "All statuses" || hotel.status === status)
  );

  const activeCount = rows.filter(
    hotel => hotel.status === "Active"
  ).length;

  const pendingCount = rows.filter(
    hotel => hotel.status === "Pending"
  ).length;

  function saveHotels(updated) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setRows(updated);
      return true;
    } catch {
      setError("Unable to save. Browser storage may be full.");
      return false;
    }
  }

  function editPartner(hotel) {
    setPartnerStep(0);
    setEditingId(hotel.id);
    setSelectedHotel(null);
    setError("");
    setMessage("");

    const addressSuffix = hotel.district && hotel.pincode
      ? `, ${hotel.district}, Kerala - ${hotel.pincode}`
      : "";

    const address = hotel.location || "";

    const cleanAddress =
      addressSuffix && address.endsWith(addressSuffix)
        ? address.slice(0, -addressSuffix.length)
        : address;

    setForm({
      name: hotel.name || "",
      owner: hotel.owner || "",
      email: hotel.email || "",
      phone: hotel.phone || "",
      hotelType: hotel.hotelType || "",
      location: cleanAddress,
      district: hotel.district || "",
      pincode: hotel.pincode || "",
      fssai: hotel.fssai || "",
      description: hotel.description || "",
      image: hotel.image || ""
    });

    setShowForm(true);
  }

  function updateForm(e) {
    const { name, value } = e.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));
  }

  function uploadImage(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Select a JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > 1024 * 1024) {
      setError("Image must be smaller than 1 MB.");
      return;
    }

    setUploading(true);

    const reader = new FileReader();

    reader.onload = () => {
      setForm(previous => ({
        ...previous,
        image: String(reader.result)
      }));

      setUploading(false);
    };

    reader.onerror = () => {
      setError("Unable to read image.");
      setUploading(false);
    };

    reader.readAsDataURL(file);
  }

  function addPartner(e) {
    e.preventDefault();
    setError("");

    if (uploading) return;

    if (
      !form.name.trim() ||
      !form.owner.trim() ||
      !form.location.trim() ||
      !form.hotelType ||
      !form.district
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(form.phone.trim())) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[1-9][0-9]{5}$/.test(form.pincode.trim())) {
      setError("Enter a valid 6-digit pincode.");
      return;
    }

    if (!/^[0-9]{14}$/.test(form.fssai.trim())) {
      setError("Enter a 14-digit FSSAI number.");
      return;
    }

    if (rows.some(hotel =>
      hotel.id !== editingId && hotel.fssai === form.fssai.trim()
    )) {
      setError("This FSSAI number already exists.");
      return;
    }

    const existingHotel = rows.find(
      hotel => hotel.id === editingId
    );

    const newHotel = {
      ...existingHotel,
      ...form,
      id: editingId || crypto.randomUUID(),
      name: form.name.trim(),
      owner: form.owner.trim(),
      fssai: form.fssai.trim(),
      location: `${form.location.trim()}, ${form.district}, Kerala - ${form.pincode}`,
      listings: existingHotel?.listings ?? 0,
      orders: existingHotel?.orders ?? 0,
      rating: existingHotel?.rating ?? null,
      status: existingHotel?.status || "Pending",
      licenceVerified: false,
      createdAt: existingHotel
        ? existingHotel.createdAt
        : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedRows = editingId
      ? rows.map(hotel =>
          hotel.id === editingId ? newHotel : hotel
        )
      : [newHotel, ...rows];

    if (!saveHotels(updatedRows)) return;

    setShowForm(false);
    setForm({ ...emptyForm });
    setStatus("All statuses");
    setNewOnly(false);
    setQuery("");
    setMessage(
      editingId
        ? "Partner details updated successfully!"
        : "New partner added successfully!"
    );

    setEditingId(null);
  }


  function deletePartner(hotel) {

    if (
      hotel.status === "Active" ||
      Number(hotel.orders || 0) > 0 ||
      Number(hotel.listings || 0) > 0
    ) {
      alert(
        "Suspend this partner and resolve linked orders and listings before deleting."
      );
      return;
    }

    const confirmed = window.confirm(
      `Permanently delete "${hotel.name}" from registered partners?`
    );

    if (!confirmed) return;

    const updated = rows.filter(
      item => item.id !== hotel.id
    );

    setError("");
    setMessage("");

    if (saveHotels(updated)) {
      setSelectedHotel(null);
      setMessage("Partner deleted successfully!");
    }
  }

  function changeStatus(id) {
    setError("");

    const updated = rows.map(hotel =>
      hotel.id === id
        ? {
            ...hotel,
            status:
              hotel.status === "Active"
                ? "Suspended"
                : "Active"
          }
        : hotel
    );

    if (saveHotels(updated)) {
      setMessage("Partner status updated successfully!");
    }
  }

  const inputStyle =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#100d10] px-4 py-3 text-sm text-white outline-none transition focus:border-red-500/60";

  function startAddingPartner() {
    setPartnerStep(0);
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
    setMessage("");
    setShowForm(true);
  }


  useEffect(() => {
    if (!selectedHotel) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [selectedHotel]);

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-5 sm:px-6 lg:px-8">

      <AdminPageHeader
        eyebrow="PARTNER NETWORK"
        title="Hotels"
        description="Review, approve, and monitor hotel partners operating on FoodSphere."
        compact
        actions={<button type="button" onClick={startAddingPartner} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-red-700 to-red-500 px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-red-950/20 transition hover:brightness-110"><Building2 size={15} /> Add Hotel</button>}
      />

      {/* STATISTICS */}

      <div className="mt-6 grid gap-3 sm:grid-cols-3">

        <MiniStat
          label="Total partners"
          value={String(rows.length)}
          detail="Registered demo partners"
          icon={Utensils}
          compact
        />

        <MiniStat
          label="Active hotels"
          value={String(activeCount)}
          detail={`${rows.length ? Math.round(activeCount / rows.length * 100) : 0}% active`}
          icon={CheckCircle2}
          tone="green"
          compact
        />

        <MiniStat
          label="Pending review"
          value={String(pendingCount)}
          detail="Needs attention"
          icon={ShieldCheck}
          tone="amber"
          compact
        />

      </div>

      {message && (
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
          <CheckCircle2 size={20} />
          {message}

          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setMessage("")}
            className="ml-auto"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {!showForm && error && (
        <p role="alert" className="mt-4 text-red-400">
          {error}
        </p>
      )}

      {/* PARTNER TABLE */}

      
<section className="mt-6">

  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

    <div>
      <h2 className="text-xl font-black">Registered Partners</h2>
      <p className="mt-1 text-xs text-gray-400">
        Browse and manage your hotel network.
      </p>
    </div>

    <span className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300">
      {filtered.length} Partners
    </span>

  </div>

  <div className="mb-4 rounded-2xl border border-white/10 bg-[#191419] p-3">

        <div className="flex flex-wrap gap-1.5">

      {["All Partners", "Newly Added", "Active", "Pending", "Suspended"].map(tab => {

        const selected = tab === "Newly Added"
          ? newOnly
          : !newOnly && status === (tab === "All Partners" ? "All statuses" : tab);

        return (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setNewOnly(tab === "Newly Added");
              setStatus(
                ["All Partners", "Newly Added"].includes(tab)
                  ? "All statuses"
                  : tab
              );
            }}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
              selected
                ? "border-red-500/40 bg-red-500/15 text-red-300"
                : "border-white/10 text-gray-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        );
      })}

    </div>

    <div className="mt-2">
      <AdminSearch
        value={query}
        onChange={setQuery}
        placeholder="Search registered partners..."
      />
    </div>

  </div>

  
  {/* PREMIUM PARTNER TABLE */}

  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#191419]">

    <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">

      <div>
          <h3 className="text-base font-bold text-white">
          Partner Directory
        </h3>

        <p className="mt-1 text-xs text-gray-500">
          Manage registered hotels and restaurants
        </p>
      </div>

      <span className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs font-bold text-red-300">
        {filtered.length} Partners
      </span>

    </div>

    <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

      <table className="w-full min-w-[1150px] border-collapse text-left text-sm">

        <thead className="border-b border-white/10 bg-[#211820]">

          <tr>

            {[
              "Hotel / Partner",
              "Owner",
              "Location",
              "Listings",
              "Orders",
              "Rating",
              "Status",
              "Actions"
            ].map(header => (

              <th
                key={header}
              className="whitespace-nowrap px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-gray-400"
              >
                {header}
              </th>

            ))}

          </tr>

        </thead>

        <tbody>

          {filtered.map((hotel, index) => (

            <motion.tr
              key={hotel.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.3,
                delay: Math.min(index * 0.04, 0.25)
              }}
              className="border-b border-white/5 transition-colors hover:bg-red-500/[0.035]"
            >

              {/* HOTEL NAME AND IMAGE */}

              <td className="px-3 py-3">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-red-500/20 bg-red-500/10">

                    {hotel.image ? (

                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        className="h-full w-full object-cover"
                      />

                    ) : (

                      <Building2
                        size={19}
                        className="text-red-400"
                      />

                    )}

                  </div>

                  <div>

                    <button
                      type="button"
                      onClick={() => setSelectedHotel(hotel.id)}
                      style={{
                        background: "transparent",
                        border: "none",
                        boxShadow: "none",
                        padding: 0
                      }}
                      className="text-left text-sm font-bold text-white hover:text-red-400"
                    >
                      {hotel.name}
                    </button>

                    <p className="mt-0.5 text-[10px] text-gray-500">
                      {hotel.hotelType || "Hotel Partner"}
                    </p>

                  </div>

                </div>

              </td>

              {/* OWNER DETAILS */}

              <td className="px-3 py-3">

                <p className="text-xs font-semibold text-gray-200">
                  {hotel.owner || "Not available"}
                </p>

                <p className="mt-1 whitespace-nowrap text-[11px] text-gray-500">
                  {hotel.phone || "Not available"}
                </p>

              </td>

              {/* LOCATION */}

              <td className="max-w-[200px] px-3 py-3">

                <div className="flex items-start gap-2">

                  <MapPin
                    size={15}
                    className="mt-0.5 shrink-0 text-red-400"
                  />

                  <span className="text-xs leading-relaxed text-gray-400">
                    {hotel.location || "Not available"}
                  </span>

                </div>

              </td>

              {/* LISTINGS */}

              <td className="px-3 py-3">

                <span className="rounded-md bg-white/5 px-2 py-1.5 text-xs font-bold text-gray-300">
                  {hotel.listings ?? 0}
                </span>

              </td>

              {/* ORDERS */}

              <td className="px-3 py-3 font-bold text-gray-200">
                {hotel.orders ?? 0}
              </td>

              {/* RATING */}

              <td className="px-3 py-3">

                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400">

                  <Star size={15} />

                  {hotel.rating ?? "New"}

                </div>

              </td>

              {/* STATUS */}

              <td className="px-3 py-3">

                <StatusPill tone={adminStatusTone(hotel.status)}>
                  {hotel.status}
                </StatusPill>

              </td>

              {/* ACTIONS */}

              <td className="px-3 py-3">

                <div className="flex items-center gap-2">

                  {[
                    {
                      label: "View Details",
                      color: "#d1d5db",
                      path: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
                      action: () => setSelectedHotel(hotel.id)
                    },
                    
                    {
                      label: hotel.status === "Active"
                        ? "Suspend Partner"
                        : hotel.status === "Suspended"
                          ? "Reactivate Partner"
                          : "Approve Partner",

                      color: hotel.status === "Active"
                        ? "#fbbf24"
                        : "#86efac",

                      path: hotel.status === "Active"
                        ? "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M5 5l14 14"
                        : "M5 12l4 4L19 6",

                      action: () => changeStatus(hotel.id)
                    },
                    

                  ].map(action => (

                    <button
                      key={action.label}
                      type="button"
                      title={action.label}
                      aria-label={action.label}
                      onClick={action.action}
                      style={{
                        background: "rgba(255,255,255,0.025)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        boxShadow: "none",
                        padding: 0,
                        borderRadius: "9px",
                        color: action.color
                      }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center transition hover:scale-105"
                    >

                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={action.path} />
                      </svg>

                    </button>

                  ))}

                </div>

              </td>

            </motion.tr>

          ))}

          {filtered.length === 0 && (

            <tr>

              <td colSpan={8} className="py-20 text-center">

                <Building2
                  size={45}
                  className="mx-auto mb-4 text-red-400"
                />

                <p className="font-bold text-white">
                  No partners found
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  Try changing your search or filters.
                </p>

              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>

    

  </div>

</section>


      
{/* FULL SCREEN PARTNER DETAILS */}


{partner && createPortal(

  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md">

    <motion.div
      initial={{opacity:0, scale:0.97}}
      animate={{opacity:1, scale:1}}
      role="dialog"
      aria-modal="true"
      aria-label="Hotel Details"
      onKeyDown={e => {
        if (e.key === "Escape") setSelectedHotel(null);
      }}
      className="w-full max-w-[850px] max-h-[90vh] overflow-y-auto overscroll-contain rounded-xl border border-white/10 bg-[#191419] text-white shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >

      {/* COMPACT HEADER */}

      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">

        <button
          type="button"
          autoFocus
          onClick={() => setSelectedHotel(null)}
          style={{background:"transparent",boxShadow:"none"}}
          className="rounded-md border border-white/10 p-1.5 text-gray-400"
          aria-label="Back to hotels"
        >
          <ArrowLeft size={16}/>
        </button>

        <div className="flex-1">
          <h2 className="text-base font-bold">Hotel Details</h2>
          <p className="text-xs text-gray-500">
            Registered Hotel Profile
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSelectedHotel(null)}
          style={{background:"transparent",boxShadow:"none"}}
          className="p-1.5 text-gray-400 hover:text-red-400"
          aria-label="Close"
        >
          <X size={18}/>
        </button>

      </div>

      <div className="space-y-4 p-5">

        {/* HOTEL PROFILE */}

        <div className="flex items-center gap-3">

          {partner.image ? (
            <img
              src={partner.image}
              alt={partner.name}
              className="h-16 w-16 shrink-0 rounded-lg object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-400">
              <Building2 size={24}/>
            </div>
          )}

          <div className="min-w-0 flex-1">

            <h1 className="break-words text-xl font-bold">
              {partner.name}
            </h1>

            <p className="text-xs text-gray-400">
              {partner.hotelType || "Hotel"}
            </p>

            <p className="break-words text-[13px] text-gray-500">
              {partner.location}
            </p>

          </div>

          <StatusPill tone={adminStatusTone(partner.status)}>
            {partner.status}
          </StatusPill>

        </div>

        {/* SINGLE STATISTICS BAR */}

        <div className="grid grid-cols-3 divide-x divide-white/10 rounded-lg border border-white/10 bg-[#211820]">

          {[
            ["Food Listings", partner.listings],
            ["Total Orders", partner.orders],
            ["Rating", partner.rating ?? "New"]
          ].map(([label,value]) => (

            <div key={label} className="px-3 py-3 text-center">

              <p className="text-xs text-gray-400">
                {label}
              </p>

              <p className="text-base font-bold">
                {value ?? 0}
              </p>

            </div>

          ))}

        </div>

        {/* COMPACT INFORMATION TABLES */}

        <div className="grid items-start gap-3 sm:grid-cols-2">

          {[
            {
              title: "Owner Information",
              fields: [
                ["Owner Name", partner.owner],
                ["Email Address", partner.email],
                ["Phone Number", partner.phone]
              ]
            },
            {
              title: "Hotel Information",
              fields: [
                ["Hotel Name", partner.name],
                ["Hotel Type", partner.hotelType],
                ["District", partner.district],
                ["Pincode", partner.pincode]
              ]
            }
          ].map(section => (

            <section
              key={section.title}
              className="overflow-hidden rounded-lg border border-white/10"
            >

              <h3 className="border-b border-white/10 bg-[#211820] px-4 py-3 text-base font-bold text-red-300">
                {section.title}
              </h3>

              <div className="divide-y divide-white/5">

                {section.fields.map(([label,value]) => (

                  <div
                    key={label}
                    className="grid grid-cols-[120px_minmax(0,1fr)] gap-2 px-4 py-3.5 text-[13px]"
                  >

                    <span className="text-gray-500">
                      {label}
                    </span>

                    <span className="break-words text-right font-medium text-gray-200">
                      {value || "Not available"}
                    </span>

                  </div>

                ))}

              </div>

            </section>

          ))}

        </div>

        {/* ADDRESS */}

        <div className="flex items-start gap-2 rounded-lg border border-white/10 px-4 py-3">

          <MapPin size={15} className="mt-0.5 shrink-0 text-red-400"/>

          <div className="min-w-0">

            <p className="text-xs text-gray-500">
              Complete Address
            </p>

            <p className="break-words text-xs text-gray-300">
              {partner.location || "Not available"}
            </p>

          </div>

        </div>

        {/* LICENCE DETAILS */}

        <section className="overflow-hidden rounded-lg border border-white/10">

          <h3 className="flex items-center gap-2 border-b border-white/10 bg-[#211820] px-4 py-3 text-base font-bold text-red-300">
            <ShieldCheck size={14}/>
            Licence & Registration
          </h3>

          <div className="grid gap-x-5 px-3 py-1 sm:grid-cols-2">

            {[
              ["FSSAI Number", partner.fssai],
              ["Verification", "Not verified"],
              ["Registered Date", partner.createdAt
                ? new Date(partner.createdAt).toLocaleDateString("en-IN")
                : "Not available"],
              ["Current Status", partner.status]
            ].map(([label,value]) => (

              <div
                key={label}
                className="flex items-center justify-between gap-2 border-b border-white/5 py-2.5 text-[13px]"
              >

                <span className="text-gray-500">
                  {label}
                </span>

                <span className="break-words text-right text-gray-200">
                  {value || "Not available"}
                </span>

              </div>

            ))}

          </div>

        </section>

        {/* ABOUT HOTEL */}

        <div className="rounded-lg border border-white/10 px-4 py-3">

          <h3 className="text-base font-bold">
            About Hotel
          </h3>

          <p className="mt-1 whitespace-pre-wrap break-words text-[13px] leading-relaxed text-gray-400">
            {partner.description || "No description available."}
          </p>

        </div>

        <p className="text-xs text-gray-500">
          FoodSphere · Hotel Profile · Demo Data
        </p>

      </div>

    </motion.div>

  </div>,

  document.body
)}


{/* FULL SCREEN ADD PARTNER */}

      
{showForm && createPortal(

  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">

    <motion.div
      initial={{opacity:0, scale:0.97, y:12}}
      animate={{opacity:1, scale:1, y:0}}
      role="dialog"
      aria-modal="true"
      aria-label="Partner details"
      className="w-full max-w-[820px] max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#191419] text-white shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >

      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">

        <button
          type="button"
          disabled={uploading}
          onClick={() => setShowForm(false)}
          style={{background:"transparent",boxShadow:"none"}}
          className="rounded-lg border border-white/10 p-2 text-gray-400"
          aria-label="Back to hotels"
        >
          <ArrowLeft size={18}/>
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
          <Building2 size={21}/>
        </div>

        <div className="flex-1">
          <h1 className="text-lg font-bold">
            {editingId ? "Edit Hotel Details" : "Add New Hotel"}
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            Hotel Management
          </p>
        </div>

        <button
          type="button"
          disabled={uploading}
          onClick={() => setShowForm(false)}
          style={{background:"transparent",boxShadow:"none"}}
          className="rounded-lg p-2 text-gray-400 hover:text-red-400"
          aria-label="Close"
        >
          <X size={19}/>
        </button>

      </div>

      {/* HORIZONTAL TABS */}

      <div className="grid grid-cols-3 gap-3 px-5 pt-5">

        {["Hotel Details","Owner & Location","Image & Licence"].map((label,index) => (

          <button
            key={label}
            type="button"
            disabled={uploading}
            onClick={() => setPartnerStep(index)}
            style={{
              background:"transparent",
              boxShadow:"none",
              borderRadius:0
            }}
            className={`flex flex-col items-center justify-center gap-2 border-b-2 pb-3 text-xs font-semibold transition sm:flex-row ${
              partnerStep === index
                ? "border-red-500 text-red-400"
                : "border-white/10 text-gray-500"
            }`}
          >

            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
              partnerStep === index
                ? "bg-red-600 text-white"
                : "bg-white/5 text-gray-400"
            }`}>
              {index+1}
            </span>

            {label}

          </button>

        ))}

      </div>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();

          if (uploading) return;

          const invalid = Array.from(e.currentTarget.elements)
            .find(field => field.willValidate && !field.validity.valid);

          if (invalid) {
            setPartnerStep(Number(
              invalid.closest("[data-partner-step]")?.dataset.partnerStep || 0
            ));

            requestAnimationFrame(() => {
              invalid.focus();
              invalid.reportValidity();
            });

            return;
          }

          addPartner(e);
        }}
        className="p-5"
      >

        {/* STEP 1 */}

        <div
          hidden={partnerStep !== 0}
          data-partner-step="0"
        >
          <motion.section
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-white/10 bg-[#191419] p-4"
                  >

                    <h2 className="flex items-center gap-3 text-sm font-semibold">
                      <Building2 className="text-red-400" />
                      Hotel Information
                    </h2>

                    <div className="mt-3 grid gap-3 sm:grid-cols-2">

                      <label className="text-xs text-gray-300">
                        Hotel Name *

                        <input
                          required
                          name="name"
                          value={form.name}
                          onChange={updateForm}
                          placeholder="Enter hotel name"
                          className={inputStyle}
                        />
                      </label>

                      <label className="text-xs text-gray-300">
                        Hotel Type *

                        <select
                          required
                          name="hotelType"
                          value={form.hotelType}
                          onChange={updateForm}
                          className={inputStyle}
                        >
                          <option value="">Select type</option>
                          <option>Hotel</option>
                          <option>Restaurant</option>
                          <option>Bakery</option>
                          <option>Cafe</option>
                          <option>Resort</option>
                          <option>Cloud Kitchen</option>
                        </select>
                      </label>

                      <label className="text-xs text-gray-300 sm:col-span-2">
                        Hotel Description

                        <textarea
                          name="description"
                          value={form.description}
                          onChange={updateForm}
                          rows={2}
                          placeholder="Describe your hotel..."
                          className={inputStyle}
                        />
                      </label>

                    </div>

                  </motion.section>
        </div>

        {/* STEP 2 */}

        <div
          hidden={partnerStep !== 1}
          data-partner-step="1"
        >
          <div className="space-y-3">
            <section className="rounded-xl border border-white/10 bg-[#191419] p-4">

                    <h2 className="flex items-center gap-3 text-sm font-semibold">
                      <User className="text-red-400" />
                      Owner Information
                    </h2>

                    <div className="mt-3 grid gap-3 sm:grid-cols-2">

                      <label className="text-xs text-gray-300 sm:col-span-2">
                        Owner Full Name *

                        <input
                          required
                          name="owner"
                          value={form.owner}
                          onChange={updateForm}
                          placeholder="Enter owner name"
                          className={inputStyle}
                        />
                      </label>

                      <label className="text-xs text-gray-300">
                        Email Address *

                        <input
                          required
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={updateForm}
                          placeholder="hotel@example.com"
                          className={inputStyle}
                        />
                      </label>

                      <label className="text-xs text-gray-300">
                        Phone Number *

                        <input
                          required
                          type="tel"
                          name="phone"
                          maxLength={10}
                          value={form.phone}
                          onChange={updateForm}
                          placeholder="10-digit mobile number"
                          className={inputStyle}
                        />
                      </label>

                    </div>

                  </section>
            <section className="rounded-xl border border-white/10 bg-[#191419] p-4">

                    <h2 className="flex items-center gap-3 text-sm font-semibold">
                      <MapPin className="text-red-400" />
                      Hotel Location
                    </h2>

                    <div className="mt-3 grid gap-3 sm:grid-cols-2">

                      <label className="text-xs text-gray-300 sm:col-span-2">
                        Complete Address *

                        <textarea
                          required
                          name="location"
                          value={form.location}
                          onChange={updateForm}
                          rows={2}
                          placeholder="Building, street, town..."
                          className={inputStyle}
                        />
                      </label>

                      <label className="text-xs text-gray-300">
                        District *

                        <select
                          required
                          name="district"
                          value={form.district}
                          onChange={updateForm}
                          className={inputStyle}
                        >
                          <option value="">Select district</option>

                          {districts.map(district => (
                            <option key={district}>
                              {district}
                            </option>
                          ))}

                        </select>
                      </label>

                      <label className="text-xs text-gray-300">
                        Pincode *

                        <input
                          required
                          inputMode="numeric"
                          name="pincode"
                          maxLength={6}
                          value={form.pincode}
                          onChange={updateForm}
                          placeholder="680000"
                          className={inputStyle}
                        />
                      </label>

                    </div>

                  </section>
          </div>
        </div>

        {/* STEP 3 */}

        <div
          hidden={partnerStep !== 2}
          data-partner-step="2"
        >
          <div className="grid items-start gap-3 sm:grid-cols-2">

            <motion.section
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="rounded-xl border border-white/10 bg-[#191419] p-4"
                  >

                    <h2 className="text-sm font-semibold">
                      Hotel Image
                    </h2>

                    <label className="mt-3 block cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-red-500/25 bg-[#100d10] transition hover:border-red-500/60">

                      {form.image ? (

                        <img
                          src={form.image}
                          alt="Hotel preview"
                          className="h-32 w-full object-cover"
                        />

                      ) : (

                        <div className="flex flex-col items-center justify-center px-4 py-5 text-center">

                          <ImagePlus
                            size={28}
                            className="mb-4 text-red-400"
                          />

                          <p className="font-bold">
                            Upload Hotel Image
                          </p>

                          <p className="mt-2 text-xs text-gray-500">
                            JPG, PNG, WEBP · Maximum 1 MB
                          </p>

                        </div>

                      )}

                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={uploadImage}
                        disabled={uploading}
                        className="sr-only"
                      />

                    </label>

                    {uploading && (
                      <p className="mt-3 text-sm text-gray-400">
                        Loading image...
                      </p>
                    )}

                    {form.image && (
                      <button
                        type="button"
                        onClick={() => setForm(previous => ({
                          ...previous,
                          image: ""
                        }))}
                        className="mt-4 w-full rounded-xl border border-red-500/20 py-3 text-sm text-red-400"
                      >
                        Remove Image
                      </button>
                    )}

                  </motion.section>

            <div className="space-y-3">
              <section className="rounded-xl border border-white/10 bg-[#191419] p-4">

                    <h2 className="flex items-center gap-3 text-sm font-semibold">
                      <ShieldCheck className="text-red-400" />
                      Licence Details
                    </h2>

                    <label className="mt-3 block text-xs text-gray-300">
                      FSSAI Number *

                      <input
                        required
                        inputMode="numeric"
                        name="fssai"
                        maxLength={14}
                        value={form.fssai}
                        onChange={updateForm}
                        placeholder="14-digit FSSAI number"
                        className={inputStyle}
                      />
                    </label>

                    <p className="mt-3 text-xs text-amber-400">
                      Licence number requires independent verification.
                    </p>

                  </section>
              <section className="rounded-xl border border-red-500/20 bg-gradient-to-br from-[#351118] to-[#191419] p-4">

                    <p className="text-sm text-gray-400">
                      Registration Status
                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-amber-400">
                      {editingId
                        ? rows.find(hotel => hotel.id === editingId)?.status
                        : "Pending Review"}
                    </h2>

                    <p className="mt-3 text-sm text-gray-400">
                      {editingId
                        ? "Existing partner details will be updated."
                        : "New partners will be added to the pending list for admin review."}
                    </p>

                  </section>
            </div>

          </div>
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400">
            {error}
          </p>
        )}

        {/* ACTION BUTTONS */}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">

          <div>
            <p className="text-xs text-gray-400">
              Step {partnerStep+1} of 3
            </p>

            <div className="mt-2 flex gap-1">
              {[0,1,2].map(index => (
                <span
                  key={index}
                  className={`h-1 w-7 rounded-full ${
                    index <= partnerStep
                      ? "bg-red-500"
                      : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-2">

            <button
              type="button"
              disabled={uploading}
              onClick={() => partnerStep === 0
                ? setShowForm(false)
                : setPartnerStep(step => step-1)}
              style={{background:"transparent",boxShadow:"none"}}
              className="rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-gray-300"
            >
              {partnerStep === 0 ? "Cancel" : "← Back"}
            </button>

            {partnerStep < 2 ? (

              <button
                type="button"
                disabled={uploading}
                onClick={(e) => {

                  const fields = Array.from(e.currentTarget.form.elements)
                    .filter(field =>
                      field.closest("[data-partner-step]")?.dataset.partnerStep === String(partnerStep)
                    );

                  const invalid = fields.find(field =>
                    field.willValidate && !field.validity.valid
                  );

                  if (invalid) {
                    invalid.reportValidity();
                    return;
                  }

                  setPartnerStep(step => step+1);
                }}
                className="rounded-lg bg-gradient-to-r from-red-600 to-red-700 px-5 py-2.5 text-xs font-semibold text-white"
              >
                Continue →
              </button>

            ) : (

              <button
                type="submit"
                disabled={uploading}
                className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-red-600 to-red-700 px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
              >
                <Save size={15}/>
                {uploading
                  ? "Uploading..."
                  : editingId
                    ? "Update Hotel"
                    : "Save Hotel"}
              </button>

            )}

          </div>

        </div>

      </form>

    </motion.div>

  </div>,

  document.body
)}


    </div>
  );
}

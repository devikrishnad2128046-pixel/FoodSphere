import { createPortal } from "react-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Leaf, Plus, Utensils, Eye, Pencil,
  Pause, Play, Trash2, X, Search,
  ImagePlus, Save, Layers
} from "lucide-react";

import {
  AdminPageHeader,
  MiniStat,
  StatusPill
} from "../../../components/AdminComponents/AdminPrimitives";

import { adminStatusTone } from "../../../data/adminMockData";
import { useRescue } from "../../../context/RescueContext";
import { getRescueStatus } from "../../../utils/rescueUtils";

const emptyForm = {
  foodName: "",
  hotelName: "",
  hotelId: "",
  hotelAddress: "",
  category: "",
  foodType: "Veg",
  originalPrice: "",
  rescuePrice: "",
  quantity: "",
  preparedAt: "",
  saleStart: "",
  saleEnd: "",
  pickupDeadline: "",
  safeConsumptionDeadline: "",
  storageConditions: "",
  allergyInfo: "",
  description: "",
  image: ""
};

const inputStyle =
  "w-full rounded-xl border border-white/10 bg-[#151015] px-4 py-3 text-sm text-white outline-none focus:border-red-500";

const buttonStyle = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",
  boxShadow: "none"
};

const money = value =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

function localDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  return new Date(
    date.getTime() - date.getTimezoneOffset() * 60000
  ).toISOString().slice(0, 16);
}

function displayDate(value) {
  const date = new Date(value);
  return value && Number.isFinite(date.getTime())
    ? date.toLocaleString("en-IN")
    : "Not recorded";
}

export default function AdminRescue() {
  const {
    listings,
    orders,
    addListing,
    updateListing,
    deleteListing
  } = useRescue();

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [listingStep, setListingStep] = useState(0);

  useEffect(() => {
    if (showForm) {
      setListingStep(0);
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
  }, [showForm]);

  const [editingId, setEditingId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const [hotels] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("foodsphereAdminHotels") || "[]"
      );
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const selected = listings.find(
    item => item.id === selectedId
  );

  const statusOf = item =>
    item.isAvailable === false
      ? "Paused"
      : getRescueStatus(item, now);

  const filtered = listings.filter(item => {
    const matches = `${item.foodName} ${item.hotelName}`
      .toLowerCase()
      .includes(query.toLowerCase());

    return matches &&
      (filter === "All" || statusOf(item) === filter);
  });

  const live = listings.filter(item =>
    ["Live Sale", "Ending Soon"].includes(statusOf(item))
  );

  const available = live.reduce(
    (sum, item) => sum + Number(item.quantity || 0), 0
  );

  const discount = Number(form.originalPrice) > 0
    ? Math.round(
        (1 - Number(form.rescuePrice) /
        Number(form.originalPrice)) * 100
      )
    : 0;

  function openCreate() {
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
    setMessage("");
    setShowForm(true);
  }

  function openEdit(item) {
    setEditingId(item.id);

    setForm({
      ...emptyForm,
      ...item,
      preparedAt: localDate(item.preparedAt),
      saleStart: localDate(item.saleStart),
      saleEnd: localDate(item.saleEnd),
      pickupDeadline: localDate(item.pickupDeadline),
      safeConsumptionDeadline:
        localDate(item.safeConsumptionDeadline)
    });

    setError("");
    setMessage("");
    setShowForm(true);
  }

  function updateForm(e) {
    const { name, value } = e.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));
  }

  function selectHotel(e) {
    const hotel = hotels.find(
      item => item.id === e.target.value
    );

    if (!hotel) return;

    setForm(previous => ({
      ...previous,
      hotelId: hotel.id,
      hotelName: hotel.name,
      hotelAddress: hotel.location || ""
    }));
  }

  function uploadImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"]
      .includes(file.type)) {
      setError("Choose a JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > 1024 * 1024) {
      setError("Image must be smaller than 1 MB.");
      return;
    }

    setUploading(true);
    setError("");

    const reader = new FileReader();

    reader.onload = () => {
      setForm(previous => ({
        ...previous,
        image: reader.result
      }));
      setUploading(false);
    };

    reader.onerror = () => {
      setError("Unable to read image.");
      setUploading(false);
    };

    reader.readAsDataURL(file);
  }

  function hasReservations(id) {
    let savedOrders = [];

    try {
      savedOrders = JSON.parse(
        localStorage.getItem("foodsphereRescueOrders") || "[]"
      );
    } catch {
      return true;
    }

    if (!Array.isArray(savedOrders)) return true;

    return [...orders, ...savedOrders].some(order =>
      !["Cancelled", "Completed", "Collected", "Delivered"]
        .includes(order.status) &&
      (order.items || []).some(item =>
        item.id === id ||
        item.listingId === id ||
        item.baseFoodId === id
      )
    );
  }

  function saveListing(e) {
    e.preventDefault();
    setError("");

    const original = Number(form.originalPrice);
    const price = Number(form.rescuePrice);
    const quantity = Number(form.quantity);

    if (
      !form.foodName.trim() ||
      !form.hotelName.trim() ||
      !form.hotelAddress.trim() ||
      !form.category.trim() ||
      !form.storageConditions.trim()
    ) {
      setError("Complete all required food and hotel details.");
      return;
    }

    if (
      !Number.isFinite(original) ||
      !Number.isFinite(price) ||
      original <= 0 ||
      price <= 0 ||
      price >= original
    ) {
      setError("Rescue price must be below the original price.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 0) {
      setError("Enter a valid available quantity.");
      return;
    }

    const prepared = new Date(form.preparedAt).getTime();
    const start = new Date(form.saleStart).getTime();
    const end = new Date(form.saleEnd).getTime();
    const pickup = new Date(form.pickupDeadline).getTime();
    const deadline =
      new Date(form.safeConsumptionDeadline).getTime();

    if (
      ![prepared, start, end, pickup, deadline]
        .every(Number.isFinite) ||
      prepared > Date.now() ||
      prepared > start ||
      start >= end ||
      end > pickup ||
      pickup > deadline ||
      end <= Date.now()
    ) {
      setError(
        "Check prepared time, sale window, pickup and consumption deadlines."
      );
      return;
    }

    if (editingId && hasReservations(editingId)) {
      setError("Resolve active reservations before editing this listing.");
      return;
    }

    const data = {
      ...form,
      foodName: form.foodName.trim(),
      originalPrice: original,
      rescuePrice: price,
      quantity,
      preparedAt: new Date(prepared).toISOString(),
      saleStart: new Date(start).toISOString(),
      saleEnd: new Date(end).toISOString(),
      pickupDeadline: new Date(pickup).toISOString(),
      safeConsumptionDeadline:
        new Date(deadline).toISOString(),
      allergens: null,
      allergenVerified: false,
      isDemo: true
    };

    if (editingId) {
      updateListing(editingId, data);
      setMessage("Listing updated successfully!");
    } else {
      addListing(data);
      setMessage("New rescue listing created!");
    }

    setShowForm(false);
    setEditingId(null);
    setQuery("");
    setFilter("All");
  }

  function toggleListing(item) {
    setError("");
    setMessage("");

    if (item.isAvailable === false) {
      const candidate = {
        ...item,
        isAvailable: true
      };

      const end = new Date(item.saleEnd).getTime();
      const deadline =
        new Date(item.safeConsumptionDeadline).getTime();

      if (
        !Number.isFinite(end) ||
        !Number.isFinite(deadline) ||
        end <= Date.now() ||
        deadline <= Date.now() ||
        Number(item.quantity) <= 0 ||
        !["Live Sale", "Upcoming", "Ending Soon"]
          .includes(getRescueStatus(candidate))
      ) {
        setError("Expired or sold-out listings cannot be resumed.");
        return;
      }

      updateListing(item.id, { isAvailable: true });
      setMessage("Listing resumed successfully!");
    } else {
      updateListing(item.id, { isAvailable: false });
      setMessage("Listing paused successfully!");
    }
  }

  function removeListing(item) {
    setError("");
    setMessage("");

    if (hasReservations(item.id)) {
      setError("This listing has active reservations.");
      return;
    }

    if (!window.confirm(
      `Delete "${item.foodName}" permanently?`
    )) return;

    deleteListing(item.id);
    setSelectedId(null);
    setMessage("Listing deleted successfully!");
  }


  useEffect(() => {
    if (!selectedId) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [selectedId]);

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-7 sm:px-8 lg:px-10">

      <AdminPageHeader
        eyebrow="FOOD RESCUE OPERATIONS"
        title="Rescue Marketplace"
        description="Create and manage surplus food listings across partner hotels."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-700 to-red-500 px-5 py-3 text-sm font-bold text-white"
          >
            <Plus size={18} />
            Create Listing
          </button>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <MiniStat
          label="Total Listings"
          value={String(listings.length)}
          detail="Saved rescue foods"
          icon={Layers}
        />

        <MiniStat
          label="Live Sales"
          value={String(live.length)}
          detail="Currently available"
          icon={Leaf}
          tone="green"
        />

        <MiniStat
          label="Available Meals"
          value={String(available)}
          detail="Live sale portions"
          icon={Utensils}
        />

        <MiniStat
          label="Paused Listings"
          value={String(listings.filter(
            item => statusOf(item) === "Paused"
          ).length)}
          detail="Temporarily unavailable"
          icon={Pause}
          tone="amber"
        />

      </div>

      {message && (
        <p className="mt-5 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-400">
          {message}
        </p>
      )}

      {error && !showForm && (
        <p role="alert" className="mt-5 rounded-xl bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </p>
      )}

      <section className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#191419]">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5">

          <div>
            <h2 className="text-lg font-bold text-white">
              Rescue Listings
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Manage food availability and rescue sales
            </p>
          </div>

          <span className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-bold text-red-300">
            {filtered.length} Listings
          </span>

        </div>

        <div className="flex flex-wrap gap-3 border-b border-white/10 p-5">

          <div className="relative flex-1">

            <Search
              size={17}
              className="absolute left-4 top-3.5 text-gray-500"
            />

            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search food or partner hotel..."
              className={`${inputStyle} pl-11`}
            />

          </div>

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#151015] px-4 py-3 text-sm text-gray-300"
          >
            {[
              "All", "Live Sale", "Upcoming",
              "Ending Soon", "Sale Ended",
              "Sold Out", "Paused"
            ].map(status => (
              <option key={status}>{status}</option>
            ))}
          </select>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1100px] text-left text-sm">

            <thead className="bg-[#251a23]">

              <tr>
                {[
                  "Food Item", "Partner Hotel",
                  "Original Price", "Rescue Price",
                  "Stock", "Sale Ends",
                  "Status", "Actions"
                ].map(header => (
                  <th
                    key={header}
                    className="whitespace-nowrap px-4 py-5 text-[10px] font-bold uppercase tracking-wider text-gray-400"
                  >
                    {header}
                  </th>
                ))}
              </tr>

            </thead>

            <tbody>

              {filtered.map((item, index) => (

                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: Math.min(index * 0.04, 0.3)
                  }}
                  className="border-b border-white/5 hover:bg-red-500/[0.035]"
                >

                  <td className="px-4 py-5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-red-500/10">

                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.foodName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Utensils
                            size={20}
                            className="text-red-400"
                          />
                        )}

                      </div>

                      <div>
                        <p className="font-bold text-white">
                          {item.foodName}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {item.foodType} · {item.category}
                        </p>
                      </div>

                    </div>

                  </td>

                  <td className="px-4 py-5 text-xs text-gray-400">
                    {item.hotelName || "Not recorded"}
                  </td>

                  <td className="px-4 py-5 text-gray-500 line-through">
                    {money(item.originalPrice)}
                  </td>

                  <td className="px-4 py-5 font-black text-red-400">
                    {money(item.rescuePrice)}
                  </td>

                  <td className="px-4 py-5 font-bold">
                    {item.quantity}
                  </td>

                  <td className="px-4 py-5 text-xs text-gray-400">
                    {displayDate(item.saleEnd)}
                  </td>

                  <td className="whitespace-nowrap px-4 py-5">

                    <StatusPill
                      tone={adminStatusTone(statusOf(item))}
                    >
                      {statusOf(item)}
                    </StatusPill>

                  </td>

                  <td className="px-4 py-5">

                    <div className="flex items-center gap-2">

                      {[
                        {
                          label: "View Details",
                          Icon: Eye,
                          color: "#d1d5db",
                          action: () => setSelectedId(item.id)
                        },
                        {
                          label: "Edit Listing",
                          Icon: Pencil,
                          color: "#93c5fd",
                          action: () => openEdit(item)
                        },
                        {
                          label: item.isAvailable === false
                            ? "Resume Listing"
                            : "Pause Listing",
                          Icon: item.isAvailable === false
                            ? Play : Pause,
                          color: "#fbbf24",
                          action: () => toggleListing(item)
                        },
                        {
                          label: "Delete Listing",
                          Icon: Trash2,
                          color: "#fb7185",
                          action: () => removeListing(item)
                        }
                      ].map(({ label, Icon, color, action }) => (

                        <button
                          key={label}
                          type="button"
                          title={label}
                          aria-label={label}
                          onClick={action}
                          style={{
                            ...buttonStyle,
                            color,
                            padding: 0,
                            borderRadius: "9px"
                          }}
                          className="flex h-9 w-9 shrink-0 items-center justify-center transition hover:scale-105"
                        >
                          <Icon size={17} />
                        </button>

                      ))}

                    </div>

                  </td>

                </motion.tr>

              ))}

              {!filtered.length && (
                <tr>
                  <td colSpan={8} className="py-20 text-center text-gray-500">
                    No rescue listings found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        <div className="border-t border-white/10 p-5 text-xs text-gray-500">
          Showing {filtered.length} of {listings.length} listings
        </div>

      </section>

      {/* CREATE AND EDIT LISTING FORM */}

      {showForm && createPortal(

        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 text-white backdrop-blur-md sm:p-6">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            role="dialog" aria-modal="true" aria-label="Rescue listing form" className="relative w-full max-w-[800px] max-h-[90vh] overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-white/10 bg-[#100d10] p-4 shadow-2xl shadow-black/60 sm:p-5"
          >

            

<div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">

  <div className="flex items-center gap-3">
    <button
      type="button"
      disabled={uploading}
      onClick={() => setShowForm(false)}
      style={buttonStyle}
      className="rounded-lg px-3 py-2 text-sm text-gray-300"
    >
      ← Back
    </button>

    <div>
      <h1 className="text-xl font-bold">
        {editingId ? "Edit Listing" : "Create New Listing"}
      </h1>
      <p className="mt-1 text-xs text-gray-500">
        Food Rescue Management
      </p>
    </div>
  </div>

  <button
    type="button"
    disabled={uploading}
    onClick={() => setShowForm(false)}
    style={buttonStyle}
    className="rounded-lg p-2 text-gray-400"
  >
    <X size={18} />
  </button>

</div>

<div className="mb-5 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-[#191419] p-1.5">
  {["Food Details", "Pricing & Image", "Food Safety"].map((label, index) => (
    <button
      key={label}
      type="button"
      onClick={() => setListingStep(index)}
      style={{
        background: listingStep === index ? "#b91f32" : "transparent",
        boxShadow: "none",
        border: "none"
      }}
      className={`rounded-lg px-2 py-2.5 text-xs font-semibold transition ${
        listingStep === index ? "text-white" : "text-gray-400"
      }`}
    >
      {label}
    </button>
  ))}
</div>

<form
      onSubmit={saveListing}
      onInvalidCapture={(e) => {
        const name = e.target.name;
        if (["foodName", "category", "hotelName", "hotelAddress"].includes(name)) {
          setListingStep(0);
        } else if (["originalPrice", "rescuePrice", "quantity"].includes(name)) {
          setListingStep(1);
        } else {
          setListingStep(2);
        }
      }}
      className="space-y-4"
    >

  {/* PROFESSIONAL FORM STYLES */}

  <style>{`
    .rescue-pro-panel {
      background: transparent;
      border: none;
      border-radius: 14px;
      overflow: hidden;
      transition: border-color 0.25s ease;
    }

    .rescue-pro-panel:focus-within {
      border-color: rgba(239,68,68,0.25);
    }

    .rescue-pro-heading {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      border-bottom: 1px solid rgba(255,255,255,0.07);
      background: rgba(255,255,255,0.015);
    }

    .rescue-pro-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: rgba(239,68,68,0.10);
      color: #fb7185;
    }

    .rescue-pro-label {
      display: block;
      margin-bottom: 6px;
      color: #c4b9c1;
      font-size: 12px;
      font-weight: 500;
    }

    .rescue-pro-input {
      width: 100%;
      min-width: 0;
      padding: 9px 12px;
      border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.10);
      background: #100d10;
      color: #f5f5f5;
      font-size: 13px;
      outline: none;
      color-scheme: dark;
      transition: all 0.2s ease;
    }

    .rescue-pro-input:focus {
      border-color: #e54858;
      box-shadow: 0 0 0 3px rgba(239,68,68,0.07);
    }

    .rescue-pro-input::placeholder {
      color: #71656e;
    }

    .rescue-pro-input option {
      background: #191419;
      color: white;
    }

    textarea.rescue-pro-input {
      resize: vertical;
      min-height: 65px;
    }
  `}</style>

  <div hidden={listingStep !== 0}>\n{/* FOOD DETAILS */}

  <motion.section
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    className="rescue-pro-panel"
  >

    <div className="rescue-pro-heading">

      <span className="rescue-pro-icon">
        <Utensils size={17} />
      </span>

      <div className="flex-1">
        <h2 className="text-sm font-semibold text-white">
          Food Details
        </h2>
        <p className="mt-0.5 text-[11px] text-gray-400">
          Basic food and partner information
        </p>
      </div>

      <span className="text-[11px] tracking-wider text-gray-500">
        01
      </span>

    </div>

    <div className="grid gap-x-4 gap-y-3 p-4 sm:grid-cols-2">

      {[
        ["foodName", "Food Name", "e.g. Paneer Biryani"],
        ["category", "Food Category", "e.g. Lunch"]
      ].map(([name, label, placeholder]) => (

        <label key={name} className="min-w-0">

          <span className="rescue-pro-label">
            {label} <span className="text-red-400">*</span>
          </span>

          <input
            required
            name={name}
            value={form[name]}
            onChange={updateForm}
            placeholder={placeholder}
            className="rescue-pro-input"
          />

        </label>

      ))}

      <label className="min-w-0">

        <span className="rescue-pro-label">
          Food Type
        </span>

        <select
          name="foodType"
          value={form.foodType}
          onChange={updateForm}
          className="rescue-pro-input"
        >
          <option value="Veg">Vegetarian</option>
          <option value="Non-Veg">Non-Vegetarian</option>
        </select>

      </label>

      <label className="min-w-0">

        <span className="rescue-pro-label">
          Registered Partner Hotel
        </span>

        <select
          value={form.hotelId}
          onChange={selectHotel}
          className="rescue-pro-input"
        >

          <option value="">Select partner hotel</option>

          {hotels
            .filter(hotel => hotel.status === "Active")
            .map(hotel => (
              <option key={hotel.id} value={hotel.id}>
                {hotel.name}
              </option>
            ))}

        </select>

      </label>

      {[
        ["hotelName", "Hotel Name", "Enter hotel name"],
        ["hotelAddress", "Pickup Address", "Enter pickup location"]
      ].map(([name, label, placeholder]) => (

        <label key={name} className="min-w-0">

          <span className="rescue-pro-label">
            {label} <span className="text-red-400">*</span>
          </span>

          <input
            required
            name={name}
            value={form[name]}
            onChange={updateForm}
            placeholder={placeholder}
            className="rescue-pro-input"
          />

        </label>

      ))}

    </div>

  </motion.section>

  </div>\n<div hidden={listingStep !== 1}>\n{/* PRICING AND IMAGE */}

  <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">

    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className="rescue-pro-panel"
    >

      <div className="rescue-pro-heading">

        <span className="rescue-pro-icon font-bold">
          ₹
        </span>

        <div className="flex-1">

          <h2 className="text-sm font-semibold">
            Pricing & Stock
          </h2>

          <p className="mt-0.5 text-[11px] text-gray-400">
            Set rescue pricing and available portions
          </p>

        </div>

        <span className="text-[11px] text-gray-500">
          02
        </span>

      </div>

      <div className="p-4">

        <div className="grid gap-3 sm:grid-cols-3">

          {[
            ["originalPrice", "Original Price (₹)"],
            ["rescuePrice", "Rescue Price (₹)"],
            ["quantity", "Available Quantity"]
          ].map(([name, label]) => (

            <label key={name} className="min-w-0">

              <span className="rescue-pro-label">
                {label} <span className="text-red-400">*</span>
              </span>

              <input
                required
                type="number"
                min="0"
                step={name === "quantity" ? "1" : "0.01"}
                name={name}
                value={form[name]}
                onChange={updateForm}
                placeholder={name === "quantity" ? "0" : "0.00"}
                className="rescue-pro-input"
              />

            </label>

          ))}

        </div>

        {/* LIVE DISCOUNT */}

        <div className="mt-4 grid grid-cols-3 items-center divide-x divide-white/10 rounded-xl border border-red-500/15 bg-gradient-to-r from-[#301820] to-[#21151d] py-3">

          <div className="px-4">

            <p className="text-[11px] text-gray-400">
              Original Price
            </p>

            <p className="mt-1 text-sm font-semibold text-gray-400 line-through">
              {money(form.originalPrice)}
            </p>

          </div>

          <div className="px-4">

            <p className="text-[11px] text-gray-400">
              Rescue Price
            </p>

            <p className="mt-1 text-lg font-bold text-white">
              {money(form.rescuePrice)}
            </p>

          </div>

          <div className="px-4">

            <p className="text-[11px] text-gray-400">
              Discount
            </p>

            <p className="mt-1 text-lg font-bold text-red-400">
              {Math.max(0, discount)}%
            </p>

          </div>

        </div>

      </div>

    </motion.section>

    {/* IMAGE UPLOAD */}

    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="rescue-pro-panel"
    >

      <div className="rescue-pro-heading">

        <span className="rescue-pro-icon">
          <ImagePlus size={17} />
        </span>

        <div className="flex-1">

          <h2 className="text-sm font-semibold">
            Food Image
          </h2>

          <p className="mt-0.5 text-[11px] text-gray-400">
            Listing thumbnail
          </p>

        </div>

        <span className="text-[11px] text-gray-500">
          03
        </span>

      </div>

      <div className="p-4">

        <label className="flex min-h-[120px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-red-500/25 bg-[#100d10] p-3 transition hover:border-red-400 hover:bg-red-500/5">

          {form.image ? (

            <img
              src={form.image}
              alt="Food preview"
              className="h-24 w-full rounded-lg object-cover"
            />

          ) : (

            <>

              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 text-red-400">
                <ImagePlus size={20} />
              </div>

              <span className="text-xs font-semibold text-white">
                Click to upload food image
              </span>

            </>

          )}

          <span className="mt-2 text-[10px] text-gray-500">
            JPG, PNG, WEBP · Max 1 MB
          </span>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={uploadImage}
            disabled={uploading}
            className="hidden"
          />

        </label>

      </div>

    </motion.section>

  </div>

  </div>\n<div hidden={listingStep !== 2}>\n{/* FOOD SAFETY */}

  <motion.section
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.15 }}
    className="rescue-pro-panel"
  >

    <div className="rescue-pro-heading">

      <span className="rescue-pro-icon">
        <Leaf size={17} />
      </span>

      <div className="flex-1">

        <h2 className="text-sm font-semibold">
          Sale Window & Food Safety
        </h2>

        <p className="mt-0.5 text-[11px] text-gray-400">
          Manage sale duration, pickup and consumption deadlines
        </p>

      </div>

      <span className="text-[11px] text-gray-500">
        04
      </span>

    </div>

    <div className="p-4">

      <div className="grid gap-3 sm:grid-cols-2">

        {[
          ["preparedAt", "Food Prepared Time"],
          ["saleStart", "Sale Start"],
          ["saleEnd", "Sale End"],
          ["pickupDeadline", "Pickup Deadline"],
          ["safeConsumptionDeadline", "Safe Consumption Deadline"]
        ].map(([name, label]) => (

          <label key={name} className="min-w-0">

            <span className="rescue-pro-label">
              {label} <span className="text-red-400">*</span>
            </span>

            <input
              required
              type="datetime-local"
              name={name}
              value={form[name]}
              onChange={updateForm}
              className="rescue-pro-input"
            />

          </label>

        ))}

      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">

        {[
          ["storageConditions", "Storage Conditions", "Enter actual storage conditions"],
          ["allergyInfo", "Allergy Information", "Enter known allergens"],
          ["description", "Food Description", "Describe the food item"]
        ].map(([name, label, placeholder]) => (

          <label key={name} className="min-w-0">

            <span className="rescue-pro-label">
              {label}
              {name === "storageConditions" && (
                <span className="text-red-400"> *</span>
              )}
            </span>

            <textarea
              required={name === "storageConditions"}
              rows={2}
              name={name}
              value={form[name]}
              onChange={updateForm}
              placeholder={placeholder}
              className="rescue-pro-input"
            />

          </label>

        ))}

      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/10 bg-amber-500/5 px-3 py-2">

        <span className="text-xs text-amber-400">!</span>

        <p className="text-[11px] leading-relaxed text-amber-300/80">
          Demo listing only. Food safety, storage and allergen
          information require independent verification before
          real-world sale.
        </p>

      </div>

    </div>

  </motion.section>

  </div>\n{error && (

    <p
      role="alert"
      className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-300"
    >
      {error}
    </p>

  )}

  
<div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">

  <div>
    <p className="text-xs font-semibold text-gray-300">
      Step {listingStep + 1} of 3
    </p>
    <div className="mt-2 flex gap-1">
      {[0, 1, 2].map(index => (
        <span
          key={index}
          className={`h-1 w-8 rounded-full ${
            index <= listingStep ? "bg-red-500" : "bg-white/10"
          }`}
        />
      ))}
    </div>
  </div>

  <div className="flex items-center gap-2">

    <button
      type="button"
      disabled={uploading}
      onClick={() => listingStep === 0
        ? setShowForm(false)
        : setListingStep(step => step - 1)}
      style={buttonStyle}
      className="rounded-lg px-4 py-2 text-xs font-semibold text-gray-300"
    >
      {listingStep === 0 ? "Cancel" : "← Back"}
    </button>

    {listingStep < 2 ? (
      <button
        type="button"
        disabled={uploading}
        onClick={(e) => {
          const fields = Array.from(e.currentTarget.form.elements)
            .filter(field => field.closest("[hidden]") === null);

          const invalid = fields.find(field =>
            field.willValidate && !field.checkValidity()
          );

          if (invalid) {
            invalid.reportValidity();
            return;
          }

          setListingStep(step => step + 1);
        }}
        className="rounded-lg bg-gradient-to-r from-red-600 to-red-700 px-5 py-2.5 text-xs font-semibold text-white"
      >
        Continue →
      </button>
    ) : (
      <button
        type="submit"
        disabled={uploading}
        className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-red-600 to-red-700 px-5 py-2.5 text-xs font-semibold text-white"
      >
        <Save size={15} />
        {uploading ? "Uploading..." : editingId ? "Save Changes" : "Create Listing"}
      </button>
    )}

  </div>
</div>

</form>


          </motion.div>

        </div>,
        document.body
      )}

      
      {/* VIEW LISTING DETAILS */}

      {selected && createPortal(

        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">

          <motion.div
            initial={{opacity:0, scale:0.97, y:10}}
            animate={{opacity:1, scale:1, y:0}}
            role="dialog"
            aria-modal="true"
            aria-label="Rescue Listing Details"
            onKeyDown={e => {
              if(e.key === "Escape") setSelectedId(null);
            }}
            className="w-full max-w-[850px] max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#191419] text-white shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >

            {/* HEADER */}

            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3">

              <button
                type="button"
                autoFocus
                onClick={() => setSelectedId(null)}
                style={{background:"transparent",boxShadow:"none"}}
                className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-400"
              >
                ← Back
              </button>

              <div className="flex-1">
                <h2 className="text-base font-bold">
                  Rescue Listing Details
                </h2>

                <p className="text-xs text-gray-500">
                  Food Rescue Management
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                style={{background:"transparent",boxShadow:"none"}}
                className="rounded-lg p-2 text-gray-400 hover:text-red-400"
                aria-label="Close"
              >
                <X size={20}/>
              </button>

            </div>

            <div className="space-y-4 p-5">

              {/* FOOD PROFILE */}

              <div className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-gradient-to-r from-[#301b25] to-[#21151d] p-3">

                {selected.image ? (

                  <img
                    src={selected.image}
                    alt={selected.foodName}
                    className="h-28 w-36 shrink-0 rounded-xl object-cover"
                  />

                ) : (

                  <div className="flex h-28 w-36 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                    <Utensils size={32}/>
                  </div>

                )}

                <div className="min-w-0 flex-1">

                  <p className="text-[10px] font-bold tracking-widest text-red-400">
                    FOOD RESCUE
                  </p>

                  <h2 className="mt-1 break-words text-xl font-bold">
                    {selected.foodName}
                  </h2>

                  <p className="mt-1 text-sm text-gray-400">
                    {selected.hotelName}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-2">

                    <span className="rounded-md bg-white/5 px-2 py-1 text-xs">
                      {selected.category}
                    </span>

                    <span className={`rounded-md px-2 py-1 text-xs ${
                      selected.foodType === "Veg"
                      ? "bg-green-500/10 text-green-400"
                      : "bg-red-500/10 text-red-400"
                    }`}>
                      {selected.foodType}
                    </span>

                    <StatusPill tone={adminStatusTone(statusOf(selected))}>
                      {statusOf(selected)}
                    </StatusPill>

                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-3">

                    <span className="text-xl font-bold text-red-400">
                      {money(selected.rescuePrice)}
                    </span>

                    <span className="text-sm text-gray-500 line-through">
                      {money(selected.originalPrice)}
                    </span>

                    {Number(selected.originalPrice) > 0 && (
                      <span className="rounded-md bg-green-500/10 px-2 py-1 text-xs font-bold text-green-400">
                        {Math.round(
                          (1 - Number(selected.rescuePrice) /
                          Number(selected.originalPrice)) * 100
                        )}% OFF
                      </span>
                    )}

                  </div>

                </div>

              </div>

              {/* INFORMATION SECTIONS */}

              <div className="grid items-start gap-3 sm:grid-cols-2">

                {[
                  {
                    title: "Food Information",
                    fields: [
                      ["Partner Hotel", selected.hotelName],
                      ["Category", selected.category],
                      ["Food Type", selected.foodType],
                      ["Available Quantity", selected.quantity],
                      ["Original Price", money(selected.originalPrice)],
                      ["Rescue Price", money(selected.rescuePrice)]
                    ]
                  },
                  {
                    title: "Rescue Schedule",
                    fields: [
                      ["Prepared Time", displayDate(selected.preparedAt)],
                      ["Sale Start", displayDate(selected.saleStart)],
                      ["Sale End", displayDate(selected.saleEnd)],
                      ["Pickup Deadline", displayDate(selected.pickupDeadline)],
                      ["Consumption Deadline", displayDate(selected.safeConsumptionDeadline)]
                    ]
                  }
                ].map(section => (

                  <section
                    key={section.title}
                    className="overflow-hidden rounded-xl border border-white/10"
                  >

                    <h3 className="border-b border-white/10 bg-[#241922] px-4 py-2.5 text-sm font-bold text-red-300">
                      {section.title}
                    </h3>

                    <div className="divide-y divide-white/5">

                      {section.fields.map(([label,value]) => (

                        <div
                          key={label}
                          className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-2 px-4 py-2 text-[13px]"
                        >

                          <span className="text-gray-400">
                            {label}
                          </span>

                          <span className="break-words text-right font-medium text-gray-200">
                            {value ?? "Not recorded"}
                          </span>

                        </div>

                      ))}

                    </div>

                  </section>

                ))}

              </div>

              {/* SAFETY DETAILS */}

              <section className="overflow-hidden rounded-xl border border-white/10">

                <h3 className="border-b border-white/10 bg-[#241922] px-4 py-2.5 text-sm font-bold text-red-300">
                  Food Safety & Pickup Information
                </h3>

                <div className="divide-y divide-white/5">

                  {[
                    ["Pickup Address", selected.hotelAddress],
                    ["Storage Conditions", selected.storageConditions],
                    ["Allergy Information", selected.allergyInfo],
                    ["Description", selected.description]
                  ].map(([label,value]) => (

                    <div
                      key={label}
                      className="grid grid-cols-[130px_minmax(0,1fr)] gap-3 px-4 py-2.5 text-[13px] sm:grid-cols-[170px_minmax(0,1fr)]"
                    >

                      <span className="text-gray-400">
                        {label}
                      </span>

                      <span className="whitespace-pre-wrap break-words text-gray-200">
                        {value || "Not recorded"}
                      </span>

                    </div>

                  ))}

                </div>

              </section>

            </div>

            {/* FOOTER */}

            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3">

              <p className="text-xs text-gray-500">
                FoodSphere · Rescue Management
              </p>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="rounded-lg bg-gradient-to-r from-red-700 to-red-500 px-5 py-2 text-sm font-bold text-white"
              >
                Close
              </button>

            </div>

          </motion.div>

        </div>,

        document.body

      )}


    </div>
  );
}

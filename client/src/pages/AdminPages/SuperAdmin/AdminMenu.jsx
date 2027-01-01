import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import {
  Plus,
  X,
  Upload,
  Utensils,
  ImagePlus,
  Save,
  ArrowLeft,
  CheckCircle,
  Package,
  IndianRupee
} from "lucide-react";

import {
  AdminPageHeader,
  AdminPanel,
  AdminSearch,
  AdminSelect,
  StatusPill
} from "../../../components/AdminComponents/AdminPrimitives";

import {
  adminMenuItems,
  adminStatusTone
} from "../../../data/adminMockData";

const STORAGE_KEY = "foodsphereAdminMenu";

const categories = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Bakery",
  "Pizza",
  "Snacks",
  "Beverages",
  "Desserts"
];

const hotels = [
  "The Green Table",
  "Harbour View",
  "Spice Garden Suites",
  "Cocoa Bean"
];

const emptyForm = {
  name: "",
  category: "",
  foodType: "Veg",
  hotel: "",
  price: "",
  quantity: "",
  description: "",
  allergyInfo: "",
  image: "",
  availability: "Available"
};

function loadItems() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "null"
    );

    if (Array.isArray(saved)) return saved;
  } catch {
    // Use demo data if saved data cannot be read.
  }

  return adminMenuItems.map((item, index) => ({
    id: `demo-${index}`,
    name: item[0],
    category: item[1],
    hotel: item[2],
    price: item[3],
    availability: item[4],
    image: ""
  }));
}


const menuFoodImages = {
  "veg biryani": "veg-biryani.jpg",
  "vegetable biryani": "veg-biryani.jpg",
  "chicken biryani": "chicken-biryani.jpg",
  "paneer butter masala": "paneer.jpg",
  "chocolate cake": "chocolate-cake.jpg",
  "chicken pizza": "chicken-pizza.jpg",
  "veg pizza": "veg-pizza.jpg",
  "chicken burger": "chicken-burger.jpg",
  "veg burger": "veg-burger.jpg",
  "chicken fried rice": "chicken-fried-rice.jpg",
  "veg fried rice": "veg-fried-rice.jpg",
  "chicken noodles": "chicken-noodles.jpg",
  "chicken sandwich": "chicken-sandwich.jpg",
  "masala dosa": "masala-dosa.jpg",
  "fish curry meals": "fish-meals.jpg",
  "fish meals": "fish-meals.jpg",
  "veg meals": "veg-meals.jpg",
  "grilled chicken": "grilled-chicken.jpg",
  "shawarma": "shawarma.jpg",
  "chicken shawarma": "shawarma.jpg",
  "herb chicken": "herb-chicken.jpg"
};

function getMenuFoodImage(item) {
  if (item.image) return item.image;

  const name = String(item.name || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  const image = menuFoodImages[name];

  return image ? `/images/${image}` : "";
}

export default function AdminMenu() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [items, setItems] = useState(loadItems);
  const [showForm, setShowForm] = useState(false);
  const [menuStep, setMenuStep] = useState(0);

  useEffect(() => {
    if (!showForm) return;

    setMenuStep(0);

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [showForm]);

  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const filtered = items.filter((item) => {
    const matchesSearch =
      `${item.name} ${item.category} ${item.hotel}`
        .toLowerCase()
        .includes(query.toLowerCase());

    const matchesCategory =
      category === "All categories" ||
      item.category.split(" · ")[0] === category;

    return matchesSearch && matchesCategory;
  });

  function saveItems(updatedItems) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedItems)
      );

      setItems(updatedItems);
      return true;
    } catch {
      setError("Unable to save. Browser storage may be full.");
      return false;
    }
  }

  function openForm() {
    setForm({ ...emptyForm });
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

  function uploadImage(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > 1024 * 1024) {
      setError("Please select an image smaller than 1 MB.");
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

  function addMenuItem(e) {
    e.preventDefault();
    setError("");

    if (uploading) return;

    if (
      !form.name.trim() ||
      !form.category ||
      !form.hotel ||
      form.price === "" ||
      form.quantity === ""
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const price = Number(form.price);
    const quantity = Number(form.quantity);

    if (
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      setError("Please enter a valid price and quantity.");
      return;
    }

    const newItem = {
      ...form,
      id: crypto.randomUUID(),
      name: form.name.trim(),
      price: `₹${price.toLocaleString("en-IN")}`,
      quantity,
      availability: quantity === 0
        ? "Paused"
        : form.availability,
      allergenVerified: false
    };

    if (!saveItems([newItem, ...items])) return;

    setShowForm(false);
    setForm({ ...emptyForm });
    setQuery("");
    setCategory("All categories");
    setMessage("Menu item added successfully!");
  }


  function deleteMenuItem(id) {
    const item = items.find(item => item.id === id);

    if (!item) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.name}"?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    const updatedItems = items.filter(
      item => item.id !== id
    );

    if (saveItems(updatedItems)) {
      setMessage("Menu item deleted successfully!");
    }
  }

  function toggleAvailability(id) {
    const item = items.find(item => item.id === id);

    if (
      item?.availability === "Paused" &&
      item.quantity === 0
    ) {
      setError("This item has no available stock.");
      return;
    }

    setError("");

    saveItems(
      items.map(item =>
        item.id === id
          ? {
              ...item,
              availability:
                item.availability === "Available"
                  ? "Paused"
                  : "Available"
            }
          : item
      )
    );
  }

  const inputStyle =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#100d10] px-4 py-3 text-sm text-white outline-none transition focus:border-red-500/60";

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-7 sm:px-8 lg:px-10">

      <AdminPageHeader
        eyebrow="CATALOGUE CONTROL"
        title="Menu catalogue"
        description="Review the platform catalogue and control menu availability across partners."
        actions={
          <button
            type="button"
            onClick={openForm}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-700 to-red-500 px-5 py-3 text-sm font-bold text-white transition hover:scale-105"
          >
            <Plus size={18} />
            Add menu item
          </button>
        }
      />

      {/* STATISTICS */}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">

        {[
          {
            label: "Total Menu Items",
            value: items.length,
            icon: Utensils
          },
          {
            label: "Available Items",
            value: items.filter(i => i.availability === "Available").length,
            icon: CheckCircle
          },
          {
            label: "Paused Items",
            value: items.filter(i => i.availability === "Paused").length,
            icon: Package
          }
        ].map(({ label, value, icon: Icon }) => (

          <motion.div
            key={label}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/10 bg-[#21151d] p-6"
          >
            <Icon size={25} className="mb-4 text-red-400" />

            <p className="text-sm text-gray-400">
              {label}
            </p>

            <h2 className="mt-2 text-3xl font-black text-white">
              {value}
            </h2>
          </motion.div>

        ))}

      </div>

      {message && (
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-400">
          <CheckCircle size={19} />
          {message}

          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setMessage("")}
            className="ml-auto"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {!showForm && error && (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {error}
        </p>
      )}

      {/* MENU TABLE */}

      <AdminPanel className="mt-6 overflow-hidden">

        <div className="flex flex-wrap gap-3 border-b border-white/10 p-4">

          <AdminSearch
            value={query}
            onChange={setQuery}
            placeholder="Search menu item, category, or hotel"
          />

          <AdminSelect
            value={category}
            onChange={setCategory}
            options={["All categories", ...categories]}
          />

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[800px] text-left text-sm">

            <thead className="bg-white/[0.02] text-[11px] uppercase tracking-wider text-gray-500">

              <tr>
                {[
                  "Menu item",
                  "Category",
                  "Partner hotel",
                  "Price",
                  "Availability",
                  "Actions"
                ].map(header => (
                  <th key={header} className="px-5 py-4">
                    {header}
                  </th>
                ))}
              </tr>

            </thead>

            <tbody>

              {filtered.map(item => (

                <tr
                  key={item.id}
                  className="border-t border-white/5 transition hover:bg-white/[0.03]"
                >

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      {getMenuFoodImage(item) ? (
                        <img
                          src={getMenuFoodImage(item)}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-xl border border-white/10 object-cover shadow-md transition duration-300 hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                          <Utensils size={22} />
                        </div>
                      )}

                      <div>
                        <p className="font-bold text-white">
                          {item.name}
                        </p>

                        {item.foodType && (
                          <p className="mt-1 text-xs text-gray-400">
                            {item.foodType} · {item.quantity} in stock
                          </p>
                        )}
                      </div>

                    </div>

                  </td>

                  <td className="px-5 py-4 text-gray-400">
                    {item.category}
                  </td>

                  <td className="px-5 py-4 text-gray-400">
                    {item.hotel}
                  </td>

                  <td className="px-5 py-4 font-bold">
                    {item.price}
                  </td>

                  <td className="px-5 py-4">
                    <StatusPill tone={adminStatusTone(item.availability)}>
                      {item.availability}
                    </StatusPill>
                  </td>

                  <td className="px-5 py-4">

                    
<div className="flex items-center gap-2">

<button
                      type="button"
                      onClick={() => toggleAvailability(item.id)}
                      className="rounded-lg border border-white/10 px-4 py-2 text-xs text-gray-300 transition hover:border-red-500/40"
                    >
                      {item.availability === "Available"
                        ? "Pause"
                        : "Enable"}
                    </button>

  <button
    type="button"
    onClick={() => deleteMenuItem(item.id)}
    style={{
      background: "rgba(239,68,68,0.08)",
      border: "1px solid rgba(239,68,68,0.25)",
      boxShadow: "none"
    }}
    className="inline-flex min-h-[36px] items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-red-400 transition hover:text-white"
  >

    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 10v6M14 10v6" />
    </svg>

    Delete

  </button>

</div>


                  </td>

                </tr>

              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-gray-400">
                    No menu items found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </AdminPanel>

      {/* FULL SCREEN ADD MENU FORM */}

      
{showForm && createPortal(

  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">

    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Add New Menu Item"
      className="w-full max-w-[820px] max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#191419] text-white shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >

      {/* COMPACT HEADER */}

      <div className="flex items-center gap-3 border-b border-white/10 px-6 py-4">

        <button
          type="button"
          disabled={uploading}
          onClick={() => setShowForm(false)}
          style={{background:"transparent",boxShadow:"none",border:"1px solid rgba(255,255,255,0.10)"}}
          className="rounded-lg border border-white/10 p-2 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
          <Utensils size={20} />
        </div>

        <div className="flex-1">
          <h1 className="text-lg font-bold tracking-tight">
            Add New Menu Item
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            Create a new food listing
          </p>
        </div>

        <button
          type="button"
          disabled={uploading}
          onClick={() => setShowForm(false)}
          style={{background:"transparent",boxShadow:"none",border:"1px solid rgba(255,255,255,0.10)"}}
          className="rounded-lg p-2 text-gray-400 hover:text-red-400"
        >
          <X size={19} />
        </button>

      </div>

      
      {/* MODERN STEP INDICATOR */}

      <div className="grid grid-cols-3 gap-4 px-6 pt-5">

        {[
          "Food Details",
          "Pricing & Stock",
          "Image & Availability"
        ].map((label,index) => (

          <button
            key={label}
            type="button"
            disabled={uploading}
            onClick={() => setMenuStep(index)}
            aria-current={menuStep === index ? "step" : undefined}
            style={{
              background:"transparent",
              boxShadow:"none",
              border:"none",
              outline:"none",
              padding:0
            }}
            className="flex flex-col gap-2 text-left"
          >

            <div className="flex items-center gap-2">

              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                menuStep === index
                  ? "bg-red-600 text-white"
                  : menuStep > index
                  ? "bg-green-500/10 text-green-400"
                  : "bg-white/5 text-gray-500"
              }`}>
                {menuStep > index ? "✓" : index + 1}
              </span>

              <span className={`text-xs font-semibold ${
                menuStep === index
                  ? "text-white"
                  : "text-gray-400"
              }`}>
                {label}
              </span>

            </div>

            <div className={`h-[3px] w-full rounded-full transition-all ${
              menuStep === index
                ? "bg-red-500"
                : menuStep > index
                ? "bg-green-500/50"
                : "bg-white/10"
            }`}/>

          </button>

        ))}

      </div>

<form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();

          const fields = Array.from(e.currentTarget.elements);
          const invalid = fields.find(field =>
            field.willValidate && !field.validity.valid
          );

          if (invalid) {
            const step = Number(invalid.closest("[data-menu-step]")?.dataset.menuStep || 0);
            setMenuStep(step);

            requestAnimationFrame(() => {
              invalid.reportValidity();
              invalid.focus();
            });

            return;
          }

          addMenuItem(e);
        }}
        className="px-6 pb-5 pt-4"
      >

        {/* STEP 1 - FOOD DETAILS */}

        <div
          hidden={menuStep !== 0}
          data-menu-step="0" className="rounded-xl border border-white/5 bg-[#211920] p-4 sm:p-5"
        >

          <h2 className="mb-1 text-lg font-semibold">
            Food Information
          </h2>

          <p className="mb-4 text-xs text-gray-400">
            Enter the basic details of your menu item.
          </p>

          <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">

            <label className="text-[13px] font-medium text-gray-300">
              Food Name *

              <input
                required
                name="name"
                value={form.name}
                onChange={updateForm}
                placeholder="Eg: Chicken Biryani"
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#120f13] px-3.5 py-3 text-sm text-white outline-none transition focus:border-red-500/60 focus:ring-2 focus:ring-red-500/10 placeholder:text-gray-600"
              />
            </label>

            <label className="text-[13px] font-medium text-gray-300">
              Category *

              <select
                        required
                        name="category"
                        value={form.category}
                        onChange={updateForm}
                        className="mt-2 w-full rounded-xl border border-white/10 bg-[#120f13] px-3.5 py-3 text-sm text-white outline-none transition focus:border-red-500/60 focus:ring-2 focus:ring-red-500/10 placeholder:text-gray-600"
                      >
                        <option value="">Select category</option>

                        {categories.map(value => (
                          <option key={value}>{value}</option>
                        ))}
                      </select>
            </label>

            <label className="text-[13px] font-medium text-gray-300">
              Food Type

              
<div className="mt-2 grid grid-cols-2 gap-2">

  {[
    ["Veg", "Vegetarian", "🌿"],
    ["Non-Veg", "Non-Vegetarian", "🍗"]
  ].map(([value,label,icon]) => (

    <button
      key={value}
      type="button"
      aria-pressed={form.foodType === value}
      onClick={() => setForm(previous => ({
        ...previous,
        foodType:value
      }))}
      style={{
        boxShadow:"none",
        border: form.foodType === value
          ? value === "Veg"
            ? "1px solid #3c8055"
            : "1px solid #b94350"
          : "1px solid rgba(255,255,255,0.08)",
        background: form.foodType === value
          ? value === "Veg"
            ? "rgba(34,197,94,0.09)"
            : "rgba(239,68,68,0.09)"
          : "#120f13"
      }}
      className={`flex items-center justify-center gap-2 rounded-xl px-2 py-3 text-xs font-semibold transition ${
        form.foodType === value
          ? value === "Veg"
            ? "text-green-400"
            : "text-red-400"
          : "text-gray-400"
      }`}
    >
      <span>{icon}</span>
      {label}
    </button>

  ))}

</div>

            </label>

            <label className="text-[13px] font-medium text-gray-300">
              Partner Hotel *

              <select
                        required
                        name="hotel"
                        value={form.hotel}
                        onChange={updateForm}
                        className="mt-2 w-full rounded-xl border border-white/10 bg-[#120f13] px-3.5 py-3 text-sm text-white outline-none transition focus:border-red-500/60 focus:ring-2 focus:ring-red-500/10 placeholder:text-gray-600"
                      >
                        <option value="">Select hotel</option>

                        {hotels.map(value => (
                          <option key={value}>{value}</option>
                        ))}
                      </select>
            </label>

            <label className="text-[13px] font-medium text-gray-300 sm:col-span-2">
              Food Description

              <textarea
                name="description"
                value={form.description}
                onChange={updateForm}
                rows={3}
                placeholder="Describe the food item..."
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#120f13] px-3.5 py-3 text-sm text-white outline-none transition focus:border-red-500/60 focus:ring-2 focus:ring-red-500/10 placeholder:text-gray-600"
              />
            </label>

          </div>

        </div>

        {/* STEP 2 - PRICING */}

        <div
          hidden={menuStep !== 1}
          data-menu-step="1" className="rounded-xl border border-white/5 bg-[#211920] p-4 sm:p-5"
        >

          <h2 className="mb-1 text-lg font-semibold">
            Pricing & Stock
          </h2>

          <p className="mb-4 text-xs text-gray-400">
            Manage pricing and available portions.
          </p>

          <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">

            <label className="text-[13px] font-medium text-gray-300">
              Price (₹) *

              <input
                required
                type="number"
                min="0.01"
                step="0.01"
                name="price"
                value={form.price}
                onChange={updateForm}
                placeholder="150"
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#120f13] px-3.5 py-3 text-sm text-white outline-none transition focus:border-red-500/60 focus:ring-2 focus:ring-red-500/10 placeholder:text-gray-600"
              />
            </label>

            <label className="text-[13px] font-medium text-gray-300">
              Available Quantity *

              <input
                required
                type="number"
                min="0"
                step="1"
                name="quantity"
                value={form.quantity}
                onChange={updateForm}
                placeholder="20"
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#120f13] px-3.5 py-3 text-sm text-white outline-none transition focus:border-red-500/60 focus:ring-2 focus:ring-red-500/10 placeholder:text-gray-600"
              />
            </label>

          </div>

          <div className="my-4 flex items-center justify-between rounded-xl border border-red-500/15 bg-red-500/5 px-4 py-3">

            <span className="flex items-center gap-2 text-xs text-gray-400">
              <IndianRupee size={17} className="text-red-400" />
              Menu Item Price
            </span>

            <strong className="text-xl text-red-400">
              ₹{form.price || "0.00"}
            </strong>

          </div>

          <label className="text-[13px] font-medium text-gray-300">
            Allergy Information

            <textarea
              name="allergyInfo"
              value={form.allergyInfo}
              onChange={updateForm}
              rows={3}
              placeholder="Eg: Milk, Wheat, Egg"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#120f13] px-3.5 py-3 text-sm text-white outline-none transition focus:border-red-500/60 focus:ring-2 focus:ring-red-500/10 placeholder:text-gray-600"
            />

            <span className="mt-2 block text-[11px] text-amber-400">
              Allergen information requires verification.
              Empty information does not mean allergen-free.
            </span>

          </label>

        </div>

        {/* STEP 3 - IMAGE */}

        <div
          hidden={menuStep !== 2}
          data-menu-step="2" className="rounded-xl border border-white/5 bg-[#211920] p-4 sm:p-5"
        >

          <h2 className="mb-1 text-lg font-semibold">
            Image & Availability
          </h2>

          <p className="mb-4 text-xs text-gray-400">
            Upload a food image and set availability.
          </p>

          <label className="flex min-h-[170px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-red-500/30 bg-[#100d10] p-4 transition hover:border-red-400">

            {form.image ? (

              <img
                src={form.image}
                alt="Food preview"
                className="h-32 w-full rounded-lg object-cover"
              />

            ) : (

              <>
                <ImagePlus size={30} className="mb-3 text-red-400" />

                <span className="text-sm font-semibold">
                  Upload Food Image
                </span>

                <span className="mt-2 text-xs text-gray-500">
                  JPG, PNG, WEBP · Maximum 1 MB
                </span>
              </>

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
            <p className="mt-2 text-xs text-gray-400">
              Loading image...
            </p>
          )}

          {form.image && (

            <button
              type="button"
              disabled={uploading}
              onClick={() => setForm(previous => ({
                ...previous,
                image:""
              }))}
              style={{background:"transparent",boxShadow:"none",border:"1px solid rgba(255,255,255,0.10)"}}
              className="mt-2 text-xs text-red-400"
            >
              Remove Image
            </button>

          )}

          <label className="mt-4 block text-[13px] font-medium text-gray-300">
            Food Availability

            <select
              name="availability"
              value={form.availability}
              onChange={updateForm}
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#120f13] px-3.5 py-3 text-sm text-white outline-none transition focus:border-red-500/60 focus:ring-2 focus:ring-red-500/10 placeholder:text-gray-600"
            >
              <option>Available</option>
              <option>Paused</option>
            </select>

          </label>

        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400">
            {error}
          </p>
        )}

        {/* FOOTER BUTTONS */}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">

          <span className="text-xs text-gray-500">
            Step {menuStep + 1} of 3
          </span>

          <div className="flex gap-2">

            <button
              type="button"
              disabled={uploading}
              onClick={() => menuStep === 0
                ? setShowForm(false)
                : setMenuStep(step => step - 1)}
              style={{background:"transparent",boxShadow:"none",border:"1px solid rgba(255,255,255,0.10)"}}
              className="rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-gray-300"
            >
              {menuStep === 0 ? "Cancel" : "← Back"}
            </button>

            {menuStep < 2 ? (

              <button
                type="button"
                disabled={uploading}
                onClick={(e) => {

                  const fields = Array.from(e.currentTarget.form.elements)
                    .filter(field =>
                      field.closest("[data-menu-step]")?.dataset.menuStep === String(menuStep)
                    );

                  const invalid = fields.find(field =>
                    field.willValidate && !field.validity.valid
                  );

                  if (invalid) {
                    invalid.reportValidity();
                    return;
                  }

                  setMenuStep(step => step + 1);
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
                <Save size={15} />
                Save Menu Item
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

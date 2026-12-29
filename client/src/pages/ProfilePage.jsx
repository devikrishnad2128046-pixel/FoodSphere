import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

import {
  User,
  Camera,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  LogOut,
  Edit3,
  Save,
  ShieldCheck,
  Heart,
  Leaf,
  AlertTriangle,
  ChevronRight,
  CheckCircle,
  X,
  LoaderCircle,
} from "lucide-react";

import Footer from "../components/Footer";

// PROFILE BACKGROUND IMAGE
import profileBg from "../assets/images/profile-bg.png";

const defaultProfile = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  pincode: "",
  preference: "Both",
  allergies: "",
  image: "",
  latitude: null,
  longitude: null,
};

const DEFAULT_MAP_CENTER = [20.5937, 78.9629];

function AddressMapPicker({ profile, isEditing, onLocationSelect, locationLoading }) {
  const mapElementRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const editingRef = useRef(isEditing);
  const selectRef = useRef(onLocationSelect);
  const selectedLocation = Number.isFinite(Number(profile.latitude)) && Number.isFinite(Number(profile.longitude))
    ? [Number(profile.latitude), Number(profile.longitude)]
    : null;

  useEffect(() => {
    editingRef.current = isEditing;
    selectRef.current = onLocationSelect;
  }, [isEditing, onLocationSelect]);

  useEffect(() => {
    let cancelled = false;
    let retryTimer;
    const initialiseMap = () => {
      if (cancelled || mapRef.current || !mapElementRef.current || !window.L) return;
      const initialCenter = selectedLocation || DEFAULT_MAP_CENTER;
      const map = window.L.map(mapElementRef.current, { zoomControl: false, scrollWheelZoom: false })
        .setView(initialCenter, selectedLocation ? 15 : 5);
      window.L.control.zoom({ position: "bottomright" }).addTo(map);
      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);
      map.on("click", (event) => {
        if (editingRef.current) selectRef.current(event.latlng.lat, event.latlng.lng);
      });
      mapRef.current = map;
      if (selectedLocation) {
        markerRef.current = window.L.circleMarker(selectedLocation, {
          radius: 10, color: "#ffffff", weight: 3, fillColor: "#ef4444", fillOpacity: 1,
        }).addTo(map);
      }
    };
    initialiseMap();
    if (!mapRef.current) retryTimer = window.setInterval(initialiseMap, 100);
    return () => {
      cancelled = true;
      window.clearInterval(retryTimer);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedLocation) return;
    if (markerRef.current) markerRef.current.setLatLng(selectedLocation);
    else {
      markerRef.current = window.L.circleMarker(selectedLocation, {
        radius: 10, color: "#ffffff", weight: 3, fillColor: "#ef4444", fillOpacity: 1,
      }).addTo(map);
    }
    map.setView(selectedLocation, Math.max(map.getZoom(), 15), { animate: true });
  }, [profile.latitude, profile.longitude]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#100D10]">
      <div className="relative">
        <div ref={mapElementRef} className="h-72 w-full" />
        <div className="pointer-events-none absolute left-4 top-4 rounded-lg bg-[#100D10]/90 px-3 py-2 text-xs text-gray-200 shadow-lg backdrop-blur">
          {isEditing ? "Click anywhere on the map to set your address" : "Saved delivery location"}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs text-gray-400">
        <span>{selectedLocation ? `${Number(profile.latitude).toFixed(5)}, ${Number(profile.longitude).toFixed(5)}` : "No location selected"}</span>
        {locationLoading && <span className="flex items-center gap-2 text-red-300"><LoaderCircle size={14} className="animate-spin" /> Finding address…</span>}
      </div>
    </div>
  );
}

function ProfilePage() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem("foodsphereProfile");

      return saved
        ? { ...defaultProfile, ...JSON.parse(saved) }
        : defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [backup, setBackup] = useState(null);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("personal");

  const tabs = [
    {
      id: "personal",
      label: "Personal Details",
      icon: User,
    },
    {
      id: "address",
      label: "Delivery Address",
      icon: MapPin,
    },
    {
      id: "preferences",
      label: "Food Preferences",
      icon: Heart,
    },
    {
      id: "allergy",
      label: "Allergy Profile",
      icon: ShieldCheck,
    },
  ];

  // HANDLE INPUT CHANGE

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // PROFILE IMAGE UPLOAD

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type)
    ) {
      alert("Please select a JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please select an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfile((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // EDIT PROFILE

  const handleEdit = () => {
    setBackup({ ...profile });
    setIsEditing(true);
  };

  // CANCEL EDIT

  const handleCancel = () => {
    if (backup) {
      setProfile(backup);
    }

    setIsEditing(false);
  };

  // SAVE PROFILE

  const handleSave = () => {
    if (!profile.name.trim() || !profile.email.trim()) {
      alert("Please enter your name and email.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      alert("Please enter a valid email.");
      return;
    }

    if (profile.phone && !/^\d{10}$/.test(profile.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    if (profile.pincode && !/^\d{6}$/.test(profile.pincode)) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }

    try {
      localStorage.setItem(
        "foodsphereProfile",
        JSON.stringify(profile)
      );

      setIsEditing(false);
      setMessage("Profile updated successfully!");

      setTimeout(() => {
        setMessage("");
      }, 3000);
    } catch {
      alert("Unable to save profile. Browser storage may be full.");
    }
  };

  // LOGOUT

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    localStorage.removeItem("foodsphereProfile");

    navigate("/login");
  };

  
  // CURRENT LOCATION

  const [locationLoading, setLocationLoading] = useState(false);

  const selectLocation = async (latitude, longitude) => {
    setLocationLoading(true);
    setProfile((prev) => ({ ...prev, latitude, longitude }));

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&addressdetails=1`,
        { headers: { Accept: "application/json" } }
      );
      if (!response.ok) throw new Error("Reverse geocoding failed");
      const result = await response.json();
      const address = result.address || {};
      const city = address.city || address.town || address.village || address.municipality || "";
      setProfile((prev) => ({
        ...prev,
        address: result.display_name || prev.address,
        city: city || prev.city,
        pincode: address.postcode || prev.pincode,
      }));
    } catch {
      // Coordinates remain saved even if the geocoding service is unavailable.
    } finally {
      setLocationLoading(false);
    }
  };

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Location is not supported by your browser.");
      return;
    }

    setLocationLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        selectLocation(latitude, longitude);
      },
      (error) => {
        setLocationLoading(false);
        alert("Unable to get location: " + error.message);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };


  // INPUT STYLING

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#100D10]/70 px-4 py-4 text-white outline-none transition-all focus:border-red-500 focus:ring-2 focus:ring-red-500/10 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#100D10] text-white">

      {/* ==================================
          PREMIUM BACKGROUND IMAGE
      ================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">

        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${profileBg})`,
          }}
        />

        {/* DARK OVERLAY */}

        <div className="absolute inset-0 bg-[#100D10]/35" />

        {/* GRADIENT OVERLAY */}

        <div className="absolute inset-0 bg-gradient-to-b from-[#100D10]/20 via-[#100D10]/30 to-[#100D10]" />

      </div>

      {/* ANIMATED BACKGROUND GLOW */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-red-600/20 blur-[140px]"
        />

        <motion.div
          animate={{
            y: [0, -25, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-red-700/20 blur-[140px]"
        />

      </div>

      {/* MAIN PROFILE SECTION */}

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-32">

        {/* PAGE HEADING */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >

          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-bold tracking-[3px] text-red-400 backdrop-blur-md">

            <User size={15} />

            YOUR FOODSPHERE ACCOUNT

          </p>

          <h1 className="mt-5 text-5xl font-black sm:text-6xl">

            My{" "}

            <span className="text-red-500">
              Profile
            </span>

          </h1>

          <p className="mt-4 text-gray-300">
            Manage your personal details, food preferences and account.
          </p>

        </motion.div>

        {/* SUCCESS MESSAGE */}

        {message && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-center gap-3 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-green-400 backdrop-blur-xl"
          >

            <CheckCircle size={20} />

            {message}

          </motion.div>
        )}

        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">

          {/* ==================================
              PROFILE SIDEBAR - GLASS EFFECT
          ================================== */}

          <motion.aside
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="h-fit rounded-3xl border border-white/15 bg-[#191417]/65 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl"
          >

            {/* PROFILE PHOTO */}

            <div className="border-b border-white/10 pb-7 text-center">

              <div className="relative mx-auto mb-5 h-32 w-32">

                {profile.image ? (
                  <img
                    src={profile.image}
                    alt="Profile"
                    className="h-full w-full rounded-full border-4 border-red-500 object-cover shadow-xl shadow-red-900/30"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full border-4 border-red-500/40 bg-red-500/10 shadow-xl shadow-red-900/20">

                    <User
                      size={55}
                      className="text-red-400"
                    />

                  </div>
                )}

                {isEditing && (
                  <label className="absolute bottom-0 right-0 cursor-pointer rounded-full border-2 border-[#191417] bg-red-600 p-3 transition hover:scale-110 hover:bg-red-500">

                    <Camera size={18} />

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageChange}
                      className="hidden"
                    />

                  </label>
                )}

              </div>

              <h2 className="text-2xl font-bold">
                {profile.name || "FoodSphere User"}
              </h2>

              <p className="mt-2 break-all text-sm text-gray-400">
                {profile.email || "Add your email"}
              </p>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-bold text-red-400">

                <User size={14} />

                FOODSPHERE MEMBER

              </span>

            </div>

            {/* SIDEBAR NAVIGATION */}

            <div className="mt-6 space-y-3">

              {tabs.map((tab) => {
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-4 text-left transition-all duration-300 ${
                      activeTab === tab.id
                        ? "border border-red-500/30 bg-red-500/10 text-red-400"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >

                    <Icon size={20} />

                    <span className="flex-1 text-sm font-medium">
                      {tab.label}
                    </span>

                    <ChevronRight size={16} />

                  </button>
                );
              })}

              {/* MY ORDERS */}

              <Link
                to="/my-orders"
                className="flex items-center gap-3 rounded-xl px-4 py-4 text-gray-400 transition hover:bg-white/5 hover:text-white"
              >

                <ShoppingBag size={20} />

                <span className="flex-1 text-sm font-medium">
                  My Orders
                </span>

                <ChevronRight size={16} />

              </Link>

              {/* LOGOUT */}

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-4 text-red-400 transition hover:bg-red-500/15"
              >

                <LogOut size={20} />

                Logout

              </button>

            </div>

          </motion.aside>

          {/* ==================================
              MAIN PROFILE CONTENT - GLASS EFFECT
          ================================== */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/15 bg-[#191417]/65 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-9"
          >

            {/* CONTENT HEADER */}

            <div className="mb-9 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">

              <div>

                <h2 className="text-2xl font-bold">

                  {tabs.find(
                    (tab) => tab.id === activeTab
                  )?.label}

                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  View and update your information.
                </p>

              </div>

              {isEditing ? (
                <div className="flex flex-wrap gap-3">

                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-gray-300 transition hover:bg-white/5"
                  >

                    <X size={18} />

                    Cancel

                  </button>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleSave}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-red-700 px-5 py-3 font-semibold shadow-lg shadow-red-900/30 transition hover:brightness-110"
                  >

                    <Save size={18} />

                    Save Changes

                  </motion.button>

                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleEdit}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-red-700 px-5 py-3 font-semibold shadow-lg shadow-red-900/30 transition hover:brightness-110"
                >

                  <Edit3 size={18} />

                  Edit Profile

                </motion.button>
              )}

            </div>

            {/* ==================================
                PERSONAL DETAILS
            ================================== */}

            {activeTab === "personal" && (
              <motion.div
                key="personal"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid gap-6 sm:grid-cols-2"
              >

                <div>

                  <label className="mb-3 flex items-center gap-2 text-sm text-gray-300">

                    <User
                      size={17}
                      className="text-red-400"
                    />

                    Full Name

                  </label>

                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="Enter your name"
                    className={inputClass}
                  />

                </div>

                <div>

                  <label className="mb-3 flex items-center gap-2 text-sm text-gray-300">

                    <Mail
                      size={17}
                      className="text-red-400"
                    />

                    Email Address

                  </label>

                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="Enter your email"
                    className={inputClass}
                  />

                </div>

                <div>

                  <label className="mb-3 flex items-center gap-2 text-sm text-gray-300">

                    <Phone
                      size={17}
                      className="text-red-400"
                    />

                    Phone Number

                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="Enter phone number"
                    maxLength={10}
                    className={inputClass}
                  />

                </div>

              </motion.div>
            )}

            {/* ==================================
                DELIVERY ADDRESS
            ================================== */}

            {activeTab === "address" && (
              <motion.div
                key="address"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >

                <div>

                  <label className="mb-3 flex items-center gap-2 text-sm text-gray-300">

                    <MapPin
                      size={18}
                      className="text-red-400"
                    />

                    Professional delivery address

                  </label>

                  <textarea
                    name="address"
                    value={profile.address}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="Choose a point on the map or enter your complete address"
                    rows={4}
                    className={inputClass}
                  />

                </div>

                <div className="grid gap-6 sm:grid-cols-2">

                  <div>

                    <label className="mb-3 block text-sm text-gray-300">
                      City
                    </label>

                    <input
                      name="city"
                      value={profile.city}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Enter city"
                      className={inputClass}
                    />

                  </div>

                  <div>

                    <label className="mb-3 block text-sm text-gray-300">
                      PIN Code
                    </label>

                    <input
                      name="pincode"
                      value={profile.pincode}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Enter PIN code"
                      maxLength={6}
                      className={inputClass}
                    />

                  </div>

                </div>

              
                <div className="space-y-4 rounded-2xl border border-white/10 bg-[#100D10]/70 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-white">Pin your delivery location</h3>
                      <p className="mt-1 text-sm text-gray-400">Use your precise location for faster, more reliable deliveries.</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCurrentLocation}
                      disabled={!isEditing || locationLoading}
                      className="inline-flex items-center gap-2 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-200 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {locationLoading ? <LoaderCircle size={16} className="animate-spin" /> : <MapPin size={16} />}
                      {locationLoading ? "Finding location" : "Use current location"}
                    </button>
                  </div>

                  <AddressMapPicker
                    profile={profile}
                    isEditing={isEditing}
                    onLocationSelect={selectLocation}
                    locationLoading={locationLoading}
                  />

                  {profile.latitude != null && profile.longitude != null && (
                    <a
                      href={`https://www.google.com/maps?q=${profile.latitude},${profile.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex text-sm font-semibold text-red-300 hover:text-red-200 hover:underline"
                    >
                      Open saved pin in Google Maps ↗
                    </a>
                  )}
                </div>

</motion.div>
            )}

            {/* ==================================
                FOOD PREFERENCES
            ================================== */}

            {activeTab === "preferences" && (
              <motion.div
                key="preferences"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
              >

                <div className="mb-6 flex items-center gap-3 text-green-400">

                  <Leaf size={25} />

                  <h3 className="text-xl font-bold">
                    Your Dietary Preference
                  </h3>

                </div>

                <div className="grid gap-4 sm:grid-cols-3">

                  {["Veg", "Non-Veg", "Both"].map((item) => (
                    <motion.button
                      key={item}
                      whileHover={
                        isEditing ? { y: -5 } : {}
                      }
                      disabled={!isEditing}
                      onClick={() =>
                        setProfile((prev) => ({
                          ...prev,
                          preference: item,
                        }))
                      }
                      className={`rounded-2xl border p-6 text-center transition-all disabled:cursor-not-allowed ${
                        profile.preference === item
                          ? "border-red-500 bg-red-500/10 text-red-400"
                          : "border-white/10 bg-[#100D10]/60 text-gray-400"
                      }`}
                    >

                      <div className="mb-3 text-4xl">

                        {item === "Veg"
                          ? "🥗"
                          : item === "Non-Veg"
                          ? "🍗"
                          : "🍽️"}

                      </div>

                      <p className="font-bold">

                        {item === "Veg"
                          ? "Vegetarian"
                          : item === "Non-Veg"
                          ? "Non-Vegetarian"
                          : "Both"}

                      </p>

                    </motion.button>
                  ))}

                </div>

              </motion.div>
            )}

            {/* ==================================
                ALLERGY PROFILE
            ================================== */}

            {activeTab === "allergy" && (
              <motion.div
                key="allergy"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
              >

                <div className="mb-6 flex items-start gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-5 text-yellow-400">

                  <AlertTriangle
                    size={24}
                    className="shrink-0"
                  />

                  <div>

                    <h3 className="font-bold">
                      Your Food Safety Matters
                    </h3>

                    <p className="mt-2 text-sm leading-6">
                      Record your food allergies and always confirm
                      ingredients with the food provider before ordering.
                    </p>

                  </div>

                </div>

                <label className="mb-3 block text-sm text-gray-300">
                  Food Allergies
                </label>

                <textarea
                  name="allergies"
                  value={profile.allergies}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder="Example: Milk, Peanuts, Eggs, Wheat..."
                  rows={5}
                  className={inputClass}
                />

              </motion.div>
            )}

          </motion.div>

        </div>

      </section>

      {/* FOOTER */}

      <div className="relative z-10">

        <Footer />

      </div>

    </main>
  );
}

export default ProfilePage;

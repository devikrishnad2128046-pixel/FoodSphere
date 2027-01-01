import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  LockKeyhole,
  Bell,
  Leaf,
  Settings,
  ChevronRight,
  X,
  Camera,
  Save,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const STORAGE_KEY = "foodsphereAdminSettings";

const defaults = {
  name: "Admin Team",
  email: "",
  image: "",
  notifications: true,
  hotelNotifications: true,
  emailNotifications: false,
  rescueAlerts: true,
  hideExpired: true,
  lowStockAlerts: true,
};

function loadSettings() {
  try {
    return {
      ...defaults,
      ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"),
    };
  } catch {
    return defaults;
  }
}

const inputStyle =
  "w-full rounded-lg border border-white/10 bg-[#100d10] px-3 py-2.5 text-sm text-white outline-none focus:border-red-500/60";

const neutralButton = {
  background: "rgba(255,255,255,0.035)",
  border: "1px solid rgba(255,255,255,0.1)",
  boxShadow: "none",
};

const rows = [
  {
    id: "profile",
    icon: UserRound,
    title: "Admin Profile",
    description: "Manage your personal information and profile photo.",
    action: "Edit Profile",
  },
  {
    id: "password",
    icon: LockKeyhole,
    title: "Change Password",
    description: "Manage your account password and credentials.",
    action: "Change Password",
  },
  {
    id: "notifications",
    icon: Bell,
    title: "Notification Settings",
    description: "Manage platform and hotel notification preferences.",
    action: "Configure",
  },
  {
    id: "rescue",
    icon: Leaf,
    title: "Food Rescue Settings",
    description: "Manage rescue alerts, stock and listing preferences.",
    action: "Configure",
  },
];

function ToggleRow({
  title,
  description,
  enabled,
  onClick,
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] py-4 last:border-0">

      <div>
        <p className="text-sm font-medium text-gray-200">
          {title}
        </p>

        <p className="mt-1 text-xs text-gray-400">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-label={title}
        aria-checked={enabled}
        onClick={onClick}
        style={{
          background: enabled ? "#dc263c" : "#40343c",
          border: "none",
          padding: 0,
          boxShadow: "none",
        }}
        className="relative h-5 w-10 shrink-0 rounded-full transition"
      >
        <motion.span
          animate={{ x: enabled ? 22 : 3 }}
          transition={{ duration: 0.2 }}
          className="absolute left-0 top-[3px] h-3.5 w-3.5 rounded-full bg-white"
        />
      </button>

    </div>
  );
}

export default function AdminSettings() {

  const [settings, setSettings] = useState(loadSettings);
  const [draft, setDraft] = useState(loadSettings);
  const [active, setActive] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const selected = rows.find((row) => row.id === active);

  const openSettings = (id) => {
    setDraft({ ...settings });
    setActive(id);
    setError("");
    setMessage("");
  };

  const closeSettings = () => {
    if (uploading) return;
    setActive(null);
    setError("");
  };

  useEffect(() => {
    if (!active) return;

    const handleKey = (event) => {
      if (event.key === "Escape" && !uploading) {
        setActive(null);
        setError("");
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [active, uploading]);

  const update = (key, value) => {
    setDraft((previous) => ({
      ...previous,
      [key]: value,
    }));

    setError("");
  };

  const toggle = (key) => {
    setDraft((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const saveSettings = (event) => {
    event.preventDefault();

    if (uploading || active === "password") return;

    if (!draft.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (
      draft.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(draft)
      );

      setSettings({ ...draft });
      setMessage("Settings saved successfully on this browser.");
      setActive(null);
      setError("");
    } catch {
      setError("Unable to save settings.");
    }
  };

  const uploadImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 1024 * 1024
    ) {
      setError("Choose a JPG, PNG or WEBP image under 1 MB.");
      return;
    }

    setUploading(true);

    const reader = new FileReader();

    reader.onload = () => {
      update("image", reader.result);
      setUploading(false);
    };

    reader.onerror = () => {
      setError("Unable to upload image.");
      setUploading(false);
    };

    reader.readAsDataURL(file);
  };

  return (
    <main className="mx-auto max-w-[1400px] px-5 py-7 lg:px-8">

      {/* PAGE HEADER */}

      <div className="mb-6 flex items-center gap-3">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-400">
          <Settings size={23} />
        </div>

        <div>
          <p className="text-[10px] font-semibold tracking-[2px] text-red-400">
            WORKSPACE PREFERENCES
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white">
            Settings
          </h1>

          <p className="mt-1 text-xs text-gray-400">
            Manage your account and platform preferences.
          </p>
        </div>

      </div>

      {message && (
        <div role="status" className="mb-4 flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/5 p-3 text-xs text-green-300">
          <CheckCircle2 size={16} />
          {message}
        </div>
      )}

      {/* SETTINGS TABLE */}

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-xl border border-white/10 bg-[#191419]"
      >

        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">

          <div>
            <h2 className="text-sm font-semibold text-white">
              General Settings
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Configure your workspace
            </p>
          </div>

          <span className="text-xs text-gray-500">
            4 Settings
          </span>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[720px] text-left">

            <thead className="border-b border-white/[0.07] bg-[#151015]">

              <tr className="text-[10px] font-semibold uppercase tracking-[1.5px] text-gray-500">

                <th className="px-5 py-3">
                  Setting
                </th>

                <th className="px-5 py-3">
                  Description
                </th>

                <th className="px-5 py-3 text-right">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {rows.map((row, index) => {

                const Icon = row.icon;

                return (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.07 }}
                    className="border-b border-white/[0.06] transition hover:bg-white/[0.025] last:border-0"
                  >

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-500/10 bg-red-500/10 text-red-400">
                          <Icon size={17} />
                        </div>

                        <span className="whitespace-nowrap text-sm font-medium text-gray-200">
                          {row.title}
                        </span>

                      </div>

                    </td>

                    <td className="px-5 py-4 text-xs text-gray-400">
                      {row.description}
                    </td>

                    <td className="px-5 py-4">

                      <div className="flex justify-end">

                        <button
                          type="button"
                          onClick={() => openSettings(row.id)}
                          style={neutralButton}
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium text-gray-300 transition hover:text-red-400"
                        >
                          {row.action}
                          <ChevronRight size={14} />
                        </button>

                      </div>

                    </td>

                  </motion.tr>
                );
              })}

            </tbody>

          </table>

        </div>

        <div className="border-t border-white/[0.07] px-5 py-3 text-[11px] text-gray-500">
          Showing 4 workspace settings
        </div>

      </motion.section>

      {/* SETTINGS POPUP */}

      {createPortal(
        <AnimatePresence>

          {active && selected && (

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
              onClick={closeSettings}
            >

              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="settings-title"
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                onClick={(event) => event.stopPropagation()}
                className="max-h-[90vh] w-full max-w-[480px] overflow-y-auto rounded-2xl border border-white/10 bg-[#191419] text-white shadow-2xl"
              >

                <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#21151d] px-5 py-4">

                  <div>
                    <h2 id="settings-title" className="text-base font-semibold">
                      {selected.title}
                    </h2>

                    <p className="mt-1 text-xs text-gray-400">
                      {selected.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="Close settings"
                    onClick={closeSettings}
                    disabled={uploading}
                    style={neutralButton}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400"
                  >
                    <X size={16} />
                  </button>

                </div>

                <form onSubmit={saveSettings}>

                  <div className="space-y-4 p-5">

                    {/* PROFILE */}

                    {active === "profile" && (
                      <>

                        <div className="flex items-center gap-3">

                          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-red-500/20 bg-red-500/10 font-bold text-red-300">

                            {draft.image ? (
                              <img
                                src={draft.image}
                                alt="Admin profile"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              draft.name.slice(0, 2).toUpperCase()
                            )}

                          </div>

                          <div className="min-w-0 flex-1">

                            <p className="truncate text-sm font-semibold">
                              {draft.name || "Admin"}
                            </p>

                            <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                              <ShieldCheck size={13} />
                              Super Admin
                            </p>

                          </div>

                          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300">

                            <Camera size={14} />

                            {uploading ? "Uploading..." : "Change Photo"}

                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              onChange={uploadImage}
                              disabled={uploading}
                              className="hidden"
                            />

                          </label>

                        </div>

                        <label className="block">

                          <span className="mb-2 block text-xs text-gray-400">
                            Full Name
                          </span>

                          <input
                            value={draft.name}
                            onChange={(e) => update("name", e.target.value)}
                            className={inputStyle}
                            required
                          />

                        </label>

                        <label className="block">

                          <span className="mb-2 block text-xs text-gray-400">
                            Email Address
                          </span>

                          <input
                            type="email"
                            value={draft.email}
                            onChange={(e) => update("email", e.target.value)}
                            placeholder="Enter email address"
                            className={inputStyle}
                          />

                        </label>

                      </>
                    )}

                    {/* PASSWORD */}

                    {active === "password" && (
                      <>

                        {[
                          "Current Password",
                          "New Password",
                          "Confirm Password",
                        ].map((label) => (

                          <label key={label} className="block">

                            <span className="mb-2 block text-xs text-gray-400">
                              {label}
                            </span>

                            <input
                              type="password"
                              placeholder={label}
                              disabled
                              className={`${inputStyle} opacity-50`}
                            />

                          </label>

                        ))}

                        <p className="rounded-lg border border-amber-500/15 bg-amber-500/5 p-3 text-xs leading-5 text-amber-200">
                          Password changes require a secure
                          backend authentication connection.
                        </p>

                      </>
                    )}

                    {/* NOTIFICATIONS */}

                    {active === "notifications" && (
                      <>

                        <ToggleRow
                          title="Admin Notifications"
                          description="Platform activity updates."
                          enabled={draft.notifications}
                          onClick={() => toggle("notifications")}
                        />

                        <ToggleRow
                          title="Hotel Notifications"
                          description="New partner registration alerts."
                          enabled={draft.hotelNotifications}
                          onClick={() => toggle("hotelNotifications")}
                        />

                        <ToggleRow
                          title="Email Notifications"
                          description="Receive updates through email."
                          enabled={draft.emailNotifications}
                          onClick={() => toggle("emailNotifications")}
                        />

                        <p className="text-[11px] text-gray-500">
                          Preferences only. Notification delivery is not connected.
                        </p>

                      </>
                    )}

                    {/* FOOD RESCUE */}

                    {active === "rescue" && (
                      <>

                        <ToggleRow
                          title="Rescue Sale Alerts"
                          description="Alerts before rescue sales end."
                          enabled={draft.rescueAlerts}
                          onClick={() => toggle("rescueAlerts")}
                        />

                        <ToggleRow
                          title="Hide Expired Listings"
                          description="Hide ended marketplace listings."
                          enabled={draft.hideExpired}
                          onClick={() => toggle("hideExpired")}
                        />

                        <ToggleRow
                          title="Low Stock Alerts"
                          description="Alerts for low available portions."
                          enabled={draft.lowStockAlerts}
                          onClick={() => toggle("lowStockAlerts")}
                        />

                        <p className="text-[11px] text-gray-500">
                          Saved preferences. Marketplace integration pending.
                        </p>

                      </>
                    )}

                    {error && (
                      <p role="alert" className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-300">
                        {error}
                      </p>
                    )}

                  </div>

                  <div className="flex justify-end gap-2 border-t border-white/10 px-5 py-4">

                    <button
                      type="button"
                      onClick={closeSettings}
                      disabled={uploading}
                      style={neutralButton}
                      className="rounded-lg px-4 py-2.5 text-xs font-medium text-gray-300"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={active === "password" || uploading}
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#e72e3c] to-[#b7192a] px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Save size={14} />

                      {active === "password"
                        ? "Update Password"
                        : "Save Changes"}

                    </button>

                  </div>

                </form>

              </motion.div>

            </motion.div>

          )}

        </AnimatePresence>,
        document.body
      )}

    </main>
  );
}

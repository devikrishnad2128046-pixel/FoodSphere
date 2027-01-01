import { useState } from "react";
import { Link } from "react-router-dom";
import { Ban, UserCheck, Users } from "lucide-react";
import {
  AdminPageHeader, AdminPanel, AdminSearch, AdminSelect,
  MiniStat, StatusPill
} from "../../../components/AdminComponents/AdminPrimitives";
import { adminCustomers, adminStatusTone } from "../../../data/adminMockData";

export default function AdminCustomers() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");

  const filtered = adminCustomers.filter(
    (customer) =>
      `${customer.name} ${customer.email}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (status === "All statuses" || customer.status === status)
  );

  return (
    <AdminScreen>
      <AdminPageHeader
        eyebrow="CUSTOMER MANAGEMENT"
        title="Customers"
        description="Manage customer accounts, activity, and platform access."
        compact
        actions={
          <button
            type="button"
            className="rounded-lg border border-white/10 px-2.5 py-1.5 text-[10px] font-semibold text-gray-300"
          >
            Export
          </button>
        }
      />

      {/* Stats – compact horizontal strip */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        <MiniStat
          label="Registered"
          value="2,840"
          detail="+8.4%"
          icon={Users}
          tone="violet"
          compact
        />
        <MiniStat
          label="Active today"
          value="684"
          detail="24.1%"
          icon={UserCheck}
          tone="green"
          compact
        />
        <MiniStat
          label="Blocked"
          value="18"
          detail="0.6%"
          icon={Ban}
          tone="red"
          compact
        />
      </div>

      {/* Table panel */}
      <AdminPanel className="mt-3 overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-3 py-2">
          <AdminSearch
            value={query}
            onChange={setQuery}
            placeholder="Search name or email"
          />
          <AdminSelect
            value={status}
            onChange={setStatus}
            options={["All statuses", "Active", "Blocked"]}
          />
        </div>

        <AdminTable
          headers={["Customer", "Orders", "Spent", "Joined", "Status", "Action"]}
        >
          {filtered.map((customer) => (
            <tr
              key={customer.email}
              className="border-t border-white/5 hover:bg-white/[0.02]"
            >
              <td className="px-3 py-2">
                <p className="text-sm font-bold leading-tight">
                  {customer.name}
                </p>
                <p className="text-[11px] text-gray-500">{customer.email}</p>
              </td>
              <td className="px-3 py-2 text-sm text-gray-300">
                {customer.orders}
              </td>
              <td className="px-3 py-2 text-sm font-semibold">
                {customer.spent}
              </td>
              <td className="px-3 py-2 text-xs text-gray-400">
                {customer.joined}
              </td>
              <td className="px-3 py-2">
                <StatusPill tone={adminStatusTone(customer.status)}>
                  {customer.status}
                </StatusPill>
              </td>
              <td className="px-3 py-2">
                <Link
                  to={`/admin/customers/${encodeURIComponent(customer.email)}`}
                  className="rounded-lg bg-gradient-to-r from-red-700 to-red-500 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:scale-105"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminPanel>

    </AdminScreen>
  );
}

/* ---------- helpers ---------- */
function AdminTable({ headers, children }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-white/[0.02] text-[10px] uppercase tracking-wider text-gray-600">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-3 py-2 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function AdminScreen({ children }) {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-3 sm:px-6 lg:px-8">
      {children}
    </div>
  );
}

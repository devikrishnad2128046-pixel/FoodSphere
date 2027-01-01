import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CircleUserRound,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  UserRoundCheck,
  Wallet,
} from "lucide-react";
import {
  AdminPanel,
  AdminPageHeader,
  MiniStat,
  StatusPill,
} from "../../../components/AdminComponents/AdminPrimitives";
import {
  adminCustomers,
  adminOrders,
  adminStatusTone,
} from "../../../data/adminMockData";

export default function AdminCustomerDetails() {
  const { customerId } = useParams();
  const customer = adminCustomers.find(
    (entry) => entry.email === decodeURIComponent(customerId || ""),
  );

  if (!customer) {
    return (
      <main className="mx-auto max-w-[1120px] px-4 py-6 sm:px-6">
        <AdminPageHeader
          eyebrow="CUSTOMER MANAGEMENT"
          title="Customer not found"
          description="This customer record is unavailable in the current demo data."
          compact
          actions={
            <Link
              to="/admin/customers"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 hover:border-red-500/40 hover:text-white"
            >
              <ArrowLeft size={14} /> Back to customers
            </Link>
          }
        />
      </main>
    );
  }

  const orders = adminOrders.filter((order) => order.customer === customer.name);
  const initials = customer.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <main className="mx-auto max-w-[1120px] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mb-4">
        <Link
          to="/admin/customers"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-gray-300 transition hover:border-red-500/40 hover:text-white"
        >
          <ArrowLeft size={14} /> Back to customers
        </Link>
      </div>

      <AdminPageHeader
        eyebrow="CUSTOMER PROFILE"
        title={customer.name}
        description="Account information, engagement summary, and recent order activity."
        compact
        actions={
          <StatusPill tone={adminStatusTone(customer.status)}>
            {customer.status}
          </StatusPill>
        }
      />

      <section className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-red-500/15 bg-gradient-to-r from-[#2b141b] to-[#171216] p-3.5">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-400/20 bg-gradient-to-br from-red-500 to-[#70182d] text-sm font-black text-white">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-white">{customer.name}</p>
          <p className="truncate text-xs text-gray-400">{customer.email}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
          <CalendarDays size={14} className="text-red-300" />
          Joined {customer.joined || "Not available"}
        </span>
      </section>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <MiniStat
          label="Total orders"
          value={customer.orders}
          detail="All time"
          icon={ShoppingBag}
          compact
        />
        <MiniStat
          label="Lifetime spend"
          value={customer.spent}
          detail="Customer total"
          icon={Wallet}
          tone="green"
          compact
        />
        <MiniStat
          label="Account status"
          value={customer.status}
          detail="Current"
          icon={UserRoundCheck}
          tone={customer.status === "Blocked" ? "red" : "violet"}
          compact
        />
      </div>

      <div className="mt-3 grid items-start gap-3 lg:grid-cols-[0.9fr_1.1fr]">
        <AdminPanel className="p-3.5">
          <div className="mb-3 flex items-center gap-2">
            <CircleUserRound size={16} className="text-red-300" />
            <h2 className="text-sm font-bold">Contact details</h2>
          </div>
          <div className="space-y-2">
            <DetailRow icon={Mail} label="Email address" value={customer.email} />
            <DetailRow icon={Phone} label="Phone number" value={customer.phone} />
            <DetailRow icon={MapPin} label="Delivery address" value={customer.address} />
            <DetailRow icon={CalendarDays} label="Member since" value={customer.joined} />
          </div>
        </AdminPanel>

        <AdminPanel className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-3">
            <div>
              <h2 className="text-sm font-bold">Recent orders</h2>
              <p className="mt-0.5 text-[11px] text-gray-500">Orders associated with this customer</p>
            </div>
            <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] font-semibold text-gray-400">
              {orders.length} records
            </span>
          </div>

          {orders.length ? (
            <div className="divide-y divide-white/5">
              {orders.map((order) => (
                <article key={order.id} className="flex flex-wrap items-center gap-3 px-3.5 py-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-300">
                    <ShoppingBag size={15} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <p className="text-xs font-bold text-white">{order.id}</p>
                      <StatusPill tone={adminStatusTone(order.status)}>{order.status}</StatusPill>
                    </div>
                    <p className="mt-1 truncate text-[11px] text-gray-400">
                      {order.hotel} · {order.items} items · {order.method}
                    </p>
                    <p className="mt-0.5 text-[10px] text-gray-600">{order.time}</p>
                  </div>
                  <p className="text-xs font-bold text-red-300">{order.amount}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="px-4 py-10 text-center">
              <ShoppingBag size={24} className="mx-auto text-gray-600" />
              <p className="mt-2 text-xs text-gray-400">No recent orders for this customer.</p>
            </div>
          )}
        </AdminPanel>
      </div>
    </main>
  );
}

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5 rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
      <span className="mt-0.5 rounded-md bg-red-500/10 p-1.5 text-red-300">
        <Icon size={14} />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] text-gray-500">{label}</p>
        <p className="mt-0.5 break-words text-xs font-medium text-gray-200">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );
}

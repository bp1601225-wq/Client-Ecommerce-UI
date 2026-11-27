
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import API from "../../components/configuration/API";
import { authClient } from "../../lib/auth-client";
import {
ShoppingBag,
ArrowRight,
ShieldCheck,
Package,
CheckCircle2,
Clock,
Truck,
XCircle,
RefreshCw,
} from "lucide-react";

const orderStatuses = [
{
name: "PENDING",
icon: Clock,
color: "text-orange-600",
bg: "bg-orange-50",
},
// {
// name: "CONFIRMED",
// icon: CheckCircle2,
// color: "text-blue-600",
// bg: "bg-blue-50",
// },
// {
// name: "PROCESSING",
// icon: Package,
// color: "text-purple-600",
// bg: "bg-purple-50",
// },
// {
// name: "SHIPPED",
// icon: Truck,
// color: "text-indigo-600",
// bg: "bg-indigo-50",
// },
{
name: "DELIVERED",
icon: CheckCircle2,
color: "text-green-600",
bg: "bg-green-50",
},
{
name: "CANCELLED",
icon: XCircle,
color: "text-red-600",
bg: "bg-red-50",
},
];

const formatCurrency = (amount: any) =>
new Intl.NumberFormat("en-GH", {
style: "currency",
currency: "GHS",
maximumFractionDigits: 2,
}).format(Number(amount));

const formatDate = (date: any) =>
new Date(date).toLocaleDateString("en-GH", {
day: "numeric",
month: "short",
year: "numeric",
});



const getOrderCount = (count: any) =>
typeof count === "number" ? count : count?._all ?? 0;

export default function WholesaleDashboard() {



const { data: session, isPending } = authClient.useSession();

const user = session?.user

  const navigate = useNavigate()



useEffect(() => {
  if (!isPending && !user) {
    navigate("/whole-sale", { replace: true });
  }
}, [isPending, user, navigate]);


const [dashboard, setDashboard] = useState<any>(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

const fetchDashboard = async () => {



  

try {





setLoading(true);
setError("");

const { data } = await API.get("/machlux e-wholesale-dashboard".replace(" ", ""));

if (!data.success) {
throw new Error(data.message || "Unable to load dashboard");
}

setDashboard(data.data);
} catch (error: any) {
setError(
error.response?.data?.message ||
error.message ||
"Unable to load your dashboard."
);
} finally {
setLoading(false);
}
};

useEffect(() => {
if (!isPending && user) {
  fetchDashboard();
}
}, [isPending, user]);

const totalOrders =
dashboard?.orderStates?.reduce(
(total: number, order: any) =>
total + getOrderCount(order._count),
0
) ?? 0;

const getStatusCount = (status: string) => {
const order = dashboard?.orderStates?.find(
(item: any) => item.orderStatus === status
);

return order ? getOrderCount(order._count) : 0;
};


const stats = [
{
title: "Total Orders",
value: totalOrders,
icon: ShoppingBag,
color: "text-[#fd7e02]",
bg: "bg-orange-50",
},


...orderStatuses.map((status) => ({
title: status.name,
value: getStatusCount(status.name),
icon: status.icon,
color: status.color,
bg: status.bg,
})),



];

const getStatusStyle = (status: string) => {
const styles: any = {
PENDING: "bg-orange-50 text-orange-700",
CONFIRMED: "bg-blue-50 text-blue-700",
PROCESSING: "bg-purple-50 text-purple-700",
SHIPPED: "bg-indigo-50 text-indigo-700",
DELIVERED: "bg-green-50 text-green-700",
CANCELLED: "bg-red-50 text-red-700",
};

return styles[status] || "bg-gray-100 text-gray-600";
};









if (isPending || !user) {
  return <div>Checking authentication...</div>;
}



return (
<div className="min-h-screen text-[#1E293B]">
<main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

<motion.section
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5 }}
className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
>
<div>
<p className="mb-2 text-sm font-semibold text-[#fd7e02]">
WHOLESALE ACCOUNT
</p>

{/* <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
Welcome back, {user?.fullName?.split(" ")[0] || "Partner"}!
</h1> */}

<p className="mt-2 text-sm text-gray-500">
Manage your wholesale purchases and business orders.
</p>
</div>

<Link
to="/whole-sale-products"
className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#fd7e02] px-5 py-3 text-sm font-bold text-black transition hover:bg-black hover:text-white"
>
<ShoppingBag size={18} />
Shop Wholesale
<ArrowRight size={17} />
</Link>
</motion.section>

<motion.div
initial={{ opacity: 0, y: 15 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: 0.1 }}
className="mb-8 flex flex-col gap-4 rounded-2xl border border-green-200 bg-green-50 p-5 sm:flex-row sm:items-center sm:justify-between"
>
<div className="flex items-center gap-3">
<div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-green-700">
<ShieldCheck size={23} />
</div>

<div>
<p className="font-bold text-green-800">
Wholesale Account Approved
</p>
<p className="mt-1 text-xs text-green-700">
Your business account is active and ready for wholesale purchases.
</p>
</div>
</div>

<span className="w-fit rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">
Verified Account
</span>
</motion.div>

<section className="mb-10">
<div className="mb-5 flex items-center justify-between">
<h2 className="text-lg font-black">Order Overview</h2>

<button
onClick={fetchDashboard}
disabled={loading}
className="flex items-center gap-2 text-xs font-semibold text-gray-500 transition hover:text-[#fd7e02] disabled:opacity-50"
>
<RefreshCw
size={14}
className={loading ? "animate-spin" : ""}
/>
Refresh
</button>
</div>

{loading ? (
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
{Array.from({ length: 7 }).map((_, index) => (
<div
key={index}
className="h-36 animate-pulse rounded-2xl border border-gray-100 bg-white"
/>
))}
</div>
) : error ? (
<div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center">
<p className="text-sm font-semibold text-red-700">{error}</p>
<button
onClick={fetchDashboard}
className="mt-3 text-sm font-bold text-red-700 underline"
>
Try again
</button>
</div>
) : (
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

{stats.map((stat, index) => {
const Icon = stat.icon;

return (
<motion.div
  key={stat.title}
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.07, duration: 0.4 }}
  whileHover={{ y: -5 }}
  className="rounded-2xl border border-gray-100  p-5 shadow-lg transition-shadow hover:shadow-md"
>
  <div className="mb-4 flex items-center justify-between">
    <div
      className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
    >
      <Icon size={21} />
    </div>

    <span className="text-xs font-semibold text-gray-400">
      Orders
    </span>
  </div>

  <h3 className="text-5xl font-black">{stat.value}</h3>

  <p className="mt-1 text-sm font-semibold text-gray-700">
    {stat.title}
  </p>
</motion.div>
);
})}
</div>
)}
</section>

<motion.section
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: 0.2 }}
className="mb-10"
>
<div className="relative overflow-hidden rounded-2xl bg-[#111111] p-6 text-white sm:p-8">
<div className="relative z-10 max-w-2xl">
<span className="mb-3 inline-flex rounded-full bg-[#fd7e02]/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#fd7e02]">
Wholesale Advantage
</span>

<h2 className="text-2xl font-black sm:text-3xl">
Better prices.
<span className="text-[#fd7e02]"> Bigger opportunities.</span>
</h2>

<p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
Access exclusive wholesale prices, purchase in bulk and manage
your business orders from one convenient platform.
</p>

<Link
to="/whole-sale-products"
className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#fd7e02] px-5 py-3 text-sm font-bold text-black transition hover:bg-white"
>
Explore Wholesale Products
<ArrowRight size={17} />
</Link>
</div>

<motion.div
animate={{ rotate: 360 }}
transition={{
duration: 35,
repeat: Infinity,
ease: "linear",
}}
className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5"
/>

<div className="pointer-events-none absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-[#fd7e02]/10 blur-3xl" />
</div>
</motion.section>

<section className="mb-10">
<div className="mb-5 flex items-center justify-between">
<div>
<h2 className="text-lg font-black">Recent Orders</h2>
<p className="mt-1 text-xs text-gray-400">
Your five latest wholesale purchases.
</p>
</div>

<Link
to="/whole-sale-orders"
className="flex items-center gap-1 text-sm font-bold text-[#fd7e02] transition hover:text-black"
>
View All
<ArrowRight size={16} />
</Link>
</div>

<div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
{loading ? (
<div className="space-y-4 p-6">
{[1, 2, 3].map((item) => (
<div
  key={item}
  className="h-12 animate-pulse rounded-lg bg-gray-100"
/>
))}
</div>
) : dashboard?.recentOrders?.length ? (
<div className="overflow-x-auto">
<table className="w-full min-w-[650px] text-left">
<thead className="bg-gray-50">
  <tr>
    {["Order ID", "Date", "Customer", "Total", "Status"].map(
      (heading) => (
        <th
          key={heading}
          className="px-6 py-4 text-xs font-bold uppercase text-gray-400"
        >
          {heading}
        </th>
      )
    )}
  </tr>
</thead>

<tbody className="divide-y divide-gray-100">
  {dashboard.recentOrders.map(
    (order: any, index: number) => (
      <motion.tr
        key={order.id}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.08 }}
        className="transition hover:bg-orange-50/40"
      >
        <td className="px-6 py-4 text-sm font-bold">
          {order.orderNumber}
        </td>

        <td className="px-6 py-4 text-sm text-gray-500">
          {formatDate(order.createdAt)}
        </td>

        <td className="px-6 py-4 text-sm text-gray-600">
          {order.customerName}
        </td>

        <td className="px-6 py-4 text-sm font-bold">
          {formatCurrency(order.totalAmount)}
        </td>

        <td className="px-6 py-4">
          <span
            className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(
              order.orderStatus
            )}`}
          >
            {order.orderStatus}
          </span>
        </td>
      </motion.tr>
    )
  )}
</tbody>
</table>
</div>
) : (
<div className="px-6 py-12 text-center">
<Package size={35} className="mx-auto text-gray-300" />

<h3 className="mt-3 font-bold text-gray-700">
No orders yet
</h3>

<p className="mt-1 text-sm text-gray-400">
Your wholesale orders will appear here.
</p>

<Link
to="/whole-sale-products"
className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#fd7e02] px-4 py-2.5 text-sm font-bold text-black"
>
Start Shopping
<ArrowRight size={16} />
</Link>
</div>
)}
</div>
</section>

<section className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
{[
{
title: "Reliable Delivery",
description: "Track your wholesale orders.",
icon: Truck,
},
{
title: "Secure Transactions",
description: "Shop with confidence.",
icon: ShieldCheck,
},
{
title: "Business Support",
description: "We're here to help your business.",
icon: CheckCircle2,
},
].map((item, index) => {
const Icon = item.icon;

return (
<motion.div
key={item.title}
initial={{ opacity: 0, y: 15 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: 0.3 + index * 0.1 }}
whileHover={{ y: -3 }}
className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5"
>
<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#fd7e02]">
<Icon size={22} />
</div>

<div>
<h3 className="text-sm font-bold">{item.title}</h3>
<p className="mt-1 text-xs text-gray-400">
  {item.description}
</p>
</div>
</motion.div>
);
})}
</section>

<footer className="border-t border-gray-200 py-6">
<div className="flex flex-col justify-between gap-3 text-xs text-gray-400 sm:flex-row">
<p>© 2026 MachLuxe Shoes and Bags. All rights reserved.</p>

<div className="flex gap-4">
<Link
to="/whole-sale-support"
className="transition hover:text-[#fd7e02]"
>
Help & Support
</Link>

<Link
to="/delivery-returns"
className="transition hover:text-[#fd7e02]"
>
Delivery & Returns
</Link>
</div>
</div>
</footer>
</main>
</div>
);
}


import { useEffect, useState } from "react";
import {
  TrendingUp,
  ShoppingBag,
  Package,
  Wallet,
  Users,
  AlertTriangle,
  RefreshCw,
  Clock,
  TrendingUpDownIcon,
} from "lucide-react";

import type { DashboardData } from "../../GlobalTypes";
import API from "../../components/configuration/API";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";



const API_URL = import.meta.env.VITE_API_URL


const formatMoney = (value: number | string | null | undefined) =>
  `GH₵ ${Number(value ?? 0).toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GH", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const statusStyle = (status: string) => {
  switch (status) {
    case "PAID":
    case "DELIVERED":
    case "APPROVED":
      return "bg-green-50 text-green-700 border border-green-100";

    case "PENDING":
      return "bg-amber-50 text-amber-700 border border-amber-100";

    case "CANCELLED":
    case "FAILED":
    case "REJECTED":
      return "bg-red-50 text-red-700 border border-red-100";

    default:
      return "bg-blue-50 text-blue-700 border border-blue-100";
  }
};

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");



  const FetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/machluxe-dashboard");

      if (response.data.success) {
        setDashboard(response.data.data);
      } else {
        throw new Error(
          response.data.message || "Unable to load dashboard."
        );
      }
    } catch (error: any) {
      console.error("DASHBOARD ERROR:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong while loading your dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center gap-2 bg-[#F8F8F8]">
        <img src={logo} alt="MachLuxe" className="w-24 h-12 object-contain" />

        <div className="w-6 h-6 border-[3px] border-amber-500 border-t-transparent rounded-full animate-spin" />

        <p className="text-xs font-semibold text-neutral-800">
          Preparing your dashboard...
        </p>

        <p className="text-[11px] text-neutral-500">
          Loading your latest business information.
        </p>
      </div>
    );
  }

  if (error || !dashboard) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-3">
        <div className="bg-white border border-neutral-200 rounded-lg p-5 max-w-sm w-full text-center">
          <AlertTriangle size={30} className="text-amber-600 mx-auto" />

          <h2 className="text-sm font-bold mt-2">
            Dashboard unavailable
          </h2>

          <p className="text-xs text-neutral-500 mt-2">{error}</p>

          <button
            onClick={FetchDashboard}
            className="mt-4 bg-black text-white px-4 py-2 rounded-md text-xs flex items-center gap-2 mx-auto hover:bg-neutral-800"
          >
            <RefreshCw size={13} />
            Try again
          </button>
        </div>
      </div>
    );
  }

  const overviewCards = [
    {
      title: "Total Revenue",
      value: formatMoney(dashboard.Overview.TotalRevenue),
      description: "Payments received",
      icon: Wallet,
      color: "text-green-700 bg-green-50",
    },
    {
      title: "Total Sales",
      value: formatMoney(dashboard.Overview.TotalSales),
      description: "Non-cancelled orders",
      icon: TrendingUp,
      color: "text-blue-700 bg-blue-50",
    },
    {
      title: "Total Orders",
      value: dashboard.Overview.TotalOrders,
      description: "All store orders",
      icon: ShoppingBag,
      color: "text-amber-700 bg-amber-50",
    },
    {
      title: "Total Products",
      value: dashboard.Overview.TotalProducts,
      description: "Product catalogue",
      icon: Package,
      color: "text-purple-700 bg-purple-50",
    },
  ];

  const attentionCards = [
    {
      title: "Wholesale applications",
      subtitle: "Awaiting approval",
      value: dashboard.NeedsAttention.PendingWholesaleApplications,
      icon: Users,
      color: "text-blue-700 bg-blue-50",
    },
    {
      title: "Orders to fulfill",
      subtitle: "Ready for processing",
      value: dashboard.NeedsAttention.OrdersToFulfill,
      icon: ShoppingBag,
      color: "text-amber-700 bg-amber-50",
    },
    {
      title: "Low-stock products",
      subtitle: "At or below 5 units",
      value: dashboard.NeedsAttention.LowStockCount,
      icon: AlertTriangle,
      color: "text-red-700 bg-red-50",
    },
  ];

  const retailOrders =
    dashboard.OrderTypes.find((item) => item.type === "RETAIL")?._count._all ?? 0;

  const wholesaleOrders =
    dashboard.OrderTypes.find((item) => item.type === "WHOLESALE")?._count._all ?? 0;

  const maxOrders = Math.max(retailOrders, wholesaleOrders, 1);

  
return (
  <div className="min-h-screen p-3 sm:p-5 lg:p-6 space-y-6">

    {/* HEADER */}
 
<div className="relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-xl bg-gradient-to-r from-neutral-950 via-neutral-900 to-amber-900 px-5 py-4">
  <div>
    <div className="flex items-center gap-3">
      <img
        src={logo}
        alt="MachLuxe"
        className="h-8 w-16 object-contain"
      />

      <div className="h-6 w-px bg-white/20" />

      <h1 className="text-base font-semibold tracking-tight text-white">
        Admin Overview
      </h1>
    </div>

    <p className="mt-1.5 text-xs text-white/60">
      Welcome back. Here's your store summary.
    </p>
  </div>


<Button
  onClick={FetchDashboard}
  variant="contained"
  sx={{
    color:"white",
    textTransform:"none",
    gap:"2px",
    backgroundColor:"transparent",
    border:"1px solid white"

  }}

>
  <RefreshCw size={12} />
  Refresh
</Button>
</div>


    {/* OVERVIEW */}
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
      {overviewCards.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="bg-white border-l-2 border-blue-500 rounded-xl p-4 sm:p-5"
          >
            <div className="flex justify-between items-center gap-2">
              <p className="text-xs font-medium text-slate-500">
                {item.title}
              </p>

              <div className={`p-2 rounded-lg ${item.color}`}>
                <Icon size={17} />
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 mt-4 break-words">
              {item.value}
            </h2>

            <p className="text-[11px] text-slate-400 mt-1.5">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>

    {/* NEEDS ATTENTION */}
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Needs attention
        </h2>

        <span className="text-[11px] text-slate-400">
          Action required
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {attentionCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white border-l-2 border-amber-500 rounded-xl p-4"
            >
              <div className="flex justify-between items-center gap-2">
                <div>
                  <h3 className="text-xs font-semibold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="text-[11px] text-slate-400 mt-1">
                    {item.subtitle}
                  </p>
                </div>

                <div className={`p-2 rounded-lg ${item.color}`}>
                  <Icon size={17} />
                </div>
              </div>

              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mt-4">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>
    </div>

    {/* ORDER BREAKDOWN & RECENT PRODUCTS */}
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">

      {/* ORDER BREAKDOWN */}
      <div className="bg-white rounded-xl p-5">
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-slate-900">
            Order breakdown
          </h2>

          <p className="text-xs text-slate-400 mt-1">
            Retail and wholesale orders
          </p>
        </div>

        <div className="space-y-6">
          {[
            { label: "Retail", value: retailOrders, color: "bg-orange-500" },
            { label: "Wholesale", value: wholesaleOrders, color: "bg-blue-600" },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-xs mb-2">
                <span className="font-medium text-slate-600">
                  {item.label}
                </span>

                <span className="font-semibold text-slate-900">
                  {item.value} orders
                </span>
              </div>

              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${item.color} rounded-full transition-all`}
                  style={{
                    width: `${maxOrders > 0 ? (item.value / maxOrders) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RECENT PRODUCTS */}
      <div className="bg-white rounded-xl p-5">
        <div className="mb-5">
          <h2 className="text-sm font-semibold text-slate-900">
            Recently added products
          </h2>

          <p className="text-xs text-slate-400 mt-1">
            Latest products in your catalogue
          </p>
        </div>

        <div className="space-y-4">
          {dashboard.RecentProducts.map((product) => (
            <div
              key={product.sku}
              className="flex items-center gap-3"
            >
              <div className="w-11 h-11 bg-slate-50 rounded-lg overflow-hidden shrink-0">
                {product.images[0]?.imageUrl ? (
                  <img
                    src={`${API_URL}${product.images[0].imageUrl}`}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Package className="m-3 text-slate-400" size={17} />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-xs truncate text-slate-800">
                  {product.name}
                </p>

                <p className="text-[10px] text-slate-400 mt-1">
                  {product.sku} · {product.category}
                </p>
              </div>

              <div className="text-right shrink-0">
                <p className="text-xs font-semibold text-slate-900">
                  {formatMoney(product.retailPrice)}
                </p>

                <p className="text-[10px] text-slate-400 mt-1">
                  Stock: {product.inventory?.quantity ?? 0}
                </p>
              </div>
            </div>
          ))}

          {dashboard.RecentProducts.length === 0 && (
            <p className="text-xs text-slate-400 py-4">
              No products available yet.
            </p>
          )}
        </div>
      </div>
    </div>

    {/* RECENT ORDERS */}
    <div className="bg-white rounded-xl overflow-hidden">
      <div className="flex justify-between items-center p-5">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
            Recent orders
            <TrendingUpDownIcon color="#059669" size={16} />
          </h2>

          <p className="text-xs text-slate-400 mt-1">
            Latest activity across your store
          </p>
        </div>

        <Clock size={17} className="text-slate-400" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="bg-slate-50/80 text-slate-500 text-[11px]">
              {[
                "Order",
                "Customer",
                "Order type",
                "Amount",
                "Payment",
                "Status",
              ].map((heading) => (
                <th key={heading} className="px-5 py-3 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {dashboard.RecentOrders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50/60 transition-colors"
              >
                <td className="px-5 py-4">
                  <p className="font-semibold text-xs text-slate-800">
                    {order.orderNumber}
                  </p>

                  <p className="text-[10px] text-slate-400 mt-1">
                    {formatDate(order.createdAt)}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="font-medium text-xs text-slate-800">
                    {order.customerName}
                  </p>

                  <p className="text-[10px] text-slate-400 mt-1">
                    {order.customerPhone}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <span className="bg-slate-100 text-slate-600 text-[10px] px-2.5 py-1 rounded-md font-semibold">
                    {order.type}
                  </span>
                </td>

                <td className="px-5 py-4 text-xs font-semibold text-slate-900">
                  {formatMoney(order.totalAmount)}
                </td>

                <td className="px-5 py-4">
                  <span className={`text-[10px] px-2.5 py-1 rounded-md font-semibold whitespace-nowrap ${statusStyle(order.paymentStatus)}`}>
                    {order.paymentStatus}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <span className={`text-[10px] px-2.5 py-1 rounded-md font-semibold whitespace-nowrap ${statusStyle(order.orderStatus)}`}>
                    {order.orderStatus}
                  </span>
                </td>
              </tr>
            ))}

            {dashboard.RecentOrders.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="text-center p-8 text-xs text-slate-400"
                >
                  No orders have been placed yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>

    {/* LOW STOCK */}
    <div className="bg-white rounded-xl p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2 rounded-lg bg-amber-50">
          <AlertTriangle size={17} className="text-amber-600" />
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Low-stock products
          </h2>

          <p className="text-xs text-slate-400 mt-0.5">
            Products that need restocking
          </p>
        </div>

        <span className="ml-auto bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-md font-semibold">
          {dashboard.LowStockProducts.length}
        </span>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {dashboard.LowStockProducts.map((product) => (
          <div
            key={product.sku}
            className="flex items-center gap-3 p-3 rounded-lg bg-slate-50/70"
          >
            <div className="w-10 h-10 bg-white rounded-lg overflow-hidden shrink-0">
              {product.images[0]?.imageUrl ? (
                <img
                  src={`${API_URL}${product.images[0].imageUrl}`}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Package className="m-2.5 text-slate-400" size={17} />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-xs truncate text-slate-800">
                {product.name}
              </p>

              <p className="text-[10px] text-slate-400 mt-1">
                {product.sku}
              </p>
            </div>

            <div className="text-right shrink-0">
              <p className="text-xs font-semibold text-amber-700">
                {product.inventory?.quantity ?? 0} left
              </p>

              <p className="text-[10px] text-slate-400 mt-1">
                {product.category}
              </p>
            </div>
          </div>
        ))}
      </div>

      {dashboard.LowStockProducts.length === 0 && (
        <p className="text-xs text-emerald-700 bg-emerald-50 p-3 rounded-lg">
          All products are above the low-stock threshold.
        </p>
      )}
    </div>

  </div>
);

}

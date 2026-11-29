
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
    <div className="min-h-screen  p-3 sm:p-4">

      {/* HEADER */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="MachLuxe"
              className="w-16 h-8 object-contain"
            />

            <div className="h-6 w-px bg-neutral-300" />

            <h1 className="text-sm sm:text-base font-bold text-neutral-900">
              Admin Overview
            </h1>
          </div>

          <p className="text-[11px] text-neutral-500 mt-1.5">
            Welcome back. Here's your store summary.
          </p>
        </div>

        <button
          onClick={FetchDashboard}
          className="flex items-center gap-1.5 border border-neutral-200 bg-white px-3 py-2 rounded-md text-[11px] font-semibold text-neutral-700 hover:bg-neutral-100"
        >
          <RefreshCw size={13} />
          Refresh
        </button>
      </div>

      {/* OVERVIEW */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-2.5 mb-5">
        {overviewCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white border border-neutral-200 rounded-lg p-3 sm:p-3.5"
            >
              <div className="flex justify-between items-center gap-1">
                <p className="text-[10px] sm:text-xs text-neutral-500 font-medium">
                  {item.title}
                </p>

                <div className={`p-1.5 rounded-md ${item.color}`}>
                  <Icon size={15} />
                </div>
              </div>

              <h2 className="text-base sm:text-xl font-extrabold text-neutral-900 mt-2 break-words">
                {item.value}
              </h2>

              <p className="text-[9px] sm:text-[10px] text-neutral-400 mt-1">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* NEEDS ATTENTION */}
      <div className="flex items-center justify-between mb-2.5">
        <h2 className="text-xs sm:text-sm font-bold text-neutral-900">
          Needs attention
        </h2>
        <span className="text-[10px] text-neutral-400">Action required</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
        {attentionCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white border border-neutral-200 rounded-lg p-3"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-[11px] sm:text-xs font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-[10px] text-neutral-400 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <div className={`p-1.5 rounded-md ${item.color}`}>
                  <Icon size={15} />
                </div>
              </div>

              <h2 className="text-xl font-extrabold text-neutral-900 mt-2">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* CHART AND PRODUCTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 mb-5">

        {/* ORDER BREAKDOWN */}
        <div className="bg-white border border-neutral-200 rounded-lg p-3.5">
          <h2 className="text-xs sm:text-sm font-bold text-neutral-900">
            Order breakdown
          </h2>

          <p className="text-[10px] text-neutral-400 mt-0.5">
            Retail and wholesale orders
          </p>

          <div className="mt-5 space-y-5">
            {[
              { label: "Retail", value: retailOrders, color: "bg-amber-500" },
              { label: "Wholesale", value: wholesaleOrders, color: "bg-neutral-800" },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-[11px] mb-1.5">
                  <span className="font-medium text-neutral-700">
                    {item.label}
                  </span>
                  <span className="font-bold text-neutral-900">
                    {item.value} orders
                  </span>
                </div>

                <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all`}
                    style={{
                      width: `${(item.value / maxOrders) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECENT PRODUCTS */}
        <div className="bg-white border border-neutral-200 rounded-lg p-3.5">
          <h2 className="text-xs sm:text-sm font-bold text-neutral-900">
            Recently added products
          </h2>

          <p className="text-[10px] text-neutral-400 mt-0.5 mb-3">
            Latest products in your catalogue
          </p>

          <div className="space-y-3">
            {dashboard.RecentProducts.map((product) => (
              <div
                key={product.sku}
                className="flex items-center gap-2.5"
              >
                <div className="w-10 h-10 bg-neutral-100 rounded-md overflow-hidden shrink-0">
                  {product.images[0]?.imageUrl ? (
                    <img
                               src={`${API_URL}${product.images[0].imageUrl}`}

                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Package className="m-2.5 text-neutral-400" size={17} />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[11px] truncate text-neutral-800">
                    {product.name}
                  </p>
                  <p className="text-[9px] text-neutral-400 mt-0.5">
                    {product.sku} · {product.category}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[11px] font-bold text-neutral-900">
                    {formatMoney(product.retailPrice)}
                  </p>
                  <p className="text-[9px] text-neutral-400 mt-0.5">
                    Stock: {product.inventory?.quantity ?? 0}
                  </p>
                </div>
              </div>
            ))}

            {dashboard.RecentProducts.length === 0 && (
              <p className="text-xs text-neutral-400 py-3">
                No products available yet.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* RECENT ORDERS */}
      <div className="bg-white border border-neutral-200 rounded-lg p-3 mb-5"
      >



        <div className="flex justify-between items-center mb-3">
          <div className="animate-pulse">
            <h2 className="text-xs sm:text-sm font-bold text-green-700 flex items-center gap-2">
              Recent orders

              <TrendingUpDownIcon color="green" />
            </h2>
            <p className="text-[10px] text-neutral-400 mt-0.5">
              Latest activity across your store
            </p>
          </div>

          <Clock size={16} className="text-amber-600" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="bg-neutral-50 text-neutral-500 text-[10px]">
                {[
                  "Order",
                  "Customer",
                  "Order type",
                  "Amount",
                  "Payment",
                  "Status",
                ].map((heading) => (
                  <th key={heading} className="p-2.5 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {dashboard.RecentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-neutral-100 hover:bg-neutral-50"
                >
                  <td className="p-2.5">
                    <p className="font-semibold text-[10px] text-neutral-800">
                      {order.orderNumber}
                    </p>
                    <p className="text-[9px] text-neutral-400 mt-0.5">
                      {formatDate(order.createdAt)}
                    </p>
                  </td>

                  <td className="p-2.5">
                    <p className="font-medium text-[10px]">
                      {order.customerName}
                    </p>
                    <p className="text-[9px] text-neutral-400">
                      {order.customerPhone}
                    </p>
                  </td>

                  <td className="p-2.5">
                    <span className="bg-neutral-100 text-neutral-700 text-[9px] px-2 py-1 rounded font-semibold">
                      {order.type}
                    </span>
                  </td>

                  <td className="p-2.5 text-[10px] font-bold">
                    {formatMoney(order.totalAmount)}
                  </td>

                  <td className="p-2.5">
                    <span className={`text-[9px] px-2 py-1 rounded font-semibold whitespace-nowrap ${statusStyle(order.paymentStatus)}`}>
                      {order.paymentStatus}
                    </span>
                  </td>

                  <td className="p-2.5">
                    <span className={`text-[9px] px-2 py-1 rounded font-semibold whitespace-nowrap ${statusStyle(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </td>
                </tr>
              ))}

              {dashboard.RecentOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center p-6 text-xs text-neutral-400"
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
      <div className="bg-white border border-neutral-200 rounded-lg p-3.5">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle size={15} className="text-amber-600" />

          <h2 className="text-xs sm:text-sm font-bold text-neutral-900">
            Low-stock products
          </h2>

          <span className="bg-amber-100 text-amber-700 text-[9px] px-2 py-0.5 rounded-full font-bold">
            {dashboard.LowStockProducts.length}
          </span>
        </div>

        <div className="space-y-3">
          {dashboard.LowStockProducts.map((product) => (
            <div
              key={product.sku}
              className="flex items-center gap-2.5"
            >
              <div className="w-9 h-9 bg-neutral-100 rounded-md overflow-hidden shrink-0">
                {product.images[0]?.imageUrl ? (
                  <img
                src={`${API_URL}${product.images[0].imageUrl}`}

                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Package className="m-2 text-neutral-400" size={17} />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[11px] truncate text-neutral-800">
                  {product.name}
                </p>
                <p className="text-[9px] text-neutral-400">
                  {product.sku}
                </p>
              </div>

              <div className="text-right">
                <p className="text-[11px] font-bold text-amber-700">
                  {product.inventory?.quantity ?? 0} left
                </p>
                <p className="text-[9px] text-neutral-400">
                  {product.category}
                </p>
              </div>
            </div>
          ))}

          {dashboard.LowStockProducts.length === 0 && (
            <p className="text-[11px] text-green-700 bg-green-50 p-2.5 rounded-md">
              All products are above the low-stock threshold.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

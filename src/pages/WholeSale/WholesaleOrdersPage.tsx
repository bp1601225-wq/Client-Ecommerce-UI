
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  Search,
  RefreshCw,
  ChevronDown,
  MapPin,
  Phone,
  CreditCard,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";

import { useOrderStore } from "../../components/ZustandShare/OrdersZuts";
import { useWholesaleAuthStore } from "../../components/ZustandShare/WholesaleAuthZuts";
import API from "../../components/configuration/API";
import RightPanel from "../../components/Panel/RightPanel";
import logo from "../../assets/logo.png";

function WholesaleOrdersPage() {
  const { GetWholeSale, Orders } = useOrderStore();
  const { user } = useWholesaleAuthStore();

  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  async function FetchWholeSales() {
    try {
      setLoading(true);
      await GetWholeSale();
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    FetchWholeSales();
  }, []);

  const orders: any[] = Array.isArray(Orders) ? Orders : [];

  const formatMoney = (amount: any) =>
    new Intl.NumberFormat("en-GH", {
      style: "currency",
      currency: "GHS",
      minimumFractionDigits: 2,
    }).format(Number(amount || 0));

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-GH", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const getImage = (imageUrl?: string) => {
    if (!imageUrl) return "";
    if (imageUrl.startsWith("http")) return imageUrl;

    const baseURL = API.defaults.baseURL?.replace(/\/api\/?$/, "") || "";
    return `${baseURL}${imageUrl}`;
  };

  const getStatus = (status: string) => {
    const styles: any = {
      PENDING: "bg-amber-50 text-amber-700 border-amber-100",
      CONFIRMED: "bg-blue-50 text-blue-700 border-blue-100",
      PROCESSING: "bg-purple-50 text-purple-700 border-purple-100",
      SHIPPED: "bg-indigo-50 text-indigo-700 border-indigo-100",
      DELIVERED: "bg-green-50 text-green-700 border-green-100",
      CANCELLED: "bg-red-50 text-red-700 border-red-100",
    };

    return styles[status] || "bg-gray-50 text-gray-600 border-gray-200";
  };

  const filters = [
    { label: "All Orders", value: "ALL" },
    { label: "Pending", value: "PENDING" },
    { label: "Confirmed", value: "CONFIRMED" },
    { label: "Processing", value: "PROCESSING" },
    { label: "Shipped", value: "SHIPPED" },
    { label: "Delivered", value: "DELIVERED" },
    { label: "Cancelled", value: "CANCELLED" },
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      activeFilter === "ALL" || order.orderStatus === activeFilter;

    const matchesSearch =
      order.orderNumber?.toLowerCase().includes(search.toLowerCase()) ||
      order.customerName?.toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const totalPurchases = orders.reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0
  );

  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "DELIVERED"
  ).length;

  // const pendingOrders = orders.filter(
  //   (order) => order.orderStatus === "PENDING"
  // ).length;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <img
          src={logo}
          alt="Loading"
          className="h-20 w-20 animate-pulse object-contain"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen  px-4 py-7 md:px-8">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#fd7e02]">
              Wholesale Portal
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              My Orders
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Welcome back, {user?.businessName || user?.fullName  || "Wholesale Customer"}.
              View your wholesale purchase history.
            </p>
          </div>

          <button
            onClick={FetchWholeSales}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-[#fd7e02] hover:text-[#fd7e02]"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </motion.div>

        <div className="mb-8 grid grid-cols-1 gap-6 border-y border-gray-100 py-6 sm:grid-cols-3">

          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-orange-50 p-3 text-[#fd7e02]">
              <ShoppingBag size={21} />
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Orders</p>
              <h2 className="text-2xl font-bold text-gray-900">
                {orders.length}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-green-50 p-3 text-green-600">
              <CheckCircle2 size={21} />
            </div>
            <div>
              <p className="text-xs text-gray-500">Delivered Orders</p>
              <h2 className="text-2xl font-bold text-gray-900">
                {deliveredOrders}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <CreditCard size={21} />
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Purchases</p>
              <h2 className="text-2xl font-bold text-gray-900">
                {formatMoney(totalPurchases)}
              </h2>
            </div>
          </div>

        </div>

        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                  activeFilter === filter.value
                    ? "bg-[#fd7e02] text-white"
                    : "border border-gray-200 text-gray-600 hover:border-[#fd7e02] hover:text-[#fd7e02]"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
              placeholder="Search order number..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#fd7e02]"
            />
          </div>

        </div>

        <div className="overflow-hidden border-y border-gray-200">

          <div className="flex items-center justify-between border-b border-gray-100 py-4">
            <h3 className="font-bold text-gray-900">
              Order History
            </h3>
            <span className="text-xs text-gray-500">
              {filteredOrders.length} orders
            </span>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="py-20 text-center">
              <Package size={38} className="mx-auto mb-3 text-gray-300" />
              <h3 className="font-semibold text-gray-800">
                No orders found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Your wholesale orders will appear here.
              </p>
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[850px] text-left">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/70 text-xs uppercase tracking-wide text-gray-500">
                      <th className="px-5 py-4 font-semibold">Order</th>
                      <th className="px-5 py-4 font-semibold">Date</th>
                      <th className="px-5 py-4 font-semibold">Items</th>
                      <th className="px-5 py-4 font-semibold">Total</th>
                      <th className="px-5 py-4 font-semibold">Payment</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 text-right font-semibold">Details</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredOrders.map((order, index) => (
                      <motion.tr
                        key={order.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.04 }}
                        tabIndex={0}
                        onClick={() => setSelectedOrder(order)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            setSelectedOrder(order);
                          }
                        }}
                        className="cursor-pointer border-b border-gray-100 transition hover:bg-gray-50/60 focus:outline-none focus-visible:bg-gray-50"
                      >
                        <td className="px-5 py-5">
                          <p className="text-sm font-bold text-gray-900">
                            {order.orderNumber}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            Wholesale
                          </p>
                        </td>

                        <td className="px-5 py-5 text-sm text-gray-600">
                          {formatDate(order.createdAt)}
                        </td>

                        <td className="px-5 py-5 text-sm text-gray-600">
                          {order.items?.length || 0} products
                        </td>

                        <td className="px-5 py-5 text-sm font-bold text-gray-900">
                          {formatMoney(order.totalAmount)}
                        </td>

                        <td className="px-5 py-5">
                          <p className="text-xs font-medium text-gray-700">
                            {order.paymentMethod?.replaceAll("_", " ")}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {order.payment?.paymentStatus || "PENDING"}
                          </p>
                        </td>

                        <td className="px-5 py-5">
                          <span className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold ${getStatus(order.orderStatus)}`}>
                            {order.orderStatus}
                          </span>
                        </td>

                        <td className="px-5 py-5 text-right">
                          <button
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedOrder(order);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#fd7e02] hover:text-orange-700"
                          >
                            View
                            <ChevronDown size={15} />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-gray-100 md:hidden">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedOrder(order)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedOrder(order);
                      }
                    }}
                    className="cursor-pointer py-5 focus:outline-none focus-visible:bg-gray-50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {order.orderNumber}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {formatDate(order.createdAt)} · {order.items?.length || 0} products
                        </p>
                      </div>

                      <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${getStatus(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <p className="font-bold text-gray-900">
                        {formatMoney(order.totalAmount)}
                      </p>

                      <span className="flex items-center gap-1 text-xs font-semibold text-[#fd7e02]">
                        View Details
                        <ChevronDown size={15} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <RightPanel
          open={selectedOrder !== null}
          title={
            selectedOrder
              ? `Order ${selectedOrder.orderNumber}`
              : "Order details"
          }
          onClose={() => setSelectedOrder(null)}
        >
          {selectedOrder && (
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-400">
                    Customer
                  </p>
                  <p className="text-sm font-semibold text-gray-800">
                    {selectedOrder.customerName}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                    <Phone size={14} />
                    {selectedOrder.customerPhone}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-400">
                    Delivery Address
                  </p>
                  <p className="flex items-start gap-2 text-sm text-gray-700">
                    <MapPin size={15} className="mt-0.5 shrink-0" />
                    {selectedOrder.deliveryAddress}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-400">
                    Payment Information
                  </p>
                  <p className="flex items-center gap-2 text-sm text-gray-700">
                    <CreditCard size={15} />
                    {selectedOrder.paymentMethod?.replaceAll("_", " ")}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Payment status: {selectedOrder.payment?.paymentStatus || "PENDING"}
                  </p>
                </div>
              </div>

              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-sm font-bold text-gray-900">
                  Products Ordered
                </h4>
                <span className="text-xs text-gray-500">
                  {selectedOrder.items?.length || 0} products
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left">
                  <thead>
                    <tr className="border-b border-gray-200 text-xs text-gray-500">
                      <th className="py-3 font-semibold">Product</th>
                      <th className="py-3 font-semibold">Quantity</th>
                      <th className="py-3 font-semibold">Wholesale Price</th>
                      <th className="py-3 text-right font-semibold">Subtotal</th>
                    </tr>
                  </thead>

                  <tbody>
                    {selectedOrder.items?.map((item: any, index: number) => (
                      <tr
                        key={`${selectedOrder.id}-${index}`}
                        className="border-b border-gray-100 last:border-0"
                      >
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            {item.product?.images?.[0]?.imageUrl ? (
                              <img
                                src={getImage(item.product.images[0].imageUrl)}
                                alt={item.product.name}
                                className="h-12 w-12 rounded-md object-cover"
                              />
                            ) : (
                              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gray-100 text-gray-400">
                                <Package size={20} />
                              </div>
                            )}

                            <div>
                              <p className="text-sm font-semibold text-gray-800">
                                {item.product?.name}
                              </p>
                              <p className="text-xs text-gray-400">
                                Wholesale product
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 text-sm text-gray-600">
                          {item.quantity}
                        </td>

                        <td className="py-3 text-sm text-gray-600">
                          {formatMoney(item.price)}
                        </td>

                        <td className="py-3 text-right text-sm font-semibold text-gray-900">
                          {formatMoney(
                            Number(item.price) * Number(item.quantity)
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 flex justify-end border-t border-gray-200 pt-4">
                <div className="text-right">
                  <p className="text-xs text-gray-500">
                    Total Wholesale Amount
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#fd7e02]">
                    {formatMoney(selectedOrder.totalAmount)}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </RightPanel>

        <p className="mt-5 text-xs text-gray-400">
          All prices are displayed in Ghana Cedis (GH₵).
        </p>

      </div>
    </div>
  );
}

export default WholesaleOrdersPage;

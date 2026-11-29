
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingBag,
  Wallet,
  Package,
  TrendingUp,
  CreditCard,
  Boxes,
  Truck,
  FileBarChart,
} from "lucide-react";

type Props = {
  summary: {
    totalOrders: number;
    totalOrderValue: number;
    totalRevenue: number;
    totalProducts: number;
  };
  orders: {
    byStatus: {
      orderStatus: string;
      _count: { id: number };
    }[];
    byType: {
      type: string;
      _count: { id: number };
      _sum: { totalAmount: number | null };
    }[];
  };
  payments: {
    byStatus: {
      paymentStatus: string;
      _count: { id: number };
      _sum: { amount: number | null };
    }[];
  };
  products: {
    bestSellers: {
      id: string;
      name: string;
      sku: string;
      category: string;
      retailPrice: number;
      wholesalePrice: number;
      quantitySold: number;
      salesAmount: number;
    }[];
  };
  inventory: {
    product: {
      id: string;
      name: string;
      sku: string;
      category: string;
      retailPrice: number;
      wholesalePrice: number;
    };
  }[];
};

const money = (value: number) =>
  new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    maximumFractionDigits: 2,
  }).format(Number(value || 0));

const number = (value: number) =>
  new Intl.NumberFormat("en-GH").format(value || 0);

const titleCase = (value: string) =>
  value.toLowerCase().replace(/_/g, " ").replace(/\b\w/g, (c) =>
    c.toUpperCase()
  );

const colors: Record<string, string> = {
  DELIVERED: "bg-emerald-500",
  PAID: "bg-emerald-500",
  PENDING: "bg-amber-500",
  PROCESSING: "bg-blue-500",
  SHIPPED: "bg-indigo-500",
  CANCELLED: "bg-red-500",
  FAILED: "bg-red-500",
  RETAIL: "bg-blue-500",
  WHOLESALE: "bg-amber-500",
};

function ProgressRow({
  label,
  value,
  total,
  color,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
}) {
  const percentage = total ? (value / total) * 100 : 0;

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">{label}</span>
          <span className="text-slate-500">
            {number(value)}
            <span className="text-slate-400 ml-1">
              ({percentage.toFixed(1)}%)
            </span>
          </span>
        </div>
      )}

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${color} transition-all duration-500`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
}

function GeneratedReports() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const data = state as Props | null;

  if (!data || !data.summary || !data.orders || !data.payments) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-slate-800">
        <FileBarChart size={38} className="text-amber-500 mb-4" />
        <p className="font-semibold">No report data found</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 text-amber-600 text-sm font-medium"
        >
          Go Back
        </button>
      </div>
    );
  }

  const totalOrders = data.summary.totalOrders;
  const totalRevenue = Number(data.summary.totalRevenue);
  const totalOrderValue = Number(data.summary.totalOrderValue);

  const deliveredOrders =
    data.orders.byStatus.find(
      (item) => item.orderStatus === "DELIVERED"
    )?._count.id || 0;

  const paidPayments =
    data.payments.byStatus.find(
      (item) => item.paymentStatus === "PAID"
    )?._count.id || 0;

  const cards = [
    {
      title: "Total Orders",
      value: number(totalOrders),
      description: `${number(deliveredOrders)} delivered`,
      icon: ShoppingBag,
      color: "text-amber-600",
      background: "bg-amber-50",
    },
    {
      title: "Total Order Value",
      value: money(totalOrderValue),
      description: "Value of all orders",
      icon: Wallet,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Paid Revenue",
      value: money(totalRevenue),
      description: `${number(paidPayments)} successful payments`,
      icon: TrendingUp,
      color: "text-emerald-600",
      background: "bg-emerald-50",
    },
    {
      title: "Total Products",
      value: number(data.summary.totalProducts),
      description: "Registered products",
      icon: Package,
      color: "text-purple-600",
      background: "bg-purple-50",
    },
  ];

  const totalPayments = data.payments.byStatus.reduce(
    (sum, payment) => sum + payment._count.id,
    0
  );

  return (
    <div className="min-h-screen  text-slate-900 p-4 md:p-7">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-7">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 transition"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              Generated Report
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              MachLuxe business performance overview
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-600">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Report Generated
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-5">
                <p className="text-sm text-slate-500">{card.title}</p>
                <div className={`p-2.5 rounded-lg ${card.background}`}>
                  <Icon size={19} className={card.color} />
                </div>
              </div>

              <h2 className="text-xl lg:text-2xl font-semibold tracking-tight text-slate-900">
                {card.value}
              </h2>

              <p className="text-xs text-slate-500 mt-2">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* ORDERS AND PAYMENTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">

        {/* ORDER STATUS */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <ShoppingBag size={18} className="text-amber-600" />
            <h3 className="font-semibold text-sm">Orders by Status</h3>
          </div>

          <div className="space-y-5">
            {data.orders.byStatus.map((item) => (
              <ProgressRow
                key={item.orderStatus}
                label={titleCase(item.orderStatus)}
                value={item._count.id}
                total={totalOrders}
                color={colors[item.orderStatus] || "bg-slate-400"}
              />
            ))}
            {!data.orders.byStatus.length && (
              <p className="text-sm text-slate-400">No order data available</p>
            )}
          </div>
        </div>

        {/* PAYMENT STATUS */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <CreditCard size={18} className="text-emerald-600" />
            <h3 className="font-semibold text-sm">Payments by Status</h3>
          </div>

          <div className="space-y-5">
            {data.payments.byStatus.map((item) => (
              <div key={item.paymentStatus} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-700 font-medium">
                    {titleCase(item.paymentStatus)}
                  </span>
                  <span className="text-slate-500">
                    {number(item._count.id)} · {money(Number(item._sum.amount || 0))}
                  </span>
                </div>

                <ProgressRow
                  label=""
                  value={item._count.id}
                  total={totalPayments}
                  color={colors[item.paymentStatus] || "bg-slate-400"}
                />
              </div>
            ))}
            {!data.payments.byStatus.length && (
              <p className="text-sm text-slate-400">No payment data available</p>
            )}
          </div>
        </div>
      </div>

      {/* ORDER TYPES */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm mb-6">
        <div className="flex items-center gap-2 mb-6">
          <Truck size={18} className="text-blue-600" />
          <h3 className="font-semibold text-sm">
            Retail & Wholesale Performance
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 gap-7">
          {data.orders.byType.map((item) => (
            <div key={item.type}>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-slate-800">
                  {titleCase(item.type)}
                </span>
                <span className="text-xs text-slate-500">
                  {number(item._count.id)} orders
                </span>
              </div>

              <p className="text-xl font-semibold text-slate-900 mb-3">
                {money(Number(item._sum.totalAmount || 0))}
              </p>

              <ProgressRow
                label="Order distribution"
                value={item._count.id}
                total={totalOrders}
                color={colors[item.type] || "bg-slate-400"}
              />
            </div>
          ))}
        </div>
      </div>

      {/* BEST SELLING PRODUCTS */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm mb-6">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp size={18} className="text-amber-600" />
          <h3 className="font-semibold text-sm">Best Selling Products</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-slate-200">
                <th className="py-3 font-medium">Product</th>
                <th className="py-3 font-medium">SKU</th>
                <th className="py-3 font-medium">Category</th>
                <th className="py-3 font-medium">Quantity Sold</th>
                <th className="py-3 font-medium text-right">Sales</th>
              </tr>
            </thead>

            <tbody>
              {data.products.bestSellers.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70"
                >
                  <td className="py-4 font-medium text-slate-800">
                    {product.name}
                  </td>
                  <td className="py-4 text-slate-500">{product.sku}</td>
                  <td className="py-4 text-slate-500">
                    {titleCase(product.category)}
                  </td>
                  <td className="py-4 text-amber-600 font-medium">
                    {number(product.quantitySold)}
                  </td>
                  <td className="py-4 text-right font-semibold text-emerald-600">
                    {money(product.salesAmount)}
                  </td>
                </tr>
              ))}

              {!data.products.bestSellers.length && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    No sales data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* INVENTORY */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <Boxes size={18} className="text-blue-600" />
          <h3 className="font-semibold text-sm">Inventory Overview</h3>
          <span className="ml-auto text-xs text-slate-500">
            {number(data.inventory.length)} inventory records
          </span>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {data.inventory.slice(0, 9).map((item) => (
            <div
              key={item.product.id}
              className="border border-slate-200 rounded-lg p-4 hover:border-amber-300 transition"
            >
              <p className="text-sm font-medium text-slate-800">
                {item.product.name}
              </p>

              <p className="text-xs text-slate-500 mt-1">
                {item.product.sku}
              </p>

              <div className="flex justify-between items-center mt-4 text-xs">
                <span className="text-slate-500">
                  {titleCase(item.product.category)}
                </span>

                <span className="text-amber-600 font-semibold">
                  {money(item.product.retailPrice)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {!data.inventory.length && (
          <p className="text-sm text-slate-400 text-center py-6">
            No inventory records available
          </p>
        )}
      </div>

      <p className="text-center text-xs text-slate-400 mt-7">
        MachLuxe · Business Intelligence & Reports
      </p>
    </div>
  );
}

export default GeneratedReports;

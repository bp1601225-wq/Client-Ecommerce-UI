
import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Search,
  Truck,
  CheckCircle2,
  CreditCard,
  MapPin,
  CalendarDays,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
  AlertCircle,
  LockKeyhole,
} from "lucide-react";
import { toast } from "sonner";
import { useOrderStore } from "../../components/ZustandShare/OrdersZuts";
import { type OrderType } from "../../components/ZustandShare/OrdersZuts";
import { handleAxiosError } from "../../components/configuration/API";



type TrackingFormType = {
  orderNumber: string;
  customerPhone: string;
};

const statusSteps = [
  { value: "PENDING", label: "Order Placed", icon: ShoppingBag },
  { value: "CONFIRMED", label: "Confirmed", icon: CheckCircle2 },
  { value: "PROCESSING", label: "Processing", icon: Package },
  { value: "SHIPPED", label: "Dispatched", icon: Truck },
  { value: "DELIVERED", label: "Delivered", icon: CheckCircle2 },
];

const statusOrder = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
];

const formatDate = (date?: string) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleString("en-GH", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const formatStatus = (status?: string) => {
  if (!status) return "Unknown";

  return status.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (char) =>
    char.toUpperCase()
  );
};

export default function TrackOrder() {
  const { TrackOrder } = useOrderStore();

  const [trackedOrder, setTrackedOrder] = useState<OrderType | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TrackingFormType>();

  const [isRateLimited, setIsRateLimited] = useState(false);
const [cooldown, setCooldown] = useState(0);

const onSubmit = async (data: TrackingFormType) => {
  if (isRateLimited || loading) return;

  try {
    setLoading(true);
    setTrackedOrder(null);

    const result = await TrackOrder(
      data.orderNumber.trim(),
      data.customerPhone.trim()
    );

    setTrackedOrder(result);

  } catch (error: any) {
    console.error("Order tracking error:", error);

    if (error.response?.status === 429) {
      setIsRateLimited(true);
      setCooldown(15 * 60);

      handleAxiosError(error)
      return;
    }

    toast.error(
      "Unable to track your order. Please try again."
    );

  } finally {
    setLoading(false);
  }
};
  const currentStatus = trackedOrder?.orderStatus?.toUpperCase() || "PENDING";
  const currentIndex = statusOrder.indexOf(currentStatus);
  const isCancelled = currentStatus === "CANCELLED";




  return (
    <div className="min-h-screen ">
      {/* Welcome section */}
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-amber-500/10" />
        <div className="pointer-events-none absolute -right-10 -top-20 h-60 w-60 rounded-full border border-amber-500/10" />

        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400">
              <Package size={14} />
              MACHLUXE ORDER SERVICES
            </div>

            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
              Your order, <span className="text-amber-400">our priority.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
              Waiting for your new favourite pair? Track your MachLuxe order
              and stay updated on its journey right to your doorstep.
            </p>

            <div className="mt-7 flex flex-wrap gap-5 text-xs text-gray-400">
              <span className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-amber-400" />
                Secure order lookup
              </span>
              <span className="flex items-center gap-2">
                <Truck size={15} className="text-amber-400" />
                Delivery updates
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Tracking form */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Search size={23} />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Track your order
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Enter your order number and the phone number used during
              checkout.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Order Number
                </label>
                <input
                  {...register("orderNumber", {
                    required: "Please enter your order number",
                  })}
                  placeholder="e.g. MCH-WS-1795385085982"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                />
                {errors.orderNumber && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.orderNumber.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number
                </label>
                <input
                  {...register("customerPhone", {
                    required: "Please enter your phone number",
                  })}
                  placeholder="e.g. 0236781231"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                />
                {errors.customerPhone && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.customerPhone.message}
                  </p>
                )}
              </div>
<button
  type="submit"
  disabled={loading || isRateLimited}
  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#111111] px-5 py-4 text-sm font-bold text-amber-400 transition hover:bg-amber-500 hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
>
  {loading ? (
    <>
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
      Checking order...
    </>
  ) : isRateLimited ? (
    <>
      <LockKeyhole size={17} />
      Temporarily Locked ({Math.floor(cooldown / 60)}:{String(cooldown % 60).padStart(2, "0")})
    </>
  ) : (
    <>
      Track My Order <ArrowRight size={17} />
    </>
  )}
</button>
            </form>

            <div className="mt-6 flex gap-3 rounded-xl bg-amber-50 p-4">
              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-amber-600"
              />
              <p className="text-xs leading-5 text-gray-600">
                Your phone number is used to verify that you are authorised
                to view this order.
              </p>
            </div>
          </motion.section>

          {/* Tracking result */}
          <section className="min-w-0">
            <AnimatePresence mode="wait">
              {!trackedOrder ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center"
                >
                  <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-amber-50">
                    <Package size={35} className="text-amber-500" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Your tracking details will appear here
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                    Enter your order number and phone number to see your
                    order progress and delivery information.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={trackedOrder.orderNumber}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-5"
                >
                  {/* Order summary */}
                  <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                          Order Reference
                        </p>
                        <h3 className="mt-1 break-all text-lg font-bold text-gray-900">
                          {trackedOrder.orderNumber}
                        </h3>
                      </div>

                      <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                        {formatStatus(currentStatus)}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-100 pt-5">
                      <div>
                        <p className="text-xs text-gray-400">Customer</p>
                        <p className="mt-1 text-sm font-semibold text-gray-800">
                          {trackedOrder.customerName}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Order Date</p>
                        <p className="mt-1 text-sm font-semibold text-gray-800">
                          {formatDate(trackedOrder.createdAt)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Total Amount</p>
                        <p className="mt-1 text-sm font-bold text-gray-900">
                          GH₵ {Number(trackedOrder.totalAmount).toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Payment Status</p>
                        <p className="mt-1 text-sm font-semibold text-gray-800">
                          {formatStatus(
                            trackedOrder.paymentStatus ||
                              trackedOrder.payment?.paymentStatus
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Order progress */}
                  <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-7">
                    <div className="mb-7">
                      <h3 className="text-lg font-bold text-gray-900">
                        Order Progress
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Follow your order as it moves through each stage.
                      </p>
                    </div>

                    {isCancelled ? (
                      <div className="flex items-start gap-3 rounded-xl bg-red-50 p-4">
                        <AlertCircle className="shrink-0 text-red-500" />
                        <div>
                          <p className="font-semibold text-red-700">
                            This order has been cancelled
                          </p>
                          <p className="mt-1 text-xs text-red-600">
                            Please contact MachLuxe support if you need
                            assistance.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="relative space-y-7">
                        {statusSteps.map((step, index) => {
                          const Icon = step.icon;
                          const completed =
                            currentIndex >= 0 && index <= currentIndex;
                          const active = index === currentIndex;

                          return (
                            <div
                              key={step.value}
                              className="relative flex gap-4"
                            >
                              {index !== statusSteps.length - 1 && (
                                <div
                                  className={`absolute left-[17px] top-10 h-7 w-0.5 ${
                                    completed && index < currentIndex
                                      ? "bg-amber-500"
                                      : "bg-gray-100"
                                  }`}
                                />
                              )}

                              <div
                                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                                  completed
                                    ? "bg-amber-500 text-white"
                                    : "bg-gray-100 text-gray-400"
                                }`}
                              >
                                <Icon size={17} />
                              </div>

                              <div className="pt-1">
                                <p
                                  className={`text-sm font-bold ${
                                    completed
                                      ? "text-gray-900"
                                      : "text-gray-400"
                                  }`}
                                >
                                  {step.label}
                                  {active && (
                                    <span className="ml-2 rounded-full bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-700">
                                      CURRENT
                                    </span>
                                  )}
                                </p>
                                <p className="mt-1 text-xs text-gray-400">
                                  {active
                                    ? "Your order is currently at this stage."
                                    : completed
                                    ? "Stage completed."
                                    : "Awaiting this stage."}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Delivery information */}
                  <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                    <h3 className="font-bold text-gray-900">
                      Delivery Information
                    </h3>

                    <div className="mt-4 flex gap-3">
                      <MapPin
                        size={19}
                        className="mt-0.5 shrink-0 text-amber-600"
                      />
                      <div>
                        <p className="text-xs text-gray-400">
                          Delivery Address
                        </p>
                        <p className="mt-1 text-sm leading-6 text-gray-700">
                          {trackedOrder.deliveryAddress || "Not available"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-3">
                      <CreditCard
                        size={19}
                        className="mt-0.5 shrink-0 text-amber-600"
                      />
                      <div>
                        <p className="text-xs text-gray-400">
                          Payment Method
                        </p>
                        <p className="mt-1 text-sm font-semibold text-gray-700">
                          {formatStatus(trackedOrder.paymentMethod)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-3">
                      <CalendarDays
                        size={19}
                        className="mt-0.5 shrink-0 text-amber-600"
                      />
                      {/* <div>
                        <p className="text-xs text-gray-400">
                          Last Updated
                        </p>
                        <p className="mt-1 text-sm font-semibold text-gray-700">
                          {formatDate(trackedOrder.updatedAt)}
                        </p>
                      </div> */}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setTrackedOrder(null);
                        reset();
                      }}
                      className="text-sm font-semibold text-gray-500 transition hover:text-amber-600"
                    >
                      Track another order
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>

        {/* Support footer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#111111] p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-bold text-white">
              Need help with your order?
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Our support team is ready to assist you.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-amber-400"
          >
            Contact Support <ArrowRight size={16} />
          </a>
        </div>
      </main>
    </div>
  );
}


import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Users,
  Phone,
  MapPin,
  CalendarDays,
  Banknote,
  CreditCard,
  Package,
  Save,
} from "lucide-react";
import { Button } from "@mui/material";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useOrderStore } from "../../components/ZustandShare/OrdersZuts";

function RetailerDetailsModal({ selectedOrder, setSelectedOrder }: any) {
  const UpdateOrderStatus = useOrderStore((state) => state.UpdateOrderStatus);
  const UpdatePaymentStatus = useOrderStore((state) => state.UpdatePaymentStatus);

  const [orderStatus, setOrderStatus] = useState("PENDING");
  const [paymentStatus, setPaymentStatus] = useState("PENDING");
  const [loading, setLoading] = useState(false);

  // Reset statuses whenever another order is opened
  useEffect(() => {
    if (selectedOrder) {
      setOrderStatus(selectedOrder.orderStatus || "PENDING");
      setPaymentStatus(
        selectedOrder.payment?.paymentStatus ||
        selectedOrder.paymentStatus ||
        "PENDING"
      );
    }
  }, [selectedOrder]);


  // console.log(`selected order`, selectedOrder)

  const API_URL = import.meta.env.VITE_API_URL

  const formatCurrency = (amount: number | string) =>
    `GH₵ ${Number(amount).toLocaleString("en-GH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const formatDateTime = (date: string) =>
    new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });



const handleSaveChanges = async () => {
  try {
    setLoading(true);

    const originalOrderStatus = selectedOrder.orderStatus || "PENDING";

    const originalPaymentStatus =
      selectedOrder.payment?.paymentStatus ||
      selectedOrder.paymentStatus ||
      "PENDING";

    // Update Order Status
    if (orderStatus !== originalOrderStatus) {
      await UpdateOrderStatus(selectedOrder.id, orderStatus);
    }

    // Update Payment Status
    if (paymentStatus !== originalPaymentStatus) {
      await UpdatePaymentStatus(selectedOrder.id, paymentStatus);
    }

    toast.success("Order updated successfully");
    setSelectedOrder(null);

  } catch (error: any) {
    console.error("UPDATE ERROR:", error.response?.data || error);

    toast.error(
      error.response?.data?.message || "Unable to update order"
    );
  } finally {
    setLoading(false);
  }
};


  const orderStatuses = [
    "PENDING",
    "CONFIRMED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
  ];

  const paymentStatuses = [
    "PENDING",
    "PAID",
    "FAILED",
    "REFUNDED",
  ];

  return (
    <AnimatePresence>
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]">
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white p-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-amber-600">
                  MachLuxe Administration
                </p>

                <h2 className="mt-1 text-lg font-bold text-black">
                  Order Details
                </h2>

                <p className="text-xs text-gray-500">
                  {selectedOrder.orderNumber}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-amber-400 hover:bg-amber-50 hover:text-amber-600"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-6 p-5">
              {/* Customer Information */}
              <section>
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                  Customer Information
                </h3>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-amber-50 p-2.5 text-amber-600">
                      <Users size={18} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Full Name</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedOrder.customerName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-amber-50 p-2.5 text-amber-600">
                      <Phone size={18} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Phone Number</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedOrder.customerPhone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-amber-50 p-2.5 text-amber-600">
                      <MapPin size={18} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Delivery Address
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {selectedOrder.deliveryAddress}
                      </p>
                    </div>
                  </div>

                  {selectedOrder.customerEmail && (
                    <p className="text-sm text-gray-600">
                      Email: {selectedOrder.customerEmail}
                    </p>
                  )}
                </div>
              </section>

              {/* Order Information */}
              <section className="border-t border-gray-100 pt-5">
                <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                  Order Information
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-gray-100 p-3">
                    <p className="text-xs text-gray-400">Order Date</p>

                    <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-gray-900">
                      <CalendarDays size={15} className="text-amber-600" />
                      {formatDateTime(selectedOrder.createdAt)}
                    </div>
                  </div>

                  <div className="rounded-xl border border-gray-100 p-3">
                    <p className="text-xs text-gray-400">Current Status</p>

                    <span className="mt-2 inline-flex rounded-full bg-amber-50 px-3 py-1 text-[10px] font-bold text-amber-700">
                      {selectedOrder.orderStatus?.replaceAll("_", " ")}
                    </span>
                  </div>

                  <div className="col-span-2 rounded-xl border border-gray-100 p-3">
                    <p className="text-xs text-gray-400">Payment Method</p>

                    <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-gray-900">
                      {selectedOrder.paymentMethod === "CASH_ON_DELIVERY" ? (
                        <Banknote size={17} className="text-amber-600" />
                      ) : (
                        <CreditCard size={17} className="text-amber-600" />
                      )}

                      {selectedOrder.paymentMethod === "CASH_ON_DELIVERY"
                        ? "Cash on Delivery"
                        : "Online Payment"}
                    </div>
                  </div>
                </div>
              </section>

              {/* Status Management */}
           <section className="space-y-5 border-t border-gray-100 pt-5">
  <div>
    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
      Manage Order
    </h3>
    <p className="mt-1 text-xs text-gray-400">
      Update order and payment information
    </p>
  </div>

  {/* Order Status */}
  <div className="rounded-lg border border-gray-100 bg-gray-50/70 p-3">
    <div className="mb-3 flex items-center justify-between">
      <p className="text-xs font-semibold text-gray-700">
        Order Status
      </p>

      <span className="rounded-md bg-amber-50 px-2 py-1 text-[10px] font-semibold capitalize text-amber-700">
        {orderStatus.replaceAll("_", " ")}
      </span>
    </div>

    <div className="flex flex-wrap gap-1.5">
      {orderStatuses.map((status) => (
        <Button
          key={status}
          size="small"
          variant={orderStatus === status ? "contained" : "outlined"}
          onClick={() => setOrderStatus(status)}
          sx={{
            textTransform: "capitalize",
            fontSize: "10px",
            fontWeight: 600,
            minWidth: "auto",
            px: 1.5,
            py: 0.5,
            borderRadius: "6px",
            borderColor: orderStatus === status ? "#F59E0B" : "#E5E7EB",
            color: orderStatus === status ? "#111827" : "#6B7280",
            backgroundColor:
              orderStatus === status ? "#F59E0B" : "#FFFFFF",
            boxShadow: "none",
            "&:hover": {
              backgroundColor:
                orderStatus === status ? "#FBBF24" : "#F9FAFB",
              borderColor: "#F59E0B",
              boxShadow: "none",
            },
          }}
        >
          {status.replaceAll("_", " ")}
        </Button>
      ))}
    </div>
  </div>

  {/* Payment Status */}
  <div className="rounded-lg border border-gray-100 bg-gray-50/70 p-3">
    <div className="mb-3 flex items-center justify-between">
      <p className="text-xs font-semibold text-gray-700">
        Payment Status
      </p>

      <span className="rounded-md bg-amber-50 px-2 py-1 text-[10px] font-semibold capitalize text-amber-700">
        {paymentStatus.replaceAll("_", " ")}
      </span>
    </div>

    <div className="flex flex-wrap gap-1.5">
      {paymentStatuses.map((status) => (
        <Button
          key={status}
          size="small"
          variant={paymentStatus === status ? "contained" : "outlined"}
          onClick={() => setPaymentStatus(status)}
          sx={{
            textTransform: "capitalize",
            fontSize: "10px",
            fontWeight: 600,
            minWidth: "auto",
            px: 1.5,
            py: 0.5,
            borderRadius: "6px",
            borderColor: paymentStatus === status ? "#F59E0B" : "#E5E7EB",
            color: paymentStatus === status ? "#111827" : "#6B7280",
            backgroundColor:
              paymentStatus === status ? "#F59E0B" : "#FFFFFF",
            boxShadow: "none",
            "&:hover": {
              backgroundColor:
                paymentStatus === status ? "#FBBF24" : "#F9FAFB",
              borderColor: "#F59E0B",
              boxShadow: "none",
            },
          }}
        >
          {status.replaceAll("_", " ")}
        </Button>
      ))}
    </div>
  </div>
</section>

              {/* Order Items */}
              <section className="border-t border-gray-100 pt-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Order Items
                  </h3>

                  <span className="text-xs font-semibold text-amber-600">
                    {selectedOrder.items?.length || 0} Items
                  </span>
                </div>

                <div className="space-y-3">
                  {selectedOrder.items?.map((item: any, index: number) => {
                    const productImage =
                      item.product?.images?.[0]?.imageUrl;

                    const imageUrl = productImage
                      ? `${API_URL}${productImage}`
                      : null;

                    return (
                      <div
                        key={index}
                        className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 p-3 transition hover:border-amber-200"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                            {imageUrl ? (
                              <img
                                src={imageUrl}
                                alt={item.product?.name || "Product"}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-amber-600">
                                <Package size={22} />
                              </div>
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-gray-900">
                              {item.product?.name || `Item ${index + 1}`}
                            </p>

                            <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                              {item.product?.description ||
                                "No description available"}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                              Quantity: {item.quantity}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <p className="text-sm font-bold text-gray-900">
                            {formatCurrency(
                              Number(item.price) * item.quantity
                            )}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            {formatCurrency(item.price)} each
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Total */}
              <div className="rounded-xl bg-black p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">
                    Total Order Amount
                  </span>

                  <span className="text-xl font-bold text-amber-400">
                    {formatCurrency(selectedOrder.totalAmount)}
                  </span>
                </div>
              </div>

              {/* Save Changes */}
             {/* Save Changes */}
<Button
  fullWidth
  variant="contained"
  disabled={loading}
  onClick={handleSaveChanges}
  startIcon={<Save size={16} />}
  sx={{
    backgroundColor: "#F59E0B",
    color: "#171717",
    py: 1.2,
    fontSize: "13px",
    fontWeight: 700,
    textTransform: "none",
    borderRadius: "8px",
    boxShadow: "none",
    "&:hover": {
      backgroundColor: "#D97706",
      boxShadow: "none",
    },
    "&.Mui-disabled": {
      backgroundColor: "#FDE68A",
      color: "#92400E",
    },
  }}
>
  {loading ? "Saving..." : "Save Changes"}
</Button>

              <p className="text-center text-[11px] text-gray-400">
                Order placed on {formatDateTime(selectedOrder.createdAt)}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default RetailerDetailsModal;

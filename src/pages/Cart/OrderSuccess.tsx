
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Package,
  ShoppingBag,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
//   CreditCard,
} from "lucide-react";
import { Link, useLocation, Navigate } from "react-router-dom";

interface OrderType {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  deliveryAddress: string;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus: string;
  totalAmount: string;
  _count: {
    items: number;
  };
}

export default function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order as OrderType | undefined;

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 flex items-center justify-center">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >

        {/* Success Header */}
        <div className="text-center mb-8">

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mx-auto mb-5 w-20 h-20 rounded-full bg-green-100 flex items-center justify-center"
          >
            <CheckCircle2 size={42} className="text-green-600" />
          </motion.div>

          <h1 className="text-3xl font-bold text-slate-900">
            Order Placed Successfully!
          </h1>

          <p className="text-slate-500 mt-3">
            Thank you for shopping with MachLuxe. Your order has been received.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Order Number
          </p>

          <p className="text-xl font-bold text-amber-600">
            {order.orderNumber}
          </p>

        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-lg text-slate-900">
                Order Summary
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Your purchase details
              </p>
            </div>

            <Package className="text-amber-500" size={25} />
          </div>

          <div className="p-6 space-y-5">

            <div className="flex justify-between items-center">
              <span className="text-slate-500">Number of items</span>
              <span className="font-semibold text-slate-900">
                {order._count.items}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-500">Order status</span>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">
                {order.orderStatus}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-500">Payment method</span>
              <span className="font-semibold text-slate-900">
                {order.paymentMethod === "CASH_ON_DELIVERY"
                  ? "Cash on Delivery"
                  : "Online Payment"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-500">Payment status</span>
              <span className="font-semibold text-slate-900">
                {order.paymentStatus}
              </span>
            </div>

            <div className="border-t border-dashed border-slate-200 pt-5 flex justify-between items-center">
              <span className="font-bold text-slate-900">
                Total Amount
              </span>
              <span className="text-2xl font-bold text-amber-600">
                GH₵{Number(order.totalAmount).toLocaleString("en-GH", {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>

          </div>
        </div>

        {/* Customer Information */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-5 p-6">

          <h2 className="font-bold text-lg text-slate-900 mb-5">
            Delivery Information
          </h2>

          <div className="space-y-5">

            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                <ShoppingBag size={19} className="text-slate-600" />
              </div>

              <div>
                <p className="text-xs text-slate-500">Customer Name</p>
                <p className="font-semibold text-slate-900">
                  {order.customerName}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                <Phone size={19} className="text-slate-600" />
              </div>

              <div>
                <p className="text-xs text-slate-500">Phone Number</p>
                <p className="font-semibold text-slate-900">
                  {order.customerPhone}
                </p>
              </div>
            </div>

            {order.customerEmail && (
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                  <Mail size={19} className="text-slate-600" />
                </div>

                <div>
                  <p className="text-xs text-slate-500">Email Address</p>
                  <p className="font-semibold text-slate-900 break-all">
                    {order.customerEmail}
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                <MapPin size={19} className="text-slate-600" />
              </div>

              <div>
                <p className="text-xs text-slate-500">Delivery Address</p>
                <p className="font-semibold text-slate-900">
                  {order.deliveryAddress}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-7 space-y-3">

          <Link
            to="/products"
            className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-amber-400 font-bold py-4 rounded-xl transition"
          >
            Continue Shopping
            <ArrowRight size={19} />
          </Link>

          <p className="text-center text-sm text-slate-500">
            Thank you for choosing MachLuxe Shoes and Bags.
          </p>

        </div>

      </motion.div>
    </div>
  );
}

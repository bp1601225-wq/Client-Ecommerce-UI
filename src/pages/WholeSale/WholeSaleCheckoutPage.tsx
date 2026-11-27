
import { useMemo, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  ShoppingBag,
  Truck,
  ShieldCheck,
  User,
  Mail,
  Phone,
  Package,
} from "lucide-react";
import { toast } from "sonner";

import { useWholeSaleStore } from "../../components/ZustandShare/WholeSaleZuts";
import { authClient } from "../../lib/auth-client";
import { useCartStore } from "../../components/ZustandShare/OrderCartZuts";
import type { UserType } from "../../GlobalTypes";
// import type { CartType } from "../../GlobalTypes";

function WholesaleCheckoutPage() {
  
const { data: session, isPending } = authClient.useSession();

// Get wholesale account details directly from Better Auth
const user = session?.user as UserType | undefined;


// 1. Wait for Better Auth
if (isPending) {
  return <div>Checking wholesale session...</div>;
}

// 2. Check authentication
if (!user) {
  return <Navigate to="/whole-sale-login" replace />;
}

// 3. Now user is guaranteed to exist below this point
console.log(user.businessName);

  const {PlaceOrder} = useWholeSaleStore()
  const cart = useCartStore((state) => state.WholesaleCart);
  const clearWholesaleCart = useCartStore((state) => state.ClearWholesaleCart);

  const [loading, setLoading] = useState(false);



const navigate = useNavigate()

  // Calculate subtotal
  const subtotal = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + Number(item.price) * Number(item.quantity),
        0
      ),
    [cart]
  );

  // Calculate total quantity
  const totalItems = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + Number(item.quantity),
        0
      ),
    [cart]
  );

  // Format Ghana Cedis
  const formatPrice = (price: number) =>
    `GH₵${new Intl.NumberFormat("en-GH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price)}`;





const handlePlaceOrder = async () => {
  if (loading) return;

  if (!user) {
    toast.error("Please log in to your wholesale account.");
    return;
  }

  if (user.role !== "WHOLESALE" || user.accountStatus !== "APPROVED" || !user.isActive) {
    toast.error("Your wholesale account is not approved or active.");
    return;
  }

  if (!cart.length) {
    toast.error("Your wholesale cart is empty.");
    return;
  }

  if (!user.businessLocation) {
    toast.error("Your business location is missing from your account.");
    return;
  }

  setLoading(true);

  try {
    const payload = {
      userId: user.id,
      items: cart.map((item) => ({
        productId: item.productId,
        quantity: Number(item.quantity),
      })),
    };

    console.log("WHOLESALE ORDER PAYLOAD:", payload);

    const success = await PlaceOrder(payload);

    if (success) {
      clearWholesaleCart();
      navigate("/whole-sale-dashboard", { replace: true });
    }
  } catch (error) {
    console.error("Checkout error:", error);
    toast.error("Unable to place wholesale order.");
  } finally {
    setLoading(false);
  }
};

  // Authentication check
  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center px-5 text-center">
        Checking wholesale session...
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5 text-center">
        <ShieldCheck size={48} className="text-amber-500 mb-4" />

        <h2 className="text-2xl font-bold">
          Wholesale Login Required
        </h2>

        <p className="text-gray-500 mt-2">
          Please log in to your wholesale account to continue.
        </p>

        <Link
          to="/whole-sale-login"
          className="mt-6 bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-500 hover:text-black transition"
        >
          Login to Wholesale
        </Link>
      </div>
    );
  }


  // Empty cart check
  if (!cart.length) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5 text-center">
        <ShoppingBag size={48} className="text-amber-500 mb-4" />

        <h2 className="text-2xl font-bold">
          Your Cart Is Empty
        </h2>

        <p className="text-gray-500 mt-2">
          Add wholesale products before proceeding to checkout.
        </p>

        <Link
          to="/whole-sale-products"
          className="mt-6 bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-500 hover:text-black transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <Link
              to="/whole-sale-cart"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-amber-600 mb-4 transition"
            >
              <ArrowLeft size={16} />
              Back to Cart
            </Link>

            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Wholesale Checkout
            </h1>

            <p className="text-gray-500 mt-2">
              Review your account details and wholesale order.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-amber-600">
            <ShieldCheck size={19} />
            Secure Wholesale Checkout
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-10 max-w-md">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-amber-500 text-black flex items-center justify-center font-bold text-sm">
              1
            </span>
            <span className="text-sm font-semibold">Cart</span>
          </div>

          <div className="h-px flex-1 bg-amber-400" />

          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-black text-amber-400 flex items-center justify-center font-bold text-sm">
              2
            </span>
            <span className="text-sm font-semibold">Checkout</span>
          </div>

          <div className="h-px flex-1 bg-gray-200" />

          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full border border-gray-300 text-gray-400 flex items-center justify-center font-bold text-sm">
              3
            </span>
            <span className="text-sm text-gray-400">Confirmation</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Section */}
          <div className="lg:col-span-2 space-y-8 bg-white">

            {/* Account Information */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-gray-200 rounded-xl p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <User className="text-amber-700" size={20} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    Wholesale Account
                  </h2>
                  <p className="text-sm text-gray-500">
                    Information retrieved from your account
                  </p>
                </div>

                <CheckCircle2
                  className="ml-auto text-green-600"
                  size={21}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <User size={15} />
                    Full Name
                  </div>
                  <p className="font-semibold">{user.fullName}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <Building2 size={15} />
                    Business Name
                  </div>
                  <p className="font-semibold">
                    {user.businessName || "Not provided"}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <Mail size={15} />
                    Email Address
                  </div>
                  <p className="font-semibold break-all">
                    {user.email}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <Phone size={15} />
                    Phone Number
                  </div>
                  <p className="font-semibold">
                    {user.phoneNumber}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <MapPin size={15} />
                    Business Location
                  </div>
                  <p className="font-semibold">
                    {user.businessLocation || "Not provided"}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <ShoppingBag size={15} />
                    Business Type
                  </div>
                  <p className="font-semibold">
                    {user.businessType
                      ? user.businessType.replace(/_/g, " ")
                      : "Not provided"}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <Package size={15} />
                    Expected Order Volume
                  </div>
                  <p className="font-semibold">
                    {user.expectedOrderVolume
                      ? user.expectedOrderVolume.replace(/_/g, " ")
                      : "Not provided"}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <CheckCircle2 size={15} />
                    Account Status
                  </div>
                  <p className="font-semibold text-green-600">
                    {user.isActive ? "Active" : "Inactive"}
                  </p>
                </div>

              </div>
            </motion.section>

            {/* Delivery Information */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="border border-gray-200 rounded-xl p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <Truck className="text-amber-700" size={20} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    Delivery Location
                  </h2>
                  <p className="text-sm text-gray-500">
                    Using your registered business location
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border border-gray-200 rounded-lg p-4">
                <MapPin className="text-amber-600 mt-1" size={22} />

                <div>
                  <p className="text-sm text-gray-500">
                    Registered Location
                  </p>

                  <p className="font-semibold mt-1">
                    {user.businessLocation || "No location available"}
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-500 mt-4">
                Delivery arrangements will be confirmed using your
                registered business location.
              </p>
            </motion.section>

            {/* Payment Information */}
            <section className="border border-gray-200 rounded-xl p-5 sm:p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <ShieldCheck className="text-amber-700" size={20} />
                </div>

                <div>
                  <h2 className="text-lg font-bold">
                    Payment Information
                  </h2>
                  <p className="text-sm text-gray-500">
                    Wholesale payment arrangements
                  </p>
                </div>
              </div>

              <div className="border border-amber-300 rounded-lg p-4">
                <p className="font-semibold text-sm">
                  Payment confirmation
                </p>

                <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                  Our team will confirm the available payment method
                  and payment arrangements after your order is submitted.
                </p>
              </div>
            </section>

          </div>

          {/* Right Section: Order Summary */}
          <div className="lg:col-span-1 bg-white">
            <div className="border border-gray-200 rounded-xl p-5 sm:p-6 lg:sticky lg:top-6">

              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">
                  Order Summary
                </h2>

                <span className="text-sm text-gray-500">
                  {totalItems} items
                </span>
              </div>

              {/* Products */}
              <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div
                    key={item.productId}
                    className="flex gap-3"
                  >
                    <div className="w-16 h-16 shrink-0 rounded-lg border border-gray-200 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate">
                        {item.name}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Quantity: {item.quantity}
                      </p>

                      <p className="text-sm font-bold text-amber-700 mt-1">
                        {formatPrice(
                          Number(item.price) * Number(item.quantity)
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 my-6" />

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Items</span>
                  <span className="font-semibold">{totalItems}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Delivery Fee</span>
                  <span className="font-medium text-gray-500">
                    To be confirmed
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 my-5" />

              <div className="flex items-center justify-between mb-6">
                <span className="font-bold text-lg">
                  Order Total
                </span>

                <span className="font-extrabold text-xl text-amber-600">
                  {formatPrice(subtotal)}
                </span>
              </div>

              {/* Place Order */}
              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={loading || !cart.length}
                className="w-full flex items-center justify-center gap-2 bg-black text-white py-4 rounded-lg font-bold hover:bg-amber-500 hover:text-black transition disabled:opacity-50"
              >
                {loading ? "Processing..." : "Place Wholesale Order"}

                {!loading && <ArrowRight size={18} />}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4 leading-relaxed">
                By placing your order, you confirm that your
                registered account information is correct.
              </p>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-5">
                <ShieldCheck size={15} className="text-green-600" />
                Your account information is protected.
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default WholesaleCheckoutPage;

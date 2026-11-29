
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingBag,
  MapPin,
  User,
  ShieldCheck,
  Truck,
  CreditCard,
  Banknote,
  Loader2,
} from "lucide-react";
import { Button } from "@mui/material";





import type { ProductType, CartType } from "../../GlobalTypes";
import { handleAxiosError } from "../../components/configuration/API";
import { useProductStore } from "../../components/ZustandShare/ProductsZuts";
import { useOrderStore } from "../../components/ZustandShare/OrdersZuts";

// Adjust these imports to match your project.

const API_URL = import.meta.env.VITE_API_URL;

type PaymentMethod = "CASH_ON_DELIVERY" | "ONLINE";

type CheckoutForm = {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  deliveryAddress: string;
  paymentMethod: PaymentMethod;
};

const initialForm: CheckoutForm = {
  customerName: "",
  customerPhone: "",
  customerEmail: "",
  deliveryAddress: "",
  paymentMethod: "CASH_ON_DELIVERY",
};

export default function Checkout() {
  const navigate = useNavigate();

  const { Products, GetProducts } = useProductStore();
  const CreateOrder = useOrderStore((state) => state.CreateOrder);

  const [cart, setCart] = useState<CartType[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem("cart") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [fetchingProducts, setFetchingProducts] = useState(true);
  const [error, setError] = useState("");



  // Load products
  useEffect(() => {
    async function LoadProducts() {
      try {
        if (Products.length === 0) {
          await GetProducts();
        }
      } catch (error) {
        console.error("Unable to load products:", error);
      } finally {
        setFetchingProducts(false);
      }
    }

    LoadProducts();
  }, [Products.length, GetProducts]);

  // Persist cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Match cart items with products
  const cartProducts = useMemo(() => {
    return cart
      .map((item) => {
        const product = Products.find(
          (p: ProductType) => p.id === item.productId
        );

        return product
          ? {
              ...product,
              quantity: item.quantity,
            }
          : null;
      })
      .filter(
        (product): product is ProductType & { quantity: number } =>
          product !== null
      );
  }, [cart, Products]);

  // Calculate totals
  const subtotal = cartProducts.reduce(
    (total, product) =>
      total + Number(product.retailPrice) * product.quantity,
    0
  );

  const totalItems = cartProducts.reduce(
    (total, product) => total + product.quantity,
    0
  );

  // Handle input changes
  function HandleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.currentTarget;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Submit order
  async function HandleCheckout(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");

    if (cart.length === 0 || cartProducts.length === 0) {
      setError("Your cart is empty. Please add products before checkout.");
      return;
    }

    if (cartProducts.length !== cart.length) {
      setError(
        "Some products in your cart are unavailable. Please review your cart."
      );
      return;
    }

    if (
      !form.customerName.trim() ||
      !form.customerPhone.trim() ||
      !form.deliveryAddress.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    try {
      setLoading(true);

      const orderPayload = {
        customerName: form.customerName.trim(),
        customerPhone: form.customerPhone.trim(),
        customerEmail: form.customerEmail.trim() || undefined,
        deliveryAddress: form.deliveryAddress.trim(),
        paymentMethod: form.paymentMethod,

        items: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),

        type:"RETAIL"
      };


      const order = await CreateOrder(orderPayload);

      console.log(`Order before payload`, orderPayload)

      // Clear cart only after successful order creation
      localStorage.removeItem("cart");
      setCart([]);

    //   Navigate to order confirmation
      navigate("/order-success", {
        state: {
          order,
        },
      });


    } catch (err) {
      console.error("Checkout error:", err);
      setError(
        handleAxiosError(err) ||
          "Unable to place your order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  if (fetchingProducts) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="animate-spin text-blue-700" size={32} />
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <ShoppingBag size={48} className="mb-4 text-gray-300" />

        <h2 className="text-2xl font-bold text-gray-900">
          Your cart is empty
        </h2>

        <p className="mt-2 text-gray-500">
          Add some products before proceeding to checkout.
        </p>

        <Button
          component={Link}
          to="/products"
          variant="contained"
          sx={{
            mt: 3,
            backgroundColor: "#14213D",
            "&:hover": { backgroundColor: "#1D4ED8" },
          }}
        >
          Browse Products
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Link
            to="/cart"
            className="mb-5 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Cart
          </Link>

          <h1 className="text-3xl font-bold text-gray-900">
            Checkout
          </h1>

          <p className="mt-2 text-gray-500">
            Complete your details to place your MachLuxe order.
          </p>
        </motion.div>

        <form onSubmit={HandleCheckout}>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 bg-white shadow-lg p-2">

            {/* Customer Details */}
      <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  className="space-y-7 lg:col-span-2"
>
  {/* Customer information */}
  <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
    <div className="mb-6 flex items-center gap-3">
      <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
        <User size={20} />
      </div>

      <div>
        <h2 className="font-bold text-gray-900">
          Customer Information
        </h2>
        <p className="text-sm text-gray-500">
          Enter your contact details.
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Full Name *
        </label>
        <input
          name="customerName"
          value={form.customerName}
          onChange={HandleChange}
          placeholder="Enter your full name"
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Phone Number *
        </label>
        <input
          name="customerPhone"
          value={form.customerPhone}
          onChange={HandleChange}
          placeholder="e.g. 0599873039"
          type="tel"
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
        />
      </div>

      <div className="sm:col-span-2">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Email Address (Optional)
        </label>
        <input
          name="customerEmail"
          value={form.customerEmail}
          onChange={HandleChange}
          placeholder="example@email.com"
          type="email"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
        />
      </div>
    </div>
  </section>

  {/* Delivery */}
  <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
    <div className="mb-6 flex items-center gap-3">
      <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
        <MapPin size={20} />
      </div>

      <div>
        <h2 className="font-bold text-gray-900">
          Delivery Information
        </h2>
        <p className="text-sm text-gray-500">
          Where should we deliver your order?
        </p>
      </div>
    </div>

    <label className="mb-2 block text-sm font-medium text-gray-700">
      Delivery Address *
    </label>

    <textarea
      name="deliveryAddress"
      value={form.deliveryAddress}
      onChange={HandleChange}
      placeholder="Enter your complete delivery address, city and nearby landmark..."
      rows={4}
      required
      className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
    />
  </section>

  {/* Payment Method */}
  <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
    <div className="mb-6 flex items-center gap-3">
      <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
        <CreditCard size={20} />
      </div>

      <div>
        <h2 className="font-bold text-gray-900">
          Payment Method
        </h2>
        <p className="text-sm text-gray-500">
          Choose how you want to pay.
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <button
        type="button"
        onClick={() =>
          setForm((prev) => ({
            ...prev,
            paymentMethod: "CASH_ON_DELIVERY",
          }))
        }
        className={`rounded-xl border p-5 text-left transition-all duration-200 ${
          form.paymentMethod === "CASH_ON_DELIVERY"
            ? "border-amber-500 bg-amber-50 ring-1 ring-amber-500"
            : "border-gray-200 hover:border-amber-400 hover:bg-amber-50/40"
        }`}
      >
        <Banknote size={25} className="mb-3 text-amber-600" />

        <p className="font-semibold text-gray-900">
          Cash on Delivery
        </p>

        <p className="mt-1 text-sm text-gray-500">
          Pay when your order arrives.
        </p>
      </button>

      <button
        type="button"
        onClick={() =>
          setForm((prev) => ({
            ...prev,
            paymentMethod: "ONLINE",
          }))
        }
        className={`rounded-xl border p-5 text-left transition-all duration-200 ${
          form.paymentMethod === "ONLINE"
            ? "border-amber-500 bg-amber-50 ring-1 ring-amber-500"
            : "border-gray-200 hover:border-amber-400 hover:bg-amber-50/40"
        }`}
      >
        <CreditCard size={25} className="mb-3 text-amber-600" />

        <p className="font-semibold text-gray-900">
          Online Payment
        </p>

        <p className="mt-1 text-sm text-gray-500">
          Pay electronically.
        </p>
      </button>
    </div>
  </section>
</motion.div>

            {/* Order Summary */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="h-fit rounded-2xl border border-gray-200 p-5 sm:p-7 lg:sticky lg:top-24"
            >
              <h2 className="mb-6 text-xl font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="mb-6 space-y-5  overflow-y-scroll h-100">
                {cartProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-4"
                  >
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                      <img
                        src={`${API_URL}${product.images?.[0]?.imageUrl || ""}`}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-gray-900">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Qty: {product.quantity}
                      </p>

                      <p className="mt-1 font-semibold text-blue-800">
                        GH₵
                        {(
                          Number(product.retailPrice) *
                          product.quantity
                        ).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-gray-200 pt-5">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Items ({totalItems})</span>
                  <span>GH₵{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Delivery</span>
                  <span>To be confirmed</span>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900">
                  <span>Subtotal</span>
                  <span>GH₵{subtotal.toFixed(2)}</span>
                </div>

                <p className="text-xs text-gray-500">
                  Delivery charges will be confirmed before dispatch.
                </p>
              </div>

              {error && (
                <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <Button
  type="submit"
  fullWidth
  variant="contained"
  disabled={loading || cartProducts.length === 0}
  sx={{
    mt: 4,
    py: 1.7,
    borderRadius: "10px",
    backgroundColor: "#000000",
    color: "#F59E0B",
    fontWeight: 700,
    textTransform: "none",
    boxShadow: "none",
    "&:hover": {
      backgroundColor: "#221e1e",
      color: "#FBBF24",
      boxShadow: "0 4px 12px rgba(245, 158, 11, 0.15)",
    },
    "&:disabled": {
      backgroundColor: "#9CA3AF",
      color: "#FFFFFF",
    },
  }}
>
  {loading ? (
    <span className="flex items-center gap-2">
      <Loader2 size={18} className="animate-spin" />
      Placing Order...
    </span>
  ) : (
    "Place Order"
  )}
</Button>

              <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
                <ShieldCheck size={16} className="text-green-600" />
                Your order details are securely submitted.
              </div>

              <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-500">
                <Truck size={16} />
                Delivery arrangements will be confirmed.
              </div>
            </motion.aside>

          </div>
        </form>
      </div>
    </div>
  );
}

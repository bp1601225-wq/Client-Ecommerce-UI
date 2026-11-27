
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";

import {
ArrowLeft,
ArrowRight,
Minus,
Plus,
ShoppingBag,
Trash2,
} from "lucide-react";

import { useProductStore } from "../../components/ZustandShare/ProductsZuts";
import type { CartType } from "../../GlobalTypes";

const API_URL = import.meta.env.VITE_API_URL;

function CartPage() {
const { Products, GetProducts } = useProductStore();

const [cart, setCart] = useState<CartType[]>(() => {
try {
const savedCart = localStorage.getItem("cart");
return savedCart ? JSON.parse(savedCart) : [];

} catch (error) {
console.error("Unable to load cart from localStorage:", error);
return [];
}
});
const [loading, setLoading] = useState(true);

// Load products after the saved cart has been restored.
useEffect(() => {
async function LoadProducts() {
try {
if (Products.length === 0) {
  await GetProducts();
}
} catch (error) {
console.error("Unable to load products:", error);
} finally {
setLoading(false);
}
}

LoadProducts();
}, []);

// The initial cart state already comes from storage, so this cannot overwrite
// a saved cart with an uninitialized empty array.
useEffect(() => {
localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

// Match cart items with actual products
const cartProducts = useMemo(() => {
return cart
.map((item) => {
const product = Products.find((p) => p.id === item.productId);

return product
  ? { ...product, quantity: item.quantity }
  : null;
})
.filter((product) => product !== null);
}, [cart, Products]);

// Update quantity
function UpdateQuantity(productId: string, amount: number) {
setCart((prevCart) =>
prevCart.map((item) =>
item.productId === productId
  ? {
      ...item,
      quantity: Math.max(1, item.quantity + amount),
    }
  : item
)
);
}

// Remove product
function RemoveProduct(productId: string) {
setCart((prevCart) =>
prevCart.filter((item) => item.productId !== productId)
);
}

// Cart totals
const totalItems = cart.reduce(
(total, item) => total + item.quantity,
0
);

const subtotal = cartProducts.reduce(
(total, product) =>
total + Number(product.retailPrice) * product.quantity,
0
);

// Loading screen
if (loading) {
return (
<div className="flex min-h-[70vh] flex-col items-center justify-center gap-3">
<ShoppingBag size={35} className="animate-pulse text-[#fd7e02]" />
<p className="text-sm text-gray-500">
  Loading your shopping bag...
</p>
</div>
);
}

return (
<motion.div
initial={{ opacity: 0, y: 15 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.45, ease: "easeOut" }}
className="min-h-screen bg-white px-5 py-10 text-black md:px-10"
>
<div className="mx-auto max-w-7xl">

{/* Header */}
<motion.div
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5 }}
  className="mb-10"
>
  <Link
    to="/products"
    className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#fd7e02]"
  >
    <ArrowLeft size={17} />
    Continue Shopping
  </Link>

  <div className="flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
        MachLuxe Collection
      </p>

      <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">
        Your Shopping Bag
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        Review your selected items before checkout.
      </p>
    </div>

    {cartProducts.length > 0 && (
      <span className="rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-[#fd7e02]">
        {totalItems} {totalItems === 1 ? "Item" : "Items"}
      </span>
    )}
  </div>
</motion.div>

{cartProducts.length === 0 ? (

  /* Empty Cart */
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4 }}
    className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-gray-50 px-5 text-center"
  >
    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
      <ShoppingBag size={35} className="text-[#fd7e02]" />
    </div>

    <h2 className="mt-5 text-xl font-bold">
      Your cart is empty
    </h2>

    <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
      You haven't added any products to your shopping bag yet.
      Explore our collection and find something you love.
    </p>

    <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
      <Button
        component={Link}
        to="/products"
        variant="contained"
        sx={{
          mt: 4,
          backgroundColor: "#fd7e02",
          color: "#000",
          textTransform: "none",
          fontWeight: 700,
          px: 4,
          py: 1.3,
          boxShadow: "none",
          "&:hover": {
            backgroundColor: "#e66e00",
            boxShadow: "none",
          },
        }}
      >
        Explore Products
      </Button>
    </motion.div>
  </motion.div>

) : (

  <div className="grid items-start gap-10 lg:grid-cols-3">

    {/* Cart Products */}
    <div className="space-y-5 lg:col-span-2">

      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <h2 className="font-bold">
          Cart Items
        </h2>

        <span className="text-sm text-gray-400">
          {cartProducts.length} Products
        </span>
      </div>

      <AnimatePresence mode="popLayout">
        <div className="p-1  h-100 overflow-y-scroll">

        {cartProducts.map((product, index) => (

          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{
              opacity: 0,
              x: 40,
              height: 0,
              marginBottom: 0,
            }}
            transition={{
              duration: 0.3,
              delay: index * 0.04,
              layout: { duration: 0.3 },
            }}
            className="flex gap-4 overflow-hidden border-b border-gray-100 pb-6"
          >

            {/* Product Image */}
            <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50 md:h-36 md:w-32">

              {product.images?.[0]?.imageUrl ? (
                <img
                  src={`${API_URL}${product.images[0].imageUrl}`}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <ShoppingBag size={30} className="text-gray-300" />
                </div>
              )}

            </div>

            {/* Product Details */}
            <div className="flex min-w-0 flex-1 flex-col justify-between">

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                  {product.sku}
                </p>

                <h3 className="mt-1 truncate text-sm font-bold md:text-base">
                  {product.name}
                </h3>

                <p className="mt-2 text-lg font-extrabold text-black">
                  GH₵{Number(product.retailPrice).toLocaleString("en-GH")}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 rounded-lg border border-gray-200 px-2 py-1.5">

                  <button
                    type="button"
                    onClick={() => UpdateQuantity(product.id, -1)}
                    className="p-1 text-gray-500 transition hover:text-[#fd7e02]"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>

                  <span className="min-w-5 text-center text-sm font-bold">
                    {product.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => UpdateQuantity(product.id, 1)}
                    className="p-1 text-gray-500 transition hover:text-[#fd7e02]"
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>

                </div>

                {/* Remove Product */}
                <button
                  type="button"
                  onClick={() => RemoveProduct(product.id)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-red-500 transition hover:text-red-700"
                >
                  <Trash2 size={15} />
                  Remove
                </button>

              </div>

            </div>

            {/* Item Total */}
            <div className="hidden text-right sm:block">
              <p className="text-xs text-gray-400">
                Item Total
              </p>

              <p className="mt-1 font-bold">
                GH₵{(
                  Number(product.retailPrice) * product.quantity
                ).toLocaleString("en-GH")}
              </p>
            </div>

          </motion.div>

        ))}
        </div>

      </AnimatePresence>

      {/* Continue Shopping */}
      <Link
        to="/products"
        className="inline-flex items-center gap-2 pt-3 text-sm font-bold text-gray-500 transition hover:text-[#fd7e02]"
      >
        <ArrowLeft size={16} />
        Continue Shopping
      </Link>

    </div>

    {/* Order Summary */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-24"
    >

      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
        MachLuxe
      </p>

      <h2 className="mt-2 text-xl font-extrabold">
        Order Summary
      </h2>

      <div className="mt-6 space-y-4 text-sm">

        <div className="flex justify-between text-gray-500">
          <span>Total Items</span>
          <span className="font-semibold text-black">
            {totalItems}
          </span>
        </div>

        <div className="flex justify-between text-gray-500">
          <span>Subtotal</span>
          <span className="font-semibold text-black">
            GH₵{subtotal.toLocaleString("en-GH")}
          </span>
        </div>

        <div className="flex justify-between text-gray-500">
          <span>Delivery</span>
          <span className="text-xs font-medium">
            Calculated at checkout
          </span>
        </div>

        <div className="border-t border-gray-100 pt-5">
          <div className="flex items-center justify-between text-base font-extrabold">
            <span>Total</span>

            <span className="text-lg text-[#fd7e02]">
              GH₵{subtotal.toLocaleString("en-GH")}
            </span>
          </div>

          <p className="mt-2 text-xs text-gray-400">
            Final delivery charges will be confirmed during checkout.
          </p>
        </div>

      </div>

      {/* Checkout Button */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <Button
          component={Link}
          to="/checkout"
          fullWidth
          variant="contained"
          endIcon={<ArrowRight size={17} />}
          sx={{
            mt: 5,
            py: 1.5,
            backgroundColor: "#fd7e02",
            color: "#000",
            fontWeight: 800,
            textTransform: "none",
            borderRadius: "9px",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#e66e00",
              boxShadow: "none",
            },
          }}
        >
          Proceed to Checkout
        </Button>
      </motion.div>

      <div className="mt-5 border-t border-gray-100 pt-4 text-center">
        <p className="text-xs leading-6 text-gray-400">
          Thank you for choosing MachLuxe.
          Your style, our priority.
        </p>
      </div>

    </motion.div>

  </div>

)}

</div>
</motion.div>
);
}

export default CartPage;

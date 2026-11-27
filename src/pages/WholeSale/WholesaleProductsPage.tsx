
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
Package,
} from "lucide-react";
      import { Button } from "@mui/material";
import { Link } from "react-router-dom";

import API from "../../components/configuration/API";
import logo from "../../../src/assets/logo.png";
import type { ProductType } from "../../GlobalTypes";
import { authClient } from "../../lib/auth-client";
import { useCartStore } from "../../components/ZustandShare/OrderCartZuts";
import { toast } from "sonner";

const currency = (value: number) =>
`GH₵${new Intl.NumberFormat("en-GH", {
minimumFractionDigits: 2,
maximumFractionDigits: 2,
}).format(value)}`;

export default function WholesaleProductsPage() {


const [products, setProducts] = useState<ProductType[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

  const { data: session } = authClient.useSession()
  const wholesaleCart = useCartStore((state) => state.WholesaleCart);
  const addWholesaleToCart = useCartStore((state) => state.AddWholesaleToCart);



// Fetch wholesale products
const FetchProducts = async () => {
try {
setLoading(true);
setError("");

const response = await API.get("/machluxe-products");

setProducts(response.data.data || []);
} catch (error: any) {
console.error("WHOLESALE PRODUCTS ERROR:", error);

setError(
error.response?.data?.message ||
"Unable to load wholesale products."
);
} finally {
setLoading(false);
}
};

useEffect(() => {
FetchProducts();
}, []);

// Get product image
const GetProductImage = (product: ProductType) => {
const image = product.images?.[0]?.imageUrl;

if (!image) return "/placeholder.png";

if (image.startsWith("http")) return image;

return `${API.defaults.baseURL?.replace(/\/$/, "")}${image.startsWith("/") ? "" : "/"}${image}`;
};



// Add product to wholesale cart
const handleAddToCart = (product: ProductType) => {
  if (!session?.user) {
    toast.error("Please log in to your wholesale account to add products to cart.");
    return;
  }

 const wholesalePrice = Number(product.wholesalePrice);
 if (!Number.isFinite(wholesalePrice)) {
   toast.error("This product does not have a valid wholesale price.");
   return;
 }

  try {
    addWholesaleToCart({
      productId: product.id,
      name: product.name,
      price: wholesalePrice,
      retailPrice: Number(product.retailPrice),
      image: GetProductImage(product),
      minimumOrderQuantity: Math.max(
        1,
        Math.floor(Number(product.minimumOrderQuantity) || 1)
      ),
    });
    toast.success(`${product.name} added to your wholesale cart.`);
  } catch (error) {
    console.error("Unable to add product to wholesale cart:", error);
    toast.error("Unable to add this product to your cart. Please try again.");
  }
};






return (
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.35 }}
className="min-h-screen  text-[#171717]"
>
<div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

{/* PAGE HEADER */}
<div className="mb-8">
<div className="mb-3 flex items-center gap-2">
<span className="h-[2px] w-7 bg-[#fd7e02]" />

<p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#fd7e02]">
  MachLuxe Business
</p>
</div>

<h1 className="text-3xl font-black tracking-tight sm:text-4xl">
Wholesale <span className="text-[#fd7e02]">Collection.</span>
</h1>

<p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
Discover our carefully selected products at exclusive wholesale
prices. Stock your business with confidence.
</p>
</div>

{/* PROMOTIONAL BANNER */}
<motion.section
initial={{ opacity: 0, scale: 0.98 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.5 }}
className="relative mb-9 overflow-hidden rounded-2xl bg-[#111111] px-6 py-8 sm:px-10 sm:py-10"
>
<div className="relative z-10 max-w-xl">
<span className="inline-flex rounded-full border border-[#fd7e02]/30 bg-[#fd7e02]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#fd7e02]">
  Exclusive wholesale pricing
</span>

<h2 className="mt-4 text-2xl font-black leading-tight text-white sm:text-3xl">
  Your business deserves
  <span className="text-[#fd7e02]"> better prices.</span>
</h2>

<p className="mt-3 text-sm leading-6 text-gray-400">
  Buy in bulk, enjoy competitive pricing and grow your business
  with MachLuxe.
</p>
</div>

<div className="pointer-events-none absolute -right-12 -top-28 h-80 w-80 rounded-full border-[45px] border-white/[0.04]" />

<div className="pointer-events-none absolute -bottom-36 right-48 h-72 w-72 rounded-full bg-[#fd7e02]/10 blur-3xl" />

<div className="pointer-events-none absolute bottom-7 right-10 hidden text-right sm:block">
<p className="text-5xl font-black text-white/10">ML</p>

<p className="mt-1 text-[9px] font-bold uppercase tracking-[0.3em] text-[#fd7e02]/60">
  Wholesale Collection
</p>
</div>
</motion.section>

{/* PRODUCT HEADING */}
<div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-4">
<div>
<h2 className="text-sm font-black">
  Available Products
</h2>

<p className="mt-1 text-xs text-gray-400">
  Explore our wholesale catalogue
</p>
</div>

<p className="text-xs font-semibold text-gray-400">
Wholesale Catalogue
</p>
</div>

{/* LOADING */}
{loading ? (
<div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
<img
  src={logo}
  alt="MachLuxe"
  className="h-14 w-14 animate-pulse object-contain"
/>

<p className="text-xs font-medium text-gray-500">
  Loading wholesale products...
</p>
</div>
) : error ? (
<div className="rounded-2xl border border-red-100 bg-white px-5 py-16 text-center">
<Package size={35} className="mx-auto text-red-300" />

<h3 className="mt-4 text-base font-bold">
  Unable to load products
</h3>

<p className="mt-2 text-sm text-gray-400">
  {error}
</p>

<button
  type="button"
  onClick={FetchProducts}
  className="mt-5 rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#fd7e02] hover:text-black"
>
  Try Again
</button>
</div>
) : products.length > 0 ? (

/* PRODUCT GRID */
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.35 }}
className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
>
{products.map((product, index) => {
  const isAdded = wholesaleCart.some(
    (item) => item.productId === product.id
  );
  const minimumOrderQuantity = Math.max(
    1,
    Math.floor(Number(product.minimumOrderQuantity) || 1)
  );

  const wholesale = Number(product.wholesalePrice);
  const retail = Number(product.retailPrice);

  const discount =
    retail > 0
      ? Math.round(((retail - wholesale) / retail) * 100)
      : 0;

  return (
    <motion.article
      key={product.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      whileHover={{ y: -5 }}
      className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-shadow duration-300 hover:shadow-lg hover:shadow-black/[0.04]"
    >
      {/* IMAGE */}
      <div className="relative h-64 overflow-hidden bg-[#f2f2f2]">
        <img
          src={GetProductImage(product)}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = "/placeholder.png";
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-md bg-[#111111] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-[#fd7e02]">
          Wholesale
        </span>

        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-md bg-[#fd7e02] px-2.5 py-1.5 text-[10px] font-black text-black">
            SAVE {discount}%
          </span>
        )}
      </div>

      {/* PRODUCT DETAILS */}
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#fd7e02]">
            {product.category}
          </span>

          <span className="text-[10px] font-semibold text-gray-400">
            {product.sku}
          </span>
        </div>

        <h3 className="min-h-10 text-sm font-bold leading-5 text-[#171717] transition group-hover:text-[#fd7e02]">
          {product.name}
        </h3>

        {/* PRICE */}
        <div className="mt-4 border-t border-gray-100 pt-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400">
            Wholesale Price
          </p>

          <div className="mt-1 flex items-end justify-between gap-2">
            <p className="text-xl font-black text-[#171717]">
              {currency(wholesale)}
            </p>

            <p className="pb-1 text-xs text-gray-400 line-through">
              {currency(retail)}
            </p>
          </div>
        </div>

        {/* DESCRIPTION */}
        {product.description && (
          <p className="mt-3 line-clamp-2 text-xs leading-5 text-gray-500">
            {product.description}
          </p>
        )}

        {minimumOrderQuantity > 1 && (
          <p className="mt-3 text-xs font-semibold text-gray-500">
            Minimum order: {minimumOrderQuantity}
          </p>
        )}

        {/* ADD TO WHOLESALE CART BUTTON */}

<Button
type="button"
onClick={() => handleAddToCart(product)}
variant="contained"
fullWidth
sx={{
mt: 2,
py: 1.2,
borderRadius: "10px",
backgroundColor: "#111111",
color: "#ffffff",
fontSize: "12px",
fontWeight: 700,
textTransform: "none",
boxShadow: "none",
"&:hover": {
backgroundColor: "#fd7e02",
color: "#111111",
boxShadow: "none",
},
}}
>
{isAdded ? "Added to Cart ✓" : "Add to Wholesale Cart"}
</Button>
{isAdded && (
  <Link
    to="/whole-sale-cart"
    className="mt-2 block text-center text-xs font-bold text-[#fd7e02] hover:text-[#111111]"
  >
    View Cart
  </Link>
)}
      </div>
    </motion.article>
  );
})}
</motion.div>
) : (

/* EMPTY STATE */
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center"
>
<Package size={35} className="mx-auto text-gray-300" />

<h3 className="mt-4 text-base font-bold">
  No products available
</h3>

<p className="mt-2 text-sm text-gray-400">
  Wholesale products will appear here when available.
</p>
</motion.div>
)}
</div>
</motion.div>
);
}

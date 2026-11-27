
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Package,
  ShieldCheck,
  Truck,
  Heart,
  Sparkles,
} from "lucide-react";
import { Button } from "@mui/material";

import API, {
  handleAxiosError,
} from "../../components/configuration/API";
import { inputStyle } from "../../utils/utils";

const API_URL = import.meta.env.VITE_API_URL;

interface ProductImage {
  id: string;
  imageUrl: string;
}

interface ProductDetails {
  id: string;
  name: string;
  category: string;
  description: string;
  sku: string;
  retailPrice: string | number;
  wholesalePrice: string | number;
  images: ProductImage[];
}

function PreviewProductsDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [details, setDetails] = useState<ProductDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);
  const [saved, setSaved]   = useState(false);

//  const [inputQuantity, setInputQuantity] = useState<number>()


  async function LoadProductDetails() {
    try {
      setLoading(true);

      const response = await API.get(
        `/machluxe-products/${productId}`
      );

      const productData = response.data.data;

      const product = Array.isArray(productData)
        ? productData[0]
        : productData;

      setDetails(product || null);
    } catch (error) {
      handleAxiosError(error);
      setDetails(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (productId) {
      LoadProductDetails();
    }
  }, [productId]);

  useEffect(() => {
    setImageError(false);
    setQuantity(1);
    setSaved(false);
  }, [productId]);

  if (loading) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center gap-5 bg-white">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#fff3e8]">
          <ShoppingBag size={28} className="text-[#fd7e02]" />
          <span className="absolute inset-0 animate-ping rounded-full border border-[#fd7e02]/30" />
        </div>

        <div className="text-center">
          <h2 className="font-bold tracking-wide">MACHLUXE</h2>
          <p className="mt-2 text-sm text-gray-400">
            Finding something special for you...
          </p>
        </div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <Package size={50} className="text-gray-300" />
        <h2 className="text-xl font-bold">Product not found</h2>
        <p className="text-sm text-gray-500">
          This product may no longer be available.
        </p>
        <Button onClick={() => navigate("/products")}>
          Explore products
        </Button>
      </div>
    );
  }

  const imageUrl = details.images?.[0]?.imageUrl;
  const price = Number(details.retailPrice);

  return (
    <div className="min-h-screen bg-white text-[#171717]">

      {/* Top Shopping Message */}
      <div className="bg-[#111] px-4 py-3 text-center text-xs font-medium tracking-wide text-white">
        <span className="text-[#fd7e02]">MACHLUXE</span>
        {" "}— Style that speaks before you do.
      </div>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">

        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => navigate("/products")}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#fd7e02]"
          >
            <ArrowLeft size={17} />
            Continue shopping
          </button>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Home</span>
            <span>/</span>
            <span>Products</span>
            <span>/</span>
            <span className="font-semibold text-black">
              {details.category}
            </span>
          </div>
        </div>

        {/* Product Section */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Image Section */}
          <div>
            <div className="group relative overflow-hidden rounded-2xl bg-[#f7f7f7]">

              <div className="absolute left-5 top-5 z-10 rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-black shadow-sm">
                {details.category}
              </div>

              <button
                onClick={() => setSaved(!saved)}
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
                aria-label="Save product"
              >
                <Heart
                  size={19}
                  className={
                    saved
                      ? "fill-[#fd7e02] text-[#fd7e02]"
                      : "text-gray-600"
                  }
                />
              </button>

              {imageUrl && !imageError ? (
                <img
                  src={`${API_URL}${imageUrl}`}
                  alt={details.name}
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[550px] lg:h-[620px]"
                />
              ) : (
                <div className="flex h-[420px] flex-col items-center justify-center gap-3 sm:h-[550px] lg:h-[620px]">
                  <ShoppingBag size={60} className="text-gray-300" />
                  <p className="text-sm text-gray-400">
                    Product image unavailable
                  </p>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
              <Sparkles size={15} className="text-[#fd7e02]" />
              Discover your next favourite from MachLuxe
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">

            <div className="mb-5 flex items-center gap-2">
              <span className="h-[2px] w-8 bg-[#fd7e02]" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#fd7e02]">
                The MachLuxe Collection
              </p>
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-[#111] md:text-5xl">
              {details.name}
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-500 md:text-base">
              The right accessory does more than complete an outfit.
              It expresses your style, adds confidence, and makes every
              appearance memorable. Discover this piece from MachLuxe
              and make it part of your collection.
            </p>

            {/* Price */}
            <div className="mt-8 border-y border-gray-100 py-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Your price
              </p>

              <div className="mt-2 flex flex-wrap items-end gap-3">
                <h2 className="text-4xl font-extrabold text-[#111]">
                  GH₵{price.toLocaleString("en-GH")}
                </h2>

                <span className="mb-1 rounded-md bg-[#fff3e8] px-3 py-1 text-xs font-bold text-[#fd7e02]">
                  Available for purchase
                </span>
              </div>
            </div>

            {/* Product Information */}
            <div className="mt-7 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <span className="text-sm text-gray-500">
                  Category
                </span>
                <span className="text-sm font-semibold">
                  {details.category}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <span className="text-sm text-gray-500">
                  Product code
                </span>
                <span className="text-sm font-semibold">
                  {details.sku}
                </span>
              </div>
            </div>

            {/* Quantity */}

            <span>
            </span>

            {/* Total */}
            <div className="mt-6 flex items-center justify-between rounded-xl bg-[#f8f8f8] p-4">
              <span className="text-sm font-medium text-gray-500">
                Estimated total
              </span>
              <span className="text-xl font-extrabold">




                GH₵{(price * quantity).toLocaleString("en-GH")}
              
              
              
              </span>
            </div>

            {/* Add to Cart */}
            <Button
              fullWidth
              variant="contained"
              startIcon={<ShoppingBag size={19} />}
              onClick={() => {
                console.log("Add to cart:", details, quantity);
              }}
              sx={{
                mt: 4,
                py: 1.8,
                backgroundColor: "#fd7e02",
                color: "#111",
                fontSize: "15px",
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
              Add to Shopping Bag
            </Button>

            <p className="mt-3 text-center text-xs text-gray-400">
              A great choice starts with MachLuxe.
            </p>

            {/* Shopping Benefits */}
            <div className="mt-9 grid grid-cols-2 gap-4 border-t border-gray-100 pt-7">
              <div className="flex items-start gap-3">
                <Truck
                  size={21}
                  className="shrink-0 text-[#fd7e02]"
                />
                <div>
                  <p className="text-xs font-bold">Delivery</p>
                  <p className="mt-1 text-[11px] leading-5 text-gray-400">
                    Delivery arrangements available at checkout.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={21}
                  className="shrink-0 text-[#fd7e02]"
                />
                <div>
                  <p className="text-xs font-bold">Shop with confidence</p>
                  <p className="mt-1 text-[11px] leading-5 text-gray-400">
                    Review our shopping policies before ordering.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Brand Section */}
        <section className="mt-20 overflow-hidden rounded-2xl bg-[#111] px-6 py-12 text-center md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#fd7e02]">
            More than just fashion
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Your style. Your statement. <span className="text-[#fd7e02]">Your MachLuxe.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
            Find pieces that complement your personality and make
            everyday style feel special. Explore more of what MachLuxe
            has to offer.
          </p>

          <Button
            onClick={() => navigate("/products")}
            endIcon={<ArrowLeft size={16} className="rotate-180" />}
            sx={{
              mt: 4,
              px: 4,
              py: 1.4,
              backgroundColor: "#fd7e02",
              color: "#111",
              fontWeight: 800,
              textTransform: "none",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#e66e00",
              },
            }}
          >
            Explore more products
          </Button>
        </section>

      </main>
    </div>
  );
}

export default PreviewProductsDetails;

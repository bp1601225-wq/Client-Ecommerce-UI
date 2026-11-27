
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ShoppingBag,
  ShoppingBagIcon,
  Plus,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@mui/material'

import { useProductStore } from '../../components/ZustandShare/ProductsZuts'
import { handleAxiosError } from '../../components/configuration/API'
import { type CartType, type ProductType } from '../../GlobalTypes'

const API_URL = import.meta.env.VITE_API_URL

function ProductsListPage() {

  // Product Store
  const { GetProducts, Products } = useProductStore()

  // Loading starts immediately, but the page itself remains visible
  const [loading, setLoading] = useState<boolean>(Products.length === 0)

  // Cart State
  const [cart, setCart] = useState<CartType[]>(() => {
    try {
      const savedCart = localStorage.getItem('cart')
      return savedCart ? JSON.parse(savedCart) : []
    } catch {
      return []
    }
  })

  // Cart Count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  // Save Cart
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  // Add Product to Cart
  function AddToCart(product: ProductType) {

    setCart((prevCart) => {

      const matchingItem = prevCart.find(
        (item) => item.productId === product.id
      )

      return matchingItem
        ? prevCart.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prevCart, { productId: product.id, quantity: 1 }]
    })
  }

  // Fetch Products
  async function LoadAllProducts() {

    try {
      setLoading(true)
      await GetProducts()
    } catch (error) {
      handleAxiosError(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    LoadAllProducts()
  }, [])

  // Product Skeleton
  function ProductSkeleton() {
    return (
      <div className="animate-pulse">

        <div className="aspect-[4/4.8] rounded-xl bg-[#f1f1ef]" />

        <div className="space-y-3 pt-4">
          <div className="h-2 w-16 rounded bg-gray-200" />
          <div className="h-4 w-3/4 rounded bg-gray-200" />
          <div className="h-5 w-24 rounded bg-gray-200" />
          <div className="h-10 w-full rounded-md bg-gray-200" />
        </div>

      </div>
    )
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#111111]">

      {/* =================================
          HERO SECTION
      ================================= */}

      <section className="mx-auto max-w-[1500px] px-4 pt-5 md:px-10 md:pt-8">

        <div className="relative overflow-hidden rounded-2xl bg-[#101010]">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />

          <div className="pointer-events-none absolute -right-16 -top-16 h-[370px] w-[370px] rounded-full border border-white/[0.06]" />

          <div className="pointer-events-none absolute bottom-[-150px] right-[20%] h-[300px] w-[300px] rounded-full bg-[#fd7e02]/[0.06] blur-3xl" />

          <div className="relative grid min-h-[420px] items-center gap-10 px-7 py-14 md:grid-cols-2 md:px-14 md:py-20 lg:px-20">

            <div>

              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#fd7e02]" />

                <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#fd7e02]">
                  Discover MachLuxe
                </p>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="max-w-xl text-[43px] font-semibold leading-[1.1] tracking-tight text-white md:text-[60px] lg:text-[70px]"
              >
                Your style.
                <br />

                <span className="font-serif font-normal italic text-[#fd7e02]">
                  Your statement.
                </span>
              </motion.h1>

              <p className="mt-7 max-w-md text-sm leading-7 text-gray-400 md:text-base">
                Discover a collection of stylish shoes and bags
                selected to complement your individuality.
                Because every detail matters.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">

                <Button
                  component={Link}
                  to="/categories"
                  variant="contained"
                  endIcon={<ArrowRight size={16} />}
                  sx={{
                    backgroundColor: '#fd7e02',
                    color: '#111',
                    textTransform: 'none',
                    borderRadius: '5px',
                    px: 3.5,
                    py: 1.5,
                    fontWeight: 800,
                    boxShadow: 'none',
                    '&:hover': {
                      backgroundColor: '#fff',
                      boxShadow: 'none',
                    },
                  }}
                >
                  Explore Collection
                </Button>

                <Link
                  to="/about"
                  className="text-xs font-semibold text-gray-400 transition hover:text-white"
                >
                  About MachLuxe →
                </Link>

              </div>

            </div>

            {/* Hero right side */}
            <div className="hidden md:flex md:justify-end">

              <div className="relative flex h-[290px] w-[290px] items-center justify-center rounded-full border border-white/10 lg:h-[350px] lg:w-[350px]">

                <div className="absolute inset-5 rounded-full border border-white/[0.08]" />

                <div className="absolute inset-12 rounded-full border border-white/[0.08]" />

                <div className="relative text-center">

                  <Sparkles
                    size={30}
                    strokeWidth={1}
                    className="mx-auto mb-5 text-[#fd7e02]"
                  />

                  <p className="font-serif text-5xl italic text-white lg:text-6xl">
                    ML.
                  </p>

                  <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.4em] text-gray-500">
                    The Art of Style
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Bottom hero details */}
          <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-7 py-5 md:px-14 lg:px-20">

            <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-gray-500">
              Shoes &nbsp; / &nbsp; Bags &nbsp; / &nbsp; Lifestyle
            </p>

            <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#fd7e02]">
              Elevate Your Everyday
            </p>

          </div>

        </div>

      </section>

      {/* =================================
          COLLECTION INTRODUCTION
      ================================= */}

      <section className="mx-auto max-w-[1500px] px-4 pb-8 pt-16 md:px-10 md:pt-24">

        <div className="flex flex-col justify-between gap-5 border-b border-gray-100 pb-7 md:flex-row md:items-end">

          <div>

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#fd7e02]">
              Carefully Selected
            </p>

            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Explore Our Collection
              <span className="text-[#fd7e02]">.</span>
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Find something that speaks your style.
            </p>

          </div>

          <div className="flex items-center justify-between gap-6">

            <span className="text-xs font-medium uppercase tracking-widest text-gray-400">

              {loading ? 'Discovering collection...' : `${Products.length} Products`}

            </span>

            <Link
              to="/categories"
              className="flex items-center gap-2 text-xs font-bold transition hover:text-[#fd7e02]"
            >
              Categories
              <ArrowRight size={15} />
            </Link>

          </div>

        </div>

      </section>

      {/* =================================
          PRODUCTS GRID
      ================================= */}

      <section className="mx-auto max-w-[1500px] px-4 pb-28 md:px-10">

        {loading ? (

          /* Skeletons while API loads */
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-2 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">

            {Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}

          </div>

        ) : Products.length > 0 ? (

          /* Actual Products */
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">

            {Products.map((product: ProductType, index: number) => (

              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: (index % 4) * 0.06,
                }}
                className="group min-w-0"
              >

                {/* Product Image */}
                <Link
                  to={`/products/${product.id}`}
                  className="relative block overflow-hidden rounded-xl bg-[#f5f4f1]"
                >

                  <div className="aspect-[4/4.8] overflow-hidden">

                    {product.images?.[0]?.imageUrl ? (

                      <img
                        src={`${API_URL}${product.images[0].imageUrl}`}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />

                    ) : (

                      <div className="flex h-full items-center justify-center">
                        <ShoppingBag
                          size={42}
                          strokeWidth={1}
                          className="text-gray-300"
                        />
                      </div>

                    )}

                  </div>

                  {/* Category */}
                  <span className="absolute left-3 top-3 rounded-sm bg-white/95 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-black">
                    {product.category}
                  </span>

                  {/* Image hover effect */}
                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-black/80 py-3 text-center text-[9px] font-bold uppercase tracking-[0.2em] text-white transition duration-300 group-hover:translate-y-0">
                    Discover Product
                  </div>

                </Link>

                {/* Product Details */}
                <div className="pt-4">

                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                    {product.sku}
                  </p>

                  <Link to={`/products/${product.id}`}>
                    <h3 className="mt-2 truncate text-sm font-semibold text-black transition hover:text-[#fd7e02] md:text-base">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-3 flex items-center justify-between gap-2">

                    <div>

                      <p className="text-[9px] font-medium uppercase tracking-widest text-gray-400">
                        Price
                      </p>

                      <p className="mt-1 text-base font-extrabold tracking-tight md:text-lg">
                        GH₵{Number(product.retailPrice).toLocaleString('en-GH')}
                      </p>

                    </div>

                    {/* Quick Add */}
                    <button
                      type="button"
                      onClick={() => AddToCart(product)}
                      aria-label={`Add ${product.name} to cart`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white transition duration-300 hover:border-[#fd7e02] hover:bg-[#fd7e02]"
                    >
                      <Plus size={17} />
                    </button>

                  </div>

                  <Button
                    component={Link}
                    to={`/products/${product.id}`}
                    fullWidth
                    variant="outlined"
                    sx={{
                      mt: 2,
                      borderColor: '#e5e5e5',
                      color: '#111',
                      borderRadius: '5px',
                      textTransform: 'none',
                      fontWeight: 700,
                      fontSize: '11px',
                      py: 1.1,
                      '&:hover': {
                        borderColor: '#111',
                        backgroundColor: '#111',
                        color: '#fff',
                      },
                    }}
                  >
                    View Details
                  </Button>

                </div>

              </motion.article>

            ))}

          </div>

        ) : (

          /* Empty State */
          <div className="flex flex-col items-center justify-center py-28 text-center">

            <ShoppingBag
              size={45}
              strokeWidth={1}
              className="text-gray-300"
            />

            <h3 className="mt-5 text-xl font-semibold">
              Our collection is getting ready.
            </h3>

            <p className="mt-3 text-sm text-gray-500">
              Please check back soon for our latest products.
            </p>

            <Button
              component={Link}
              to="/categories"
              sx={{
                mt: 3,
                color: '#fd7e02',
                textTransform: 'none',
                fontWeight: 700,
              }}
              endIcon={<ArrowRight size={16} />}
            >
              Explore Categories
            </Button>

          </div>

        )}

      </section>

      {/* =================================
          FLOATING SHOPPING BAG
      ================================= */}

      <motion.div
        initial={{ opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed bottom-6 right-4 z-50 md:bottom-8 md:right-8"
      >

        <Link
          to="/cart"
          className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-xl transition hover:border-[#fd7e02] md:px-5"
        >

          <div className="relative flex h-11 w-11 items-center justify-center rounded-lg bg-[#111] text-[#fd7e02]">

            <ShoppingBagIcon size={20} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#fd7e02] px-1 text-[10px] font-bold text-black">
                {cartCount}
              </span>
            )}

          </div>

          <div>

            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400">
              Shopping Bag
            </p>

            <p className="mt-1 text-sm font-bold text-black">
              {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
            </p>

          </div>

          <ArrowRight size={16} className="ml-2 text-gray-400" />

        </Link>

      </motion.div>

    </main>
  )
}

export default ProductsListPage

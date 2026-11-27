
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headphones,
  Sparkles,
} from "lucide-react";
import Testimonials from "../Testimonials/Testimonial";
import logo from "../../assets/logo.png"

const categories = [
  {
    name: "Shoes",
    description: "Find your perfect pair",
    number: "01",
  },
  {
    name: "Bags",
    description: "Carry your style with confidence",
    number: "02",
  },
  {
    name: "New Arrivals",
    description: "Discover what's new",
    number: "03",
  },
  {
    name: "Best Sellers",
    description: "Customer favourites",
    number: "04",
  },
];

const featuredProducts = [
  {
    name: "Classic Sneakers",
    category: "Shoes",
    description: "Everyday style. Effortless comfort.",
    label: "CUSTOMER FAVOURITE",
  },
  {
    name: "Premium Leather Shoes",
    category: "Shoes",
    description: "A refined look for every occasion.",
    label: "FEATURED",
  },
  {
    name: "Everyday Handbag",
    category: "Bags",
    description: "Practical elegance for everyday use.",
    label: "POPULAR PICK",
  },
  {
    name: "Classic Shoulder Bag",
    category: "Bags",
    description: "A timeless addition to your collection.",
    label: "NEW SELECTION",
  },
];

const benefits = [
  {
    icon: Truck,
    title: "Convenient Delivery",
    description: "Delivery arrangements across Ghana.",
  },
  {
    icon: ShieldCheck,
    title: "Shopping Confidence",
    description: "A smooth and reliable shopping experience.",
  },
  {
    icon: ShoppingBag,
    title: "Quality Selection",
    description: "Shoes and bags worth choosing.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "We're here to help when you need us.",
  },
];

const buttonStyle = {
  backgroundColor: "#111111",
  color: "#fd7e02",
  textTransform: "none" as const,
  fontWeight: 700,
  borderRadius: "8px",
  px: 3.5,
  py: 1.5,
  boxShadow: "none",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "#fd7e02",
    color: "#111111",
    boxShadow: "none",
  },
};

function Home() {
  return (
    <div className="overflow-hidden bg-white text-[#171717]">

      {/* HERO */}
  {/* HERO */}
<section className="mx-auto max-w-[1440px] px-5 pt-8 md:px-10 md:pt-14">
  <div className="relative grid min-h-[560px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#fff7ed] via-[#fffaf5] to-[#f1f1f1] md:grid-cols-2 md:items-center">

    {/* BACKGROUND DECORATION */}
    <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-[#fd7e02]/10 blur-3xl" />
    <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-orange-200/20 blur-3xl" />

    {/* HERO CONTENT */}
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 px-7 py-16 md:px-14 md:py-20"
    >
      <div className="flex items-center gap-2">
        <Sparkles size={15} className="text-[#fd7e02]" />

        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
          Welcome to MachLuxe
        </span>
      </div>

      <h1 className="mt-8 text-5xl font-black leading-[1.08] tracking-tight text-black md:text-6xl lg:text-7xl">
        Style that
        <br />
        <span className="text-[#fd7e02]">
          speaks for you.
        </span>
      </h1>

      <p className="mt-7 max-w-lg text-sm leading-7 text-slate-600 md:text-base">
        Discover shoes and bags that bring together style,
        confidence and everyday comfort. Find pieces that
        make every step and every moment count.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-5">
        <Button
          component={Link}
          to="/products"
          variant="contained"
          endIcon={<ArrowUpRight size={17} />}
          sx={buttonStyle}
        >
          Explore Collection
        </Button>

        <Link
          to="/categories"
          className="flex items-center gap-2 text-sm font-bold text-black transition hover:text-[#fd7e02]"
        >
          Browse categories
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mt-12 flex flex-wrap gap-8 border-t border-black/10 pt-7">
        <div>
          <p className="text-lg font-black text-black">Shoes</p>
          <p className="mt-1 text-xs text-slate-500">Step out in style</p>
        </div>

        <div className="h-10 w-px bg-black/10" />

        <div>
          <p className="text-lg font-black text-black">Bags</p>
          <p className="mt-1 text-xs text-slate-500">Carry your confidence</p>
        </div>

        <div className="h-10 w-px bg-black/10" />

        <div>
          <p className="text-lg font-black text-black">MachLuxe</p>
          <p className="mt-1 text-xs text-slate-500">Your style destination</p>
        </div>
      </div>
    </motion.div>

    {/* FLOATING PRODUCT IMAGE */}
    <div className="relative flex min-h-[340px] items-center justify-center md:min-h-[560px]">

      {/* IMAGE BACKGROUND CIRCLE */}
      <div className="absolute h-64 w-64 rounded-full border border-[#fd7e02]/20 md:h-96 md:w-96" />

      <div className="absolute h-52 w-52 rounded-full bg-[#fd7e02]/10 blur-2xl md:h-80 md:w-80" />

      {/* PRODUCT IMAGE */}
      <motion.img
        src={logo}
        alt="Featured MachLuxe sneaker"
        initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
        animate={{
          opacity: 1,
          scale: 1,
          rotate: [0, 5, -5, 0],
          y: [0, -18, 0],
        }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 0.8 },
          rotate: {
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          },
          y: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="relative z-10 w-[85%] max-w-[430px] object-contain drop-shadow-2xl"
      />

      {/* FLOATING LABEL */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-12 right-5 z-20 rounded-xl border border-white/70 bg-white/90 px-5 py-3 shadow-xl backdrop-blur-md md:bottom-20 md:right-12"
      >
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#fd7e02]">
          Discover your style
        </p>
        <p className="mt-1 text-sm font-extrabold text-black">
          Made to stand out.
        </p>
      </motion.div>

    </div>
  </div>
</section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 border-b border-slate-200 pb-12 md:grid-cols-4">
          {benefits.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex items-start gap-3"
            >
              <item.icon
                size={22}
                className="mt-1 shrink-0 text-[#fd7e02]"
              />

              <div>
                <h3 className="text-sm font-bold text-black">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
    {/* CATEGORIES */}
<section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20">

  {/* SECTION HEADING */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-10 flex items-end justify-between"
  >
    <div>
      <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
        <Sparkles size={14} />
        Find your style
      </p>

      <h2 className="mt-3 text-3xl font-black tracking-tight text-black md:text-4xl">
        Explore our collections
      </h2>

      <p className="mt-3 text-sm text-slate-500">
        The right style starts with the right choice.
      </p>
    </div>

    <Link
      to="/categories"
      className="hidden items-center gap-2 text-sm font-bold text-black transition hover:text-[#fd7e02] sm:flex"
    >
      All categories
      <ArrowRight size={16} />
    </Link>
  </motion.div>

  {/* CATEGORY CARDS */}
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">

    {categories.map((category, index) => (
      <motion.div
        key={category.name}
        initial={{ opacity: 0, y: 35, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.6,
          delay: index * 0.12,
          ease: "easeOut",
        }}
      >
        <Link
          to="/categories"
          className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-orange-100 bg-gradient-to-br from-[#fff7ed] via-white to-[#f8fafc] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#fd7e02]/50 hover:shadow-[0_18px_45px_rgba(253,126,2,0.12)]"
        >

          {/* DECORATIVE GLOW */}
          <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#fd7e02]/10 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-[#fd7e02]/20" />

          <div className="pointer-events-none absolute -bottom-16 -left-12 h-36 w-36 rounded-full border border-[#fd7e02]/10 transition-transform duration-700 group-hover:scale-150" />

          {/* TOP CONTENT */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-black tracking-[0.2em] text-[#fd7e02]">
              {category.number}
            </span>

            <motion.span
              whileHover={{ rotate: 45 }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 bg-white/80 text-black shadow-sm transition-colors duration-300 group-hover:border-[#fd7e02] group-hover:bg-[#fd7e02]"
            >
              <ArrowUpRight size={19} />
            </motion.span>
          </div>

          {/* CATEGORY DETAILS */}
          <div className="relative z-10">
            <h3 className="text-2xl font-black tracking-tight text-black transition-colors duration-300 group-hover:text-[#fd7e02]">
              {category.name}
            </h3>

            <p className="mt-2 text-xs font-medium text-slate-500">
              {category.description}
            </p>

            <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#fd7e02]">
              Explore collection
              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </div>
          </div>

          {/* BOTTOM GRADIENT LINE */}
          <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#fd7e02] to-orange-200 transition-all duration-500 group-hover:w-full" />

        </Link>
      </motion.div>
    ))}

  </div>

  {/* MOBILE LINK */}
  <div className="mt-7 sm:hidden">
    <Link
      to="/categories"
      className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-bold text-black transition hover:border-[#fd7e02] hover:text-[#fd7e02]"
    >
      Explore all categories
      <ArrowRight size={16} />
    </Link>
  </div>

</section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-[#fafafa] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">

          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
                Handpicked for you
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-black md:text-4xl">
                Featured products
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Explore some of the styles worth discovering.
              </p>
            </div>

            <Link
              to="/products"
              className="flex items-center gap-2 text-sm font-bold text-black transition hover:text-[#fd7e02]"
            >
              View all products
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Link
                  to="/products"
                  className="group flex flex-wrap items-center justify-between gap-5 py-7 transition"
                >
                  <div className="flex min-w-0 items-center gap-5">
                    <span className="hidden text-sm font-bold text-slate-300 sm:block">
                      0{index + 1}
                    </span>

                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#fd7e02]">
                        {product.label}
                      </span>

                      <h3 className="mt-1 text-lg font-extrabold text-black transition group-hover:text-[#fd7e02] md:text-xl">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="hidden text-xs font-semibold text-slate-400 sm:block">
                      {product.category}
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-black transition group-hover:border-[#fd7e02] group-hover:bg-[#fd7e02]">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-black transition hover:text-[#fd7e02]"
            >
              Discover the full collection
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* PROMOTIONAL SECTION */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20">
        <div className="relative overflow-hidden rounded-2xl bg-[#111111] px-7 py-14 md:px-16 md:py-20">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-14 h-60 w-60 rounded-full border border-[#fd7e02]/20" />

          <div className="relative z-10 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
              Your style. Your choice.
            </p>

            <h2 className="mt-5 text-3xl font-black leading-tight text-white md:text-5xl">
              Make every step
              <span className="block text-[#fd7e02]">
                a statement.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400">
              Find your next favourite shoes and bags.
              Explore the MachLuxe collection and discover
              something that feels like you.
            </p>

            <div className="mt-8">
              <Button
                component={Link}
                to="/products"
                variant="contained"
                endIcon={<ArrowUpRight size={17} />}
                sx={{
                  ...buttonStyle,
                  backgroundColor: "#fd7e02",
                  color: "#111111",
                  "&:hover": {
                    backgroundColor: "#ffffff",
                    color: "#111111",
                  },
                }}
              >
                Shop MachLuxe
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;

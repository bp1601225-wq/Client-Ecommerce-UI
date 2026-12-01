import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headphones,
  Sparkles,
  Star,
} from "lucide-react";

import Testimonials from "../Testimonials/Testimonial";
import logo from "../../assets/logo.png";

const categories = [
  {
    name: "Shoes",
    description: "Find your perfect pair.",
    number: "01",
    tag: "STEP INTO STYLE",
  },
  {
    name: "Bags",
    description: "Carry your style with confidence.",
    number: "02",
    tag: "EVERYDAY ELEGANCE",
  },
  {
    name: "New Arrivals",
    description: "Discover the latest additions.",
    number: "03",
    tag: "JUST ARRIVED",
  },
  {
    name: "Best Sellers",
    description: "Explore customer favourites.",
    number: "04",
    tag: "MOST LOVED",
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
    title: "Shop with Confidence",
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

// const buttonStyle = {
//   backgroundColor: "#111111",
//   color: "#ffffff",
//   textTransform: "none" as const,
//   fontWeight: 700,
//   fontSize: "13px",
//   borderRadius: "9px",
//   px: 3.5,
//   py: 1.5,
//   boxShadow: "none",
//   transition: "all 0.3s ease",
//   "&:hover": {
//     backgroundColor: "#fd7e02",
//     color: "#111111",
//     boxShadow: "none",
//   },
// };

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

function Home() {
  return (
    <main className="overflow-hidden  text-[#171717]">

      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-4 pt-5 sm:px-7 md:px-10 md:pt-9">

        <div className="relative grid min-h-[570px] overflow-hidden rounded-[22px] bg-[#f8f6f2] md:grid-cols-2 md:items-center lg:min-h-[640px]">

          {/* Background decoration */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-orange-200/30 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[350px] w-[350px] rounded-full bg-amber-100/60 blur-[90px]" />

          {/* Hero content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 px-6 py-16 sm:px-10 md:px-12 lg:px-16 lg:py-24"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200/70 bg-white/70 px-3.5 py-2">
              <Sparkles size={13} className="text-[#fd7e02]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a85400]">
                Welcome to MachLuxe
              </span>
            </div>

            <h1 className="mt-8 max-w-xl text-[45px] font-black leading-[1.04] tracking-[-0.055em] text-[#111111] sm:text-6xl lg:text-[76px]">
              Elevate your
              <span className="block text-[#fd7e02]">
                everyday.
              </span>
            </h1>

            <p className="mt-7 max-w-md text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Discover shoes and bags that bring together style,
              confidence and everyday comfort. Find pieces that
              complement your lifestyle and make every moment count.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
         <Link
  to="/products"
  className="group inline-flex items-center gap-3 rounded-lg bg-amber-500 px-6 py-4 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#fd7e02] hover:text-black hover:shadow-lg"
>
  Explore Collection
  <ArrowUpRight
    size={17}
    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  />
</Link>

              <Link
                to="/categories"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#222] transition hover:text-[#fd7e02]"
              >
                Discover categories
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-black/10 pt-7">
              <div>
                <p className="text-lg font-black tracking-tight text-black">
                  Shoes
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Step out in style
                </p>
              </div>

              <div className="h-9 w-px bg-black/10" />

              <div>
                <p className="text-lg font-black tracking-tight text-black">
                  Bags
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Carry your confidence
                </p>
              </div>

              <div className="h-9 w-px bg-black/10" />

              <div>
                <p className="text-lg font-black tracking-tight text-black">
                  MachLuxe
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Your style destination
                </p>
              </div>
            </div>
          </motion.div>

          {/* Hero visual */}
          <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden md:min-h-[570px] lg:min-h-[640px]">

            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative flex h-[290px] w-[290px] items-center justify-center rounded-full border border-[#fd7e02]/20 bg-white/40 sm:h-[390px] sm:w-[390px] lg:h-[440px] lg:w-[440px]"
            >
              <div className="absolute inset-5 rounded-full border border-dashed border-[#fd7e02]/25" />

              <div className="absolute inset-12 rounded-full bg-gradient-to-br from-orange-100/80 via-white to-amber-50 shadow-[0_20px_80px_rgba(253,126,2,0.12)]" />

              <motion.img
                src={logo}
                alt="MachLuxe brand"
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 w-[65%] max-w-[270px] object-contain drop-shadow-xl"
              />

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0"
              >
                <span className="absolute right-12 top-9 h-3 w-3 rounded-full bg-[#fd7e02] shadow-[0_0_20px_rgba(253,126,2,0.6)]" />
                <span className="absolute bottom-14 left-5 h-2 w-2 rounded-full bg-black/60" />
              </motion.div>
            </motion.div>

            {/* Floating label */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-10 right-4 z-20 rounded-xl border border-white bg-white/90 px-5 py-4 shadow-[0_15px_45px_rgba(0,0,0,0.08)] backdrop-blur-md sm:right-10"
            >
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
                The MachLuxe edit
              </p>
              <p className="mt-1 text-sm font-extrabold text-black">
                Style meets confidence.
              </p>
            </motion.div>

            <span className="absolute left-5 top-8 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 sm:left-12">
              EST. FOR EVERYDAY STYLE
            </span>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-x-7 gap-y-9 md:grid-cols-4"
        >
          {benefits.map((item) => (
            <motion.div
              variants={reveal}
              key={item.title}
              transition={{ duration: 0.5 }}
              className="group flex items-start gap-3"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#fd7e02] transition duration-300 group-hover:bg-[#fd7e02] group-hover:text-black">
                <item.icon size={20} strokeWidth={1.7} />
              </div>

              <div>
                <h3 className="text-[13px] font-bold text-black sm:text-sm">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[190px] text-[11px] leading-5 text-slate-500 sm:text-xs">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20">

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10 flex flex-wrap items-end justify-between gap-5"
        >
          <div>
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
              <Sparkles size={13} />
              Find your style
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-black sm:text-4xl">
              Explore our collections
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              The right style starts with the right choice.
            </p>
          </div>

          <Link
            to="/categories"
            className="group hidden items-center gap-2 text-xs font-bold text-black transition hover:text-[#fd7e02] sm:flex"
          >
            View all categories
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {categories.map((category) => (
            <motion.div
              variants={reveal}
              key={category.name}
              transition={{ duration: 0.55 }}
            >
              <Link
                to="/categories"
                className="group relative flex min-h-[235px] flex-col justify-between overflow-hidden rounded-2xl bg-[#f8f6f2] p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-[#fff2e5] sm:min-h-[255px]"
              >
                <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full border border-[#fd7e02]/10 transition-transform duration-700 group-hover:scale-150" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-xs font-black tracking-[0.2em] text-[#fd7e02]">
                    {category.number}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-all duration-300 group-hover:bg-[#fd7e02]">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <div className="relative z-10">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
                    {category.tag}
                  </p>

                  <h3 className="mt-3 text-2xl font-black tracking-tight text-black transition-colors group-hover:text-[#d66b00]">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-xs text-slate-500">
                    {category.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-black">
                    Explore collection
                    <ArrowRight
                      size={13}
                      className="text-[#fd7e02] transition-transform group-hover:translate-x-2"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <Link
          to="/categories"
          className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-[#f8f6f2] py-3.5 text-xs font-bold text-black transition hover:bg-orange-50 hover:text-[#fd7e02] sm:hidden"
        >
          Explore all categories
          <ArrowRight size={15} />
        </Link>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-[#f8f8f7] py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10 flex flex-wrap items-end justify-between gap-5"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
                Handpicked for you
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-black sm:text-4xl">
                Discover the edit.
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Explore styles worth making part of your collection.
              </p>
            </div>

            <Link
              to="/products"
              className="group flex items-center gap-2 text-xs font-bold text-black transition hover:text-[#fd7e02]"
            >
              View all products
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="divide-y divide-slate-200/80"
          >
            {featuredProducts.map((product, index) => (
              <motion.div
                variants={reveal}
                key={product.name}
                transition={{ duration: 0.5 }}
              >
                <Link
                  to="/products"
                  className="group flex flex-wrap items-center justify-between gap-5 py-7 transition-colors"
                >
                  <div className="flex min-w-0 items-center gap-5">
                    <span className="hidden text-xs font-black tracking-wider text-slate-300 sm:block">
                      0{index + 1}
                    </span>

                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#fd7e02]">
                        {product.label}
                      </span>

                      <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-black transition-colors group-hover:text-[#d66b00] sm:text-xl">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <span className="hidden text-[11px] font-semibold text-slate-400 sm:block">
                      {product.category}
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-sm transition-all duration-300 group-hover:bg-[#fd7e02]">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 flex justify-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-6 py-3 text-xs font-bold text-black transition hover:border-[#fd7e02] hover:bg-orange-50 hover:text-[#d66b00]"
            >
              Discover the full collection
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-20">
        <Testimonials />
      </section>

      {/* PROMOTIONAL CTA */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[22px] bg-[#111111] px-7 py-16 sm:px-12 md:px-16 md:py-20"
        >
          <div className="pointer-events-none absolute -right-24 -top-32 h-[400px] w-[400px] rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-10 -top-20 h-[300px] w-[300px] rounded-full border border-[#fd7e02]/25" />

          <div className="pointer-events-none absolute -right-5 bottom-[-150px] h-[300px] w-[300px] rounded-full bg-[#fd7e02]/10 blur-[80px]" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
              <Star size={13} />
              Your style. Your choice.
            </div>

            <h2 className="mt-6 text-4xl font-black leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl">
              Make every step
              <span className="block text-[#fd7e02]">
                a statement.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400">
              Find your next favourite shoes and bags.
              Explore the MachLuxe collection and discover
              something that feels like you.
            </p>

            <Link
              to="/products"
              className="group mt-9 inline-flex items-center gap-3 rounded-lg bg-[#fd7e02] px-6 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-white"
            >
              Shop MachLuxe
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          <div className="pointer-events-none absolute bottom-8 right-12 hidden items-center gap-3 opacity-30 lg:flex">
            <img
              src={logo}
              alt=""
              className="h-12 w-12 object-contain brightness-0 invert"
            />
            <span className="text-sm font-black uppercase tracking-[0.25em] text-white">
              MachLuxe
            </span>
          </div>
        </motion.div>
      </section>

    </main>
  );
}

export default Home;
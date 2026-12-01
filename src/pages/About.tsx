import { motion } from 'framer-motion'
import {
  HeartHandshake,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  ArrowUpRight,
  MoveUpRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from '../assets/logo.png'

const values = [
  {
    icon: ShoppingBag,
    number: '01',
    title: 'Thoughtful selection',
    text: 'We bring together products chosen with attention to quality, usefulness and value.',
  },
  {
    icon: ShieldCheck,
    number: '02',
    title: 'Shopping with confidence',
    text: 'From discovering a product to receiving your order, we want every step to feel reassuring.',
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Everyday inspiration',
    text: 'Discover pieces that complement your lifestyle and make everyday choices feel special.',
  },
  {
    icon: HeartHandshake,
    number: '04',
    title: 'People at the heart',
    text: 'We value every customer and believe good service begins with listening and genuine care.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-[#171717]">

      {/* Hero */}
      <section className="relative px-5 pb-20 pt-20 md:px-10 md:pb-28 md:pt-28">
        <div className="pointer-events-none absolute -right-32 -top-20 h-[420px] w-[420px] rounded-full bg-orange-100/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#fd7e02]">
              <span className="h-px w-9 bg-[#fd7e02]" />
              The story behind MachLuxe
            </div>

            <h1 className="mt-7 max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-7xl">
              Shopping made
              <span className="block font-serif font-normal italic text-[#fd7e02]">
                more meaningful.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-8 text-neutral-500 md:text-base">
              Welcome to MachLuxe. We believe finding the right products
              should be an enjoyable experience. Our goal is to bring
              together carefully selected pieces that combine style,
              practicality and value.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-8 text-neutral-500 md:text-base">
              Whether you are shopping for yourself or someone special,
              we want discovering something you love to feel effortless.
              Every detail of the experience matters.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                to="/products"
                className="group inline-flex items-center gap-4  px-7 py-4 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#fd7e02] hover:text-black"
              >
                Explore our collection
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-400">
                Quality · Style · Value
              </span>
            </div>
          </motion.div>

          {/* Brand visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-[#faf7f3] px-8 py-16 md:min-h-[490px]">
              <div className="absolute left-8 top-8 h-16 w-16 border-l border-t border-[#fd7e02]/40" />
              <div className="absolute bottom-8 right-8 h-16 w-16 border-b border-r border-[#fd7e02]/40" />

              <div className="relative flex flex-col items-center">
                <motion.img
                  src={Logo}
                  alt="MachLuxe brand logo"
                  className="max-h-40 max-w-[75%] object-contain md:max-h-52"
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                <span className="mt-9 text-[9px] font-semibold uppercase tracking-[0.4em] text-neutral-400">
                  A considered way to shop
                </span>
              </div>

              <span className="absolute bottom-8 left-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                EST. MACHLUXE
              </span>

              <span className="absolute right-8 top-8 text-[10px] font-medium text-[#fd7e02]">
                01 / OUR STORY
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between border-b border-neutral-200 pb-4">
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-400">
                More than a store
              </span>
              <span className="text-xs font-semibold text-neutral-800">
                Welcome to MachLuxe.
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="border-y border-neutral-100 bg-[#fafafa] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-28">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#fd7e02]">
              <span className="h-px w-8 bg-[#fd7e02]" />
              Why MachLuxe
            </div>

            <h2 className="mt-6 max-w-lg text-4xl font-semibold leading-[1.15] tracking-[-0.04em] md:text-5xl">
              Good shopping is about more than what you buy.
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-center"
          >
            <p className="text-sm leading-8 text-neutral-500 md:text-base">
              We understand that customers want convenience, quality
              and value without unnecessary complications. That belief
              shapes how we approach our products and the experience
              we create around them.
            </p>

            <p className="mt-5 text-sm leading-8 text-neutral-500 md:text-base">
              MachLuxe brings different shopping needs together in one
              place, making it easier to discover products that suit
              your preferences and everyday life.
            </p>

            <p className="mt-5 text-sm leading-8 text-neutral-500 md:text-base">
              Our journey continues with every customer we serve.
              We remain committed to making each interaction thoughtful,
              straightforward and worthwhile.
            </p>

            <div className="mt-8 flex items-center gap-3 text-xs font-semibold text-neutral-900">
              <span className="h-px w-10 bg-[#fd7e02]" />
              The MachLuxe commitment
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#fd7e02]">
                <span className="h-px w-8 bg-[#fd7e02]" />
                What guides us
              </div>

              <h2 className="mt-5 max-w-xl text-4xl font-semibold tracking-[-0.045em] md:text-5xl">
                What matters to us.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-neutral-500">
              The principles behind how we select products, serve our
              customers and build the MachLuxe experience.
            </p>
          </div>

          <div className="grid border-t border-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, number, title, text }, index) => (
              <motion.div
                key={title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group border-b border-neutral-200 py-9 sm:px-6 lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-widest text-[#fd7e02]">
                    {number}
                  </span>

                  <Icon
                    size={21}
                    strokeWidth={1.5}
                    className="text-neutral-400 transition-colors duration-300 group-hover:text-[#fd7e02]"
                  />
                </div>

                <h3 className="mt-9 text-lg font-semibold tracking-tight text-neutral-900">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-neutral-500">
                  {text}
                </p>

                <div className="mt-7 h-px w-8 bg-[#fd7e02] transition-all duration-500 group-hover:w-16" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-[#171717] px-5 py-24 text-white md:px-10 md:py-32">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-[#fd7e02]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[350px] w-[350px] rounded-full bg-orange-500/[0.06] blur-3xl" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#fd7e02]">
            Your next discovery starts here
          </span>

          <h2 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-[-0.045em] md:text-6xl">
            Find something
            <span className="block font-serif font-normal italic text-[#fd7e02]">
              worth discovering.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-white/55">
            Explore the MachLuxe collection and discover products
            selected to bring a little more to your everyday.
          </p>

          <Link
            to="/products"
            className="group mt-10 inline-flex items-center gap-4 bg-[#fd7e02] px-8 py-4 text-xs font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Start exploring
            <MoveUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </section>
    </main>
  )
}

export default AboutPage
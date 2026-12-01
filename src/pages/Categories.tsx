import { ArrowUpRight, ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export const categories = [
  {
    name: 'Handbags',
    description: 'Beautifully selected pieces that bring elegance to every occasion.',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1400&q=85',
    number: '01',
    label: 'THE FINISHING TOUCH',
  },
  {
    name: 'Ladies’ Shoes',
    description: 'Step into confidence with styles made to complement your individuality.',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1400&q=85',
    number: '02',
    label: 'MADE TO STAND OUT',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

function CategoriesPage() {
  return (
    <main className="overflow-hidden bg-white text-[#171717]">

      {/* Hero */}
      <section className="relative px-5 pb-16 pt-24 md:px-10 md:pb-24 md:pt-32">
        <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-orange-100/50 blur-3xl" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative mx-auto max-w-7xl"
        >
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-7 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#fd7e02]">
              <span className="h-px w-8 bg-[#fd7e02]" />
              The MachLuxe Edit
              <span className="h-px w-8 bg-[#fd7e02]" />
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] md:text-7xl">
              Find your
              <span className="block font-serif font-normal italic text-[#fd7e02]">
                signature style.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-neutral-500 md:text-base">
              Explore thoughtfully selected handbags and ladies’ shoes.
              Distinctive styles, timeless appeal, and the perfect finishing touch.
            </p>

            <div className="mt-9 flex items-center justify-center gap-3">
              <Link
                to="/products"
                className="group inline-flex items-center gap-3 bg-amber-500 px-6 py-4 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#fd7e02] hover:text-black"
              >
                Explore all products
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Category introduction */}
      <section className="mx-auto max-w-7xl px-5 pb-8 md:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#fd7e02]">
              Explore by category
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
              Curated for your lifestyle.
            </h2>
          </div>

          <span className="text-xs text-neutral-400">
            Two collections. Endless ways to express yourself.
          </span>
        </div>
      </section>

      {/* Category collections */}
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-7 md:px-10 md:pb-32">
        <div className="grid gap-12 md:grid-cols-2 md:gap-8">
          {categories.map((category, index) => (
            <motion.article
              key={category.name}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: index * 0.12 }}
              className="group"
            >
              <Link
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="relative block overflow-hidden bg-neutral-100"
              >
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/5.5]">
                  <motion.img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    whileHover={{ scale: 1.045 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/10 transition-opacity duration-500 group-hover:from-black/75" />

                  <div className="absolute left-6 top-6 flex items-center gap-3 sm:left-8 sm:top-8">
                    <span className="text-xs font-semibold tracking-[0.2em] text-white">
                      {category.number}
                    </span>
                    <span className="h-px w-8 bg-white/70" />
                    <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/90">
                      {category.label}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 sm:p-9">
                    <div className="max-w-sm">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffb15d]">
                        Discover MachLuxe
                      </span>

                      <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                        {category.name}
                      </h3>

                      <p className="mt-3 max-w-xs text-xs leading-6 text-white/75 sm:text-sm">
                        {category.description}
                      </p>
                    </div>

                    <span className="mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#fd7e02]">
                      <ArrowUpRight size={21} />
                    </span>
                  </div>
                </div>
              </Link>

              <div className="flex items-center justify-between border-b border-neutral-200 py-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                  Collection {category.number}
                </span>

                <Link
                  to={`/products?category=${encodeURIComponent(category.name)}`}
                  className="group/link inline-flex items-center gap-2 text-xs font-bold text-neutral-900 transition-colors hover:text-[#fd7e02]"
                >
                  Shop this collection
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover/link:translate-x-1"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Brand statement */}
      <section className="relative overflow-hidden bg-[#171717] px-5 py-20 text-white md:px-10 md:py-28">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#fd7e02]/10 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <Sparkles size={20} className="mx-auto text-[#fd7e02]" />

          <span className="mt-5 block text-[10px] font-bold uppercase tracking-[0.3em] text-[#fd7e02]">
            The MachLuxe experience
          </span>

          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl">
            More than an accessory.
            <span className="block font-serif font-normal italic text-[#fd7e02]">
              It’s your statement.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-white/55">
            The right details make all the difference. Find pieces that
            reflect your taste and make every appearance memorable.
          </p>

          <Link
            to="/products"
            className="group mt-9 inline-flex items-center gap-4 bg-[#fd7e02] px-7 py-4 text-xs font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Discover the collection
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </section>
    </main>
  )
}

export default CategoriesPage
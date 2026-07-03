import { motion } from 'framer-motion'
import { business, trustBadges, img } from '../data'
import { Check, Phone, ArrowRight, Star, Bolt } from './ui/Icons'

const ease = [0.16, 1, 0.3, 1]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-[68px]">
      {/* soft blueprint texture / atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'radial-gradient(60rem 40rem at 85% -10%, rgba(46,141,255,0.10), transparent 60%)',
        }}
        aria-hidden="true"
      />
      <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-mist px-3.5 py-1.5"
          >
            <span className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={15} className="text-blue" />
              ))}
            </span>
            <span className="text-[13px] font-semibold text-charcoal/80">
              Locally owned in {business.city.replace(', TX', '')}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="text-[clamp(2.5rem,6vw,4.4rem)] font-extrabold leading-[0.98] text-ink"
          >
            Dumpster Rentals
            <br />
            Delivered <span className="marker text-blue">Fast.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.12 }}
            className="mt-6 max-w-xl text-[17px] leading-relaxed text-charcoal/70 sm:text-lg"
          >
            Serving homeowners, contractors, and businesses across {business.city.replace(', TX', '')} and{' '}
            {business.region} with same-day dumpster rentals, junk removal, and material hauling.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.19 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#contact" className="btn-primary text-[16px]">
              Get Instant Quote <ArrowRight size={18} />
            </a>
            <a href={business.phoneHref} className="btn-ghost text-[16px]">
              <Phone size={18} className="text-blue" /> {business.phoneDisplay}
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.26 }}
            className="mt-9 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3"
          >
            {trustBadges.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-[15px] font-semibold text-charcoal/85">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-blue/12 text-blue">
                  <Check size={15} stroke={3} />
                </span>
                {b}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Right: framed image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-mist shadow-cardhover">
            <img
              src={img.hero}
              width="1120"
              height="1000"
              fetchpriority="high"
              alt="Dump Daddy roll-off dumpster delivered to a Corpus Christi job site"
              className="aspect-[9/8] w-full object-cover"
            />
          </div>

          {/* floating price chip */}
          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-cardhover sm:-left-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-white">
              <Bolt size={22} className="text-blue" />
            </span>
            <div className="leading-tight">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-charcoal/50">Rentals from</div>
              <div className="font-display text-2xl font-extrabold text-ink">$300</div>
            </div>
          </div>

          {/* floating same-day chip */}
          <div className="absolute -right-2 top-6 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-bold text-ink shadow-card sm:-right-4">
            <span className="text-blue">●</span> Same-day available
          </div>
        </motion.div>
      </div>
    </section>
  )
}

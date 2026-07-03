import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal, { Kicker } from './ui/Reveal'
import { faqs } from '../data'
import { Plus, Minus } from './ui/Icons'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <Kicker>Good To Know</Kicker>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight">
              Questions, answered.
            </h2>
            <p className="mt-4 text-lg text-charcoal/70">
              Straight answers on pricing, sizes, and scheduling — so there are no surprises.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="divide-y divide-line rounded-xl2 border border-line bg-white shadow-card">
              {faqs.map((f, i) => {
                const isOpen = open === i
                return (
                  <div key={i}>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[16px] font-bold text-ink">{f.q}</span>
                      <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-full ${isOpen ? 'bg-blue text-white' : 'bg-mist text-blue'}`}>
                        {isOpen ? <Minus size={16} stroke={3} /> : <Plus size={16} stroke={3} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-[15px] leading-relaxed text-charcoal/70">{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

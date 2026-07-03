import Reveal, { Kicker } from './ui/Reveal'
import { howItWorks, business } from '../data'
import { ArrowRight, Phone } from './ui/Icons'

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 bg-ink py-20 text-white sm:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Kicker className="justify-center">How It Works</Kicker>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight text-white">
            Booked in four simple steps.
          </h2>
          <p className="mt-4 text-lg text-white/65">
            No paperwork marathon, no waiting on hold. Here’s the whole process.
          </p>
        </Reveal>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* connecting line on desktop */}
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-white/10 lg:block" aria-hidden="true" />
          {howItWorks.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-graphite font-display text-2xl font-extrabold text-blue">
                  {s.n}
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/60">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#contact" className="btn-primary text-[16px]">
            Get My Instant Quote <ArrowRight size={18} />
          </a>
          <a href={business.phoneHref} className="btn inline-flex border border-white/20 px-6 py-3.5 text-[16px] text-white hover:bg-white/10">
            <Phone size={18} className="text-blue" /> {business.phoneDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  )
}

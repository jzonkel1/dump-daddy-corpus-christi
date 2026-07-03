import Reveal, { Kicker } from './ui/Reveal'
import { whyChoose } from '../data'
import { Bolt, Pin, Tag, Hardhat, Calendar, Leaf } from './ui/Icons'

const icons = { bolt: Bolt, pin: Pin, tag: Tag, hardhat: Hardhat, calendar: Calendar, leaf: Leaf }

export default function WhyChoose() {
  return (
    <section id="why" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <Kicker>Why Dump Daddy</Kicker>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight">
            The easy, no-runaround way to haul it off.
          </h2>
          <p className="mt-4 text-lg text-charcoal/70">
            Big-company reliability with the straight answers and fair pricing of a local crew that actually picks up the phone.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((f, i) => {
            const Icon = icons[f.icon] || Bolt
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <div className="group">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-blue transition-colors duration-300 group-hover:bg-blue group-hover:text-white">
                    <Icon size={26} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-ink">{f.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-charcoal/70">{f.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

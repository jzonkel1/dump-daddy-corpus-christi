import Reveal, { Kicker } from './ui/Reveal'
import { gallery } from '../data'

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="container-x">
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Kicker>Recent Work</Kicker>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight">
              Real jobs across the Coastal Bend.
            </h2>
          </div>
          <p className="text-[13px] font-medium uppercase tracking-wide text-charcoal/40">
            Placeholder photos — swap for real job shots
          </p>
        </Reveal>

        {/* masonry via CSS columns */}
        <div className="mt-12 gap-4 [column-count:1] sm:[column-count:2] lg:[column-count:3]">
          {gallery.map((g, i) => (
            <Reveal key={i} delay={(i % 3) * 0.06} className="mb-4 block break-inside-avoid">
              <figure className="group relative overflow-hidden rounded-xl2 border border-line shadow-card">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/85 to-transparent p-4 pt-10">
                  <span className="text-[13px] font-bold text-white">{g.tag}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import { business } from '../data'
import { Phone, ArrowRight } from './ui/Icons'

// Sticky bottom action bar — mobile only. Big conversion win on phones.
export default function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 backdrop-blur lg:hidden">
      <div className="flex gap-2.5">
        <a href={business.phoneHref} className="btn-dark flex-1 py-3 text-[15px]">
          <Phone size={17} className="text-blue" /> Call
        </a>
        <a href="#contact" className="btn-primary flex-1 py-3 text-[15px]">
          Get Quote <ArrowRight size={16} />
        </a>
      </div>
    </div>
  )
}

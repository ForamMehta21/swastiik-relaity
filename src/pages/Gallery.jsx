import { useState } from 'react'
import { X, Quote, Star } from 'lucide-react'
import content from '../data/content.json'

export default function Gallery() {
  const { gallery, testimonials } = content
  const [active, setActive] = useState(null)

  return (
    <div>
      <section className="bg-forest text-cream">
        <div className="container-px max-w-7xl mx-auto py-16 md:py-24">
          <span className="eyebrow !text-gold-light">Gallery & Testimonials</span>
          <h1 className="text-4xl md:text-5xl font-serif">Real homes. Real moments.</h1>
          <p className="text-cream/80 mt-4 max-w-2xl">A glimpse into our completed projects and the families who now call them home.</p>
        </div>
      </section>

      <section className="container-px max-w-7xl mx-auto py-16">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [&>*]:mb-4">
          {gallery.map((src, i) => (
            <button key={i} onClick={() => setActive(src)} className="block w-full overflow-hidden rounded-2xl shadow-card hover:shadow-soft transition">
              <img src={src} alt="" className="w-full hover:scale-105 transition duration-500" />
            </button>
          ))}
        </div>
      </section>

      <section className="bg-ivory/60">
        <div className="container-px max-w-7xl mx-auto py-20">
          <div className="text-center mb-12">
            <span className="eyebrow">Testimonials</span>
            <h2 className="section-title">What our families say.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border border-ivory shadow-card">
                <Quote className="text-gold mb-3" size={28} />
                <p className="text-charcoal/80 leading-relaxed mb-5">"{t.quote}"</p>
                <div className="flex items-center justify-between pt-4 border-t border-ivory">
                  <div>
                    <div className="font-semibold text-forest">{t.name}</div>
                    <div className="text-xs text-charcoal/60">{t.project}</div>
                  </div>
                  <div className="flex gap-0.5 text-gold">
                    {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={14} fill="currentColor" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <div className="fixed inset-0 z-50 bg-charcoal/90 grid place-items-center p-4" onClick={() => setActive(null)}>
          <button className="absolute top-5 right-5 text-cream" onClick={() => setActive(null)}><X size={28} /></button>
          <img src={active} alt="" className="max-h-[90vh] max-w-full rounded-xl" />
        </div>
      )}
    </div>
  )
}

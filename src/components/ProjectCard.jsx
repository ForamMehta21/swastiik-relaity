import { Link } from 'react-router-dom'
import { MapPin, ArrowUpRight } from 'lucide-react'

const statusStyles = {
  'Completed': 'bg-forest text-cream',
  'Ready to Move': 'bg-gold text-charcoal',
  'Ongoing': 'bg-terracotta text-cream'
}

export default function ProjectCard({ p }) {
  return (
    <Link to={`/projects/${p.slug}`} className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-soft transition flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        <span className={`badge absolute top-4 left-4 ${statusStyles[p.status] || 'bg-charcoal text-cream'}`}>
          {p.status}
        </span>
        <span className="badge absolute top-4 right-4 bg-cream/95 text-forest">{p.type}</span>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl text-forest font-semibold mb-1">{p.name}</h3>
        <p className="text-sm text-charcoal/60 mb-3">{p.tagline}</p>
        <div className="flex items-center gap-1.5 text-sm text-charcoal/70 mb-4">
          <MapPin size={14} className="text-gold-dark" /> {p.location}
        </div>
        <div className="flex flex-wrap gap-2 mb-5">
          {p.configurations.map((c) => (
            <span key={c} className="text-xs bg-ivory text-forest px-2.5 py-1 rounded-full font-medium">{c}</span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-ivory">
          <span className="text-sm font-medium text-charcoal/80">{p.priceRange}</span>
          <span className="inline-flex items-center gap-1 text-sm text-forest font-medium group-hover:text-gold-dark">
            View <ArrowUpRight size={14} />
          </span>
        </div>
        <p className="text-[11px] text-charcoal/50 mt-3">RERA: {p.rera}</p>
      </div>
    </Link>
  )
}

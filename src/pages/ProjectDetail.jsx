import { useParams, Link } from 'react-router-dom'
import { MapPin, CheckCircle2, Phone, ArrowLeft } from 'lucide-react'
import content from '../data/content.json'

export default function ProjectDetail() {
  const { slug } = useParams()
  const p = content.projects.find((x) => x.slug === slug)
  const { brand } = content

  if (!p) {
    return (
      <div className="container-px max-w-3xl mx-auto py-32 text-center">
        <h1 className="text-3xl font-serif text-forest mb-4">Project not found</h1>
        <Link to="/projects" className="btn-primary"><ArrowLeft size={16} /> Back to Projects</Link>
      </div>
    )
  }

  return (
    <div>
      <section className="relative h-[55vh] min-h-[400px]">
        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 container-px max-w-7xl mx-auto pb-10 text-cream">
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-cream/80 hover:text-gold-light text-sm mb-4">
            <ArrowLeft size={14} /> All Projects
          </Link>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="badge bg-gold text-charcoal">{p.status}</span>
            <span className="badge bg-cream/15 backdrop-blur text-cream border border-cream/20">{p.type}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif">{p.name}</h1>
          <p className="text-cream/85 mt-2">{p.tagline}</p>
        </div>
      </section>

      <section className="container-px max-w-7xl mx-auto py-14 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div>
            <h2 className="text-2xl font-serif text-forest mb-3">Overview</h2>
            {p.area && (
              <p className="flex items-start gap-2 text-charcoal/75 mb-3">
                <MapPin size={16} className="text-gold-dark mt-0.5 shrink-0" />
                <span>{p.area}</span>
              </p>
            )}
            <p className="text-charcoal/75 leading-relaxed">
              {p.name} is a {p.type.toLowerCase()} scheme located in {p.location}.
              Available configurations: {p.configurations.join(', ')}{p.sizeRange ? ` · ${p.sizeRange}` : ''}. Built with quality materials, transparent paperwork and the Swastiik commitment to timely possession.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-forest mb-4">Highlights</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 bg-ivory/60 rounded-xl px-4 py-3">
                  <CheckCircle2 size={18} className="text-forest mt-0.5 shrink-0" />
                  <span className="text-charcoal/80 text-sm">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {p.gallery?.length > 0 && (
            <div>
              <h2 className="text-2xl font-serif text-forest mb-4">Gallery</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {p.gallery.map((g, i) => (
                  <img key={i} src={g} alt="" className="rounded-xl aspect-[4/3] object-cover w-full" />
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-5">
          <div className="bg-white rounded-2xl shadow-card border border-ivory p-6 sticky top-24">
            <div className="space-y-4 text-sm">
              <Row label="Location" value={<span className="inline-flex items-center gap-1"><MapPin size={14} className="text-gold-dark" /> {p.location}</span>} />
              <Row label="Type" value={p.type} />
              <Row label="Status" value={p.status} />
              <Row label="Configurations" value={p.configurations.join(', ')} />
              {p.sizeRange && <Row label="Size" value={p.sizeRange} />}
              <Row label="Price" value={p.priceRange} />
              <Row label="RERA No." value={<span className="text-xs">{p.rera}</span>} />
            </div>
            <div className="mt-6 space-y-2">
              <a href={`https://wa.me/${brand.whatsapp}?text=Hi%2C%20I'm%20interested%20in%20${encodeURIComponent(p.name)}`} className="btn-primary w-full justify-center">
                Enquire on WhatsApp
              </a>
              <a href={`tel:${brand.phone}`} className="btn-outline w-full justify-center">
                <Phone size={16} /> {brand.phone}
              </a>
            </div>
          </div>
        </aside>
      </section>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 pb-3 border-b border-ivory last:border-0 last:pb-0">
      <span className="text-charcoal/55 uppercase tracking-wider text-[11px]">{label}</span>
      <span className="text-charcoal font-medium text-right">{value}</span>
    </div>
  )
}

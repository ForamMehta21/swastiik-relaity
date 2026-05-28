import { useMemo, useState } from 'react'
import content from '../data/content.json'
import ProjectCard from '../components/ProjectCard.jsx'

const FILTERS = ['All', 'Completed', 'Ready to Move', 'Ongoing', 'Residential', 'Commercial']

export default function Projects() {
  const { projects } = content
  const [filter, setFilter] = useState('All')

  const visible = useMemo(() => {
    if (filter === 'All') return projects
    return projects.filter((p) => p.status === filter || p.type === filter)
  }, [filter, projects])

  return (
    <div>
      <section className="bg-forest text-cream">
        <div className="container-px max-w-7xl mx-auto py-16 md:py-24">
          <span className="eyebrow !text-gold-light">Our Schemes</span>
          <h1 className="text-4xl md:text-5xl font-serif">Projects across Ahmedabad</h1>
          <p className="text-cream/80 mt-4 max-w-2xl">Browse our completed and ongoing residential & commercial schemes. Every project is RERA registered.</p>
        </div>
      </section>

      <section className="container-px max-w-7xl mx-auto py-12">
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                filter === f
                  ? 'bg-forest text-cream border-forest'
                  : 'bg-white text-charcoal/70 border-ivory hover:border-forest hover:text-forest'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visible.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>

        {visible.length === 0 && (
          <p className="text-center text-charcoal/60 py-20">No projects found.</p>
        )}
      </section>
    </div>
  )
}

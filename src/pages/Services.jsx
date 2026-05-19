import { ArrowRight } from 'lucide-react'
import InfoCard from '../components/InfoCard'
import SectionHeading from '../components/SectionHeading'
import { serviceCards } from '../data/siteData'

function Services() {
  return (
    <div className="container-shell py-16">
      <SectionHeading
        eyebrow="Services"
        title="Specialized services that scale with your business"
        description="This portfolio website comes with reusable card patterns, content sections, and responsive layouts that make future expansion straightforward."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {serviceCards.map((card) => (
          <InfoCard key={card.title} {...card} />
        ))}
      </div>

      <section className="mt-20 grid gap-8 lg:grid-cols-[1fr_0.95fr]">
        <div className="panel p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">
            What You Get
          </p>
          <div className="mt-6 space-y-5">
            {[
              'Clear page architecture for Home, About, Services, and Contact',
              'Reusable components that reduce duplication and keep styling consistent',
              'Responsive sections optimized for mobile, tablet, and desktop layouts',
              'Refined micro-interactions including hover states, transitions, and sticky navigation',
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-4 dark:bg-slate-800/70"
              >
                <ArrowRight className="mt-1 shrink-0 text-brand-500" size={18} />
                <p className="text-sm leading-6 text-slate-700 dark:text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-brand-700 to-accent-600 p-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-100">
            Delivery Focus
          </p>
          <h3 className="mt-4 font-display text-3xl font-bold tracking-tight">
            Modern UI with maintainable code underneath
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/80">
            The structure is set up so additional sections, blog pages, client
            case studies, or CMS integration can be added without rebuilding the
            foundation.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
              <p className="font-display text-3xl font-bold">4</p>
              <p className="mt-2 text-sm text-white/80">Core pages delivered</p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
              <p className="font-display text-3xl font-bold">100%</p>
              <p className="mt-2 text-sm text-white/80">Responsive by design</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services

import { ArrowRight, CirclePlay } from 'lucide-react'
import { Link } from 'react-router-dom'
import FAQItem from '../components/FAQItem'
import InfoCard from '../components/InfoCard'
import SectionHeading from '../components/SectionHeading'
import {
  faqs,
  metrics,
  serviceCards,
  testimonials,
  valuePoints,
} from '../data/siteData'

function Home() {
  return (
    <div className="pb-16">
      <section className="container-shell pt-12 sm:pt-16">
        <div className="overflow-hidden rounded-[2rem] bg-slate-950 bg-hero-grid bg-[size:32px_32px] text-white shadow-soft">
          <div className="grid gap-10 px-6 py-14 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-14 lg:py-20">
            <div className="animate-fade-up">
              <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-100">
                Digital Presence Reimagined
              </p>
              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Company websites that look sharp and convert with confidence.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                ApexStudio helps modern businesses tell a clearer story through
                strategy, design, and responsive web experiences.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-brand-600"
                >
                  Start a Project
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-white/10"
                >
                  Explore Services
                  <CirclePlay size={18} />
                </Link>
              </div>
            </div>

            <div className="panel animate-float p-6 dark:bg-white/5">
              <div className="rounded-[1.5rem] bg-white p-6 text-slate-900 dark:bg-slate-900 dark:text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">
                      Launch Snapshot
                    </p>
                    <p className="mt-2 font-display text-2xl font-bold">
                      Built for trust at every screen size
                    </p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500" />
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                  {metrics.map((metric) => (
                    <div key={metric.label} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                      <p className="font-display text-3xl font-bold text-slate-950 dark:text-white">
                        {metric.value}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell mt-20">
        <SectionHeading
          eyebrow="Capabilities"
          title="A flexible team for strategy, design, and delivery"
          description="From first impression to final CTA, every section is designed to feel credible, usable, and conversion-ready."
          align="center"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {serviceCards.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section className="container-shell mt-20">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Why Us"
            title="A portfolio website should feel premium before a user reads a single line"
            description="We combine visual structure, sharp copy hierarchy, and polished interactions so your business feels established and easy to trust."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {valuePoints.map((point) => (
              <InfoCard key={point.title} {...point} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell mt-20">
        <div className="panel grid gap-8 px-6 py-8 lg:grid-cols-2 lg:px-10">
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.name} className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-800/60">
              <p className="text-lg leading-8 text-slate-700 dark:text-slate-200">
                “{testimonial.quote}”
              </p>
              <footer className="mt-5">
                <p className="font-display text-lg font-bold text-slate-950 dark:text-white">
                  {testimonial.name}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="container-shell mt-20">
        <SectionHeading
          eyebrow="FAQ"
          title="A few things clients usually ask before we begin"
          description="The build includes a reusable accordion section so FAQs can expand with your business over time."
        />
        <div className="mt-8 grid gap-4">
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home

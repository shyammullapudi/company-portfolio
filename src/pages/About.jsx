import { processSteps } from '../data/siteData'
import SectionHeading from '../components/SectionHeading'

function About() {
  return (
    <div className="container-shell py-16">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="animate-fade-up">
          <SectionHeading
            eyebrow="About"
            title="We help ambitious companies show up with clarity"
            description="ApexStudio is a multidisciplinary digital team focused on business storytelling, modern UI, and production-ready front-end execution."
          />
          <p className="mt-6 section-copy">
            We work with founders, internal marketing teams, and growing brands
            that need more than a nice-looking site. Our process balances brand
            identity, user experience, and conversion intent from the beginning.
          </p>
        </div>

        <div className="panel grid gap-6 p-6 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-950 p-6 text-white">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-100">Mission</p>
            <p className="mt-4 text-lg leading-8">
              To turn business complexity into elegant, high-performing digital
              experiences that people immediately understand.
            </p>
          </div>
          <div className="rounded-3xl bg-brand-50 p-6 dark:bg-brand-500/10">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-500">Vision</p>
            <p className="mt-4 text-lg leading-8 text-slate-800 dark:text-slate-100">
              A web presence where strategy, trust, and aesthetics feel inseparable.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6 dark:bg-slate-800/70">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Approach</p>
            <p className="mt-4 leading-7">
              Close collaboration, fast iterations, and reusable systems your team
              can confidently maintain after launch.
            </p>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-brand-500 to-accent-500 p-6 text-white">
            <p className="text-sm uppercase tracking-[0.3em] text-white/75">Promise</p>
            <p className="mt-4 leading-7">
              We design with intent, develop with discipline, and keep the user
              journey front and center.
            </p>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <SectionHeading
          eyebrow="Process"
          title="How we move from brief to launch"
          description="Each step is designed to keep stakeholders aligned while maintaining momentum."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {processSteps.map((step, index) => (
            <article key={step.title} className="panel p-6">
              <p className="font-display text-5xl font-bold text-brand-100 dark:text-brand-500/20">
                0{index + 1}
              </p>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-950 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {step.text}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About

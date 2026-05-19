import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

function Contact() {
  return (
    <div className="container-shell py-16">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build a company website that feels like a step up"
            description="Use this page as your lead capture section or as the base for a real contact form integration later."
          />

          <div className="mt-8 space-y-4">
            {[
              { icon: Mail, label: 'Email', value: 'hello@apexstudio.dev' },
              { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
              { icon: MapPin, label: 'Office', value: 'Bengaluru, India' },
              { icon: Clock3, label: 'Hours', value: 'Mon to Fri, 9:00 AM to 6:00 PM' },
            ].map((item) => (
              <div key={item.label} className="panel flex items-center gap-4 p-5">
                <div className="rounded-2xl bg-brand-50 p-3 text-brand-500 dark:bg-brand-500/10">
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-6 sm:p-8">
          <form className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Full Name
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-500 focus:bg-white dark:border-white/10 dark:bg-slate-800 dark:text-white"
                />
              </label>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Email Address
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-500 focus:bg-white dark:border-white/10 dark:bg-slate-800 dark:text-white"
                />
              </label>
            </div>

            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Company
              <input
                type="text"
                placeholder="Your company name"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-500 focus:bg-white dark:border-white/10 dark:bg-slate-800 dark:text-white"
              />
            </label>

            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Project Details
              <textarea
                rows="6"
                placeholder="Tell us about your website goals, target audience, and timeline."
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-500 focus:bg-white dark:border-white/10 dark:bg-slate-800 dark:text-white"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-brand-600 dark:bg-brand-500 dark:hover:bg-brand-600"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact

import { Mail, MapPin, Phone } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { navLinks } from '../data/siteData'

function Footer() {
  return (
    <footer className="border-t border-slate-200/70 py-10 dark:border-white/10">
      <div className="container-shell">
        <div className="panel grid gap-8 px-6 py-8 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-bold text-slate-950 dark:text-white">
              ApexStudio
            </p>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
              We build modern company experiences that turn strategy into clear,
              credible digital presence.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Navigation
            </p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className="transition hover:text-brand-500"
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Contact
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <p className="flex items-center gap-3">
                <Mail size={16} className="text-brand-500" />
                hello@apexstudio.dev
              </p>
              <p className="flex items-center gap-3">
                <Phone size={16} className="text-brand-500" />
                +91 98765 43210
              </p>
              <p className="flex items-center gap-3">
                <MapPin size={16} className="text-brand-500" />
                Bengaluru, India
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:text-slate-400">
          <p>© 2026 ApexStudio. Crafted for ambitious teams.</p>
          <p>React.js, Tailwind CSS, and reusable components throughout.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

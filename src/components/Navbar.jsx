import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navLinks } from '../data/siteData'
import ThemeToggle from './ThemeToggle'

function Navbar({ isDark, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false)

  const navItemClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive
        ? 'bg-brand-500 text-white shadow-glow'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-slate-50/80 backdrop-blur dark:border-white/10 dark:bg-slate-950/75">
      <div className="container-shell">
        <div className="flex items-center justify-between py-4">
          <NavLink
            to="/"
            className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white"
          >
            Apex<span className="text-brand-500">Studio</span>
          </NavLink>

          <div className="hidden items-center gap-3 lg:flex">
            <nav className="panel flex items-center gap-2 px-3 py-2">
              {navLinks.map((link) => (
                <NavLink key={link.path} to={link.path} className={navItemClass}>
                  {link.name}
                </NavLink>
              ))}
            </nav>
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-white"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {isOpen ? (
          <nav className="panel mb-4 flex flex-col gap-2 p-3 lg:hidden">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={navItemClass}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  )
}

export default Navbar

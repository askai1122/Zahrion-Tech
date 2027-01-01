import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import LangSwitcher from './LangSwitcher'
import { useLang } from '../hooks/useLang'
import { staticPages } from '../i18n/routes'

export default function Navbar() {
  const { dark, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const { lang, c } = useLang()
  const links = c.nav.links.map(l => ({ to: staticPages[l.key][lang], label: l.label }))
  const homeTo = staticPages.home[lang]
  const contactTo = staticPages.contact[lang]

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass dark:bg-slate-900/80 bg-white/80 shadow-lg shadow-black/10'
          : 'bg-transparent'
      }`}
    >
      <Link
        to={contactTo}
        className="min-h-9 px-3 py-1 flex flex-col sm:flex-row items-center justify-center gap-x-2 text-center text-[10px] sm:text-xs font-semibold dark:bg-brand-500/15 bg-brand-50 dark:text-brand-200 text-brand-700 hover:underline"
      >
        <span>{c.nav.offer}</span>
        <span>{c.nav.offerDetails}</span>
      </Link>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[4px] pb-[30px] flex items-center justify-between">
        {/* Logo */}
        <Link to={homeTo} className="flex items-center group">
          <img
            src="/zahriontech-logo.png"
            alt="ZahrionTech"
            className="h-14 w-auto max-w-[220px] object-contain"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  pathname === l.to
                    ? 'text-brand-400 dark:bg-brand-500/10 bg-brand-50'
                    : 'dark:text-slate-300 text-slate-600 dark:hover:text-white hover:text-slate-900 dark:hover:bg-white/5 hover:bg-slate-100'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <LangSwitcher />
          <button
            onClick={toggle}
            className="w-9 h-9 rounded-lg dark:bg-white/5 bg-slate-100 flex items-center justify-center dark:text-slate-300 text-slate-600 dark:hover:bg-white/10 hover:bg-slate-200 transition-all"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link
            to={contactTo}
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 text-white text-sm font-medium hover:opacity-90 transition-opacity neon-glow"
          >
            {c.nav.cta}
          </Link>
          <button
            onClick={() => setOpen(p => !p)}
            className="md:hidden w-9 h-9 rounded-lg dark:bg-white/5 bg-slate-100 flex items-center justify-center dark:text-slate-300 text-slate-600"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass dark:bg-slate-900/95 bg-white/95 border-t dark:border-white/5 border-slate-200"
          >
            <ul className="px-4 py-4 flex flex-col gap-1">
              {links.map(l => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium ${
                      pathname === l.to
                        ? 'text-brand-400 dark:bg-brand-500/10 bg-brand-50'
                        : 'dark:text-slate-300 text-slate-700 dark:hover:bg-white/5 hover:bg-slate-100'
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link to={contactTo} className="block px-4 py-3 rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 text-white text-sm font-medium text-center">
                  {c.nav.cta}
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

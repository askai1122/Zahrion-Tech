import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ExternalLink, UtensilsCrossed } from 'lucide-react'
import { Link } from 'react-router-dom'
import TiltCard from '../components/TiltCard'
import shots from '../data/portfolioShots.json'
import PageWrapper from '../components/PageWrapper'
import StaticSeo from '../components/StaticSeo'
import { useLang, resolveHref } from '../hooks/useLang'

const projects = [
  {
    title: 'FinTrack Dashboard',
    tag: 'Web App',
    desc: 'A real-time financial analytics dashboard with interactive charts, budget tracking, and multi-account management.',
    tech: ['React', 'Node.js', 'SQLite', 'Chart.js'],
    color: 'from-brand-500/40 to-cyan-500/25',
    accent: 'brand',
  },
  {
    title: 'ShopEase Mobile',
    tag: 'Mobile App',
    desc: 'A full-featured e-commerce app with cart, payments, order tracking and push notifications built with Flutter.',
    tech: ['Flutter', 'Firebase', 'Stripe', 'REST API'],
    color: 'from-emerald-500/40 to-teal-500/25',
    accent: 'emerald',
  },
  {
    title: 'StockPro Desktop',
    tag: 'Desktop App',
    desc: 'Cross-platform inventory management desktop app with barcode scanning, reports, and offline-first sync.',
    tech: ['Electron', 'React', 'SQLite', 'Node.js'],
    color: 'from-orange-500/40 to-yellow-500/25',
    accent: 'orange',
  },
  {
    title: 'BrandWave Social',
    tag: 'Social Media',
    desc: 'Complete social media rebrand and management for a lifestyle brand — 3× engagement growth in 60 days.',
    tech: ['Instagram', 'TikTok', 'Canva Pro', 'Meta Ads'],
    color: 'from-pink-500/40 to-rose-500/25',
    accent: 'pink',
  },
  {
    title: 'MediConnect Portal',
    tag: 'Web App',
    desc: 'Telemedicine web platform with video consultations, appointment booking, prescriptions, and patient records.',
    tech: ['Next.js', 'WebRTC', 'PostgreSQL', 'Tailwind'],
    color: 'from-accent-500/40 to-pink-500/25',
    accent: 'accent',
  },
  {
    title: 'DeliveryX Driver App',
    tag: 'Mobile App',
    desc: 'Gig economy driver app with real-time GPS tracking, earnings dashboard, and delivery management.',
    tech: ['React Native', 'Google Maps', 'Socket.io', 'Node.js'],
    color: 'from-cyan-500/40 to-brand-500/25',
    accent: 'cyan',
  },

  {
    title: 'Saloon Grill & Bar',
    slug: 'saloon-grill-bar',
    url: 'https://www.thedustyknuckle.com/',
    tag: 'Website Design',
    desc: 'Brand-led website design for a american saloon-style grill and bar: menu, gallery and booking-focused layout.',
    tech: ['UI/UX', 'Responsive', 'Brand-led', 'Booking UX'],
    color: 'from-amber-500/40 to-red-500/25',
    accent: 'amber',
    icon: 'utensils',
  },
  {
    title: 'Fine Dining Estate',
    slug: 'fine-dining-estate',
    url: 'https://www.addisondelmar.com/',
    tag: 'Website Design',
    desc: 'Brand-led website design for a fine dining restaurant on a resort estate: menu, gallery and booking-focused layout.',
    tech: ['UI/UX', 'Responsive', 'Brand-led', 'Booking UX'],
    color: 'from-yellow-500/40 to-stone-500/25',
    accent: 'yellow',
    icon: 'utensils',
  },
  {
    title: 'Alpine Vegetarian House',
    slug: 'alpine-vegetarian-house',
    url: 'https://hiltl.ch/',
    tag: 'Website Design',
    desc: 'Brand-led website design for a long-established vegetarian restaurant group: menu, gallery and booking-focused layout.',
    tech: ['UI/UX', 'Responsive', 'Brand-led', 'Booking UX'],
    color: 'from-green-500/40 to-lime-500/25',
    accent: 'green',
    icon: 'utensils',
  },
  {
    title: 'Restobar & Lounge',
    slug: 'restobar-lounge',
    url: 'https://www.rukarestobar.com/',
    tag: 'Website Design',
    desc: 'Brand-led website design for a modern restobar and lounge: menu, gallery and booking-focused layout.',
    tech: ['UI/UX', 'Responsive', 'Brand-led', 'Booking UX'],
    color: 'from-fuchsia-500/40 to-purple-500/25',
    accent: 'fuchsia',
    icon: 'utensils',
  },
  {
    title: 'Nordic Tasting Kitchen',
    slug: 'nordic-tasting-kitchen',
    url: 'https://noma.dk/',
    tag: 'Website Design',
    desc: 'Brand-led website design for a nordic tasting-menu restaurant: menu, gallery and booking-focused layout.',
    tech: ['UI/UX', 'Responsive', 'Brand-led', 'Booking UX'],
    color: 'from-sky-500/40 to-slate-500/25',
    accent: 'sky',
    icon: 'utensils',
  },
  {
    title: 'Street Food Eatery',
    slug: 'street-food-eatery',
    url: 'https://baolondon.com/',
    tag: 'Website Design',
    desc: 'Brand-led website design for a casual street-food eatery with several locations: menu, gallery and booking-focused layout.',
    tech: ['UI/UX', 'Responsive', 'Brand-led', 'Booking UX'],
    color: 'from-rose-500/40 to-orange-500/25',
    accent: 'rose',
    icon: 'utensils',
  },
  {
    title: 'Heritage Café Collective',
    slug: 'heritage-cafe-collective',
    url: 'https://www.dishoom.com/',
    tag: 'Website Design',
    desc: 'Brand-led website design for a multi-location café and restaurant group: menu, gallery and booking-focused layout.',
    tech: ['UI/UX', 'Responsive', 'Brand-led', 'Booking UX'],
    color: 'from-orange-500/40 to-amber-500/25',
    accent: 'orange',
    icon: 'utensils',
  },
]

export default function Portfolio() {
  const { lang, c } = useLang()
  const pp = c.portfolioPage
  const categories = pp.categories
  const catLabel = key => (categories.find(([k]) => k === key) || [key, key])[1]
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter(p => p.tag === active)

  return (
    <PageWrapper>
      <StaticSeo pageKey="portfolio" />

      {/* Hero */}
      <section className="relative pt-32 pb-16 grid-pattern overflow-hidden">
        <div className="absolute -top-20 right-0 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono dark:bg-brand-500/10 bg-brand-50 dark:text-brand-400 text-brand-600 dark:border-brand-500/20 border-brand-200 border mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse-slow" />
              {pp.tag}
            </span>
            <h1 lang={lang} className="font-poppins font-black text-5xl sm:text-6xl dark:text-white text-slate-900 mb-4 [overflow-wrap:anywhere]">
              {pp.h1[0]}<span className="gradient-text">{pp.h1[1]}</span>
            </h1>
            <p className="dark:text-slate-400 text-slate-600 text-lg max-w-2xl mx-auto">
              {pp.sub}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(([cat, label]) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === cat
                    ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white shadow-lg shadow-brand-500/25'
                    : 'dark:bg-white/5 bg-slate-100 dark:text-slate-400 text-slate-600 dark:hover:bg-white/10 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.map((p, i) => (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group"
                >
                  <TiltCard className="premium-card rounded-2xl overflow-hidden h-full">
                  {/* Card top */}
                  <div className={`relative h-44 bg-gradient-to-br ${p.color} grid-pattern`} style={{ transformStyle: "preserve-3d" }}>
                    {p.slug && shots[p.slug] && (
                      <img src={`/portfolio/${p.slug}.jpg`} alt={`Homepage of the ${p.title} website design`} width="1440" height="900" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top" />
                    )}
                    <div className={`absolute inset-0 flex items-center justify-center ${p.slug && shots[p.slug] ? 'hidden' : ''}`}>
                      {p.icon === 'utensils' && <UtensilsCrossed size={30} className="absolute right-5 bottom-4 opacity-40 dark:text-white text-slate-700" />}
                      <span className="font-display font-black text-4xl dark:text-white/10 text-slate-900/10 select-none">
                        {p.title.split(' ')[0]}
                      </span>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-mono dark:bg-white/10 bg-white/60 dark:text-white text-slate-700">
                        {catLabel(p.tag)}
                      </span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-6">
                    <h3 className="font-display font-bold dark:text-white text-slate-900 text-lg mb-2">{p.title}</h3>
                    <p className="dark:text-slate-400 text-slate-600 text-sm leading-relaxed mb-4">{pp.projects[p.title] || p.desc}</p>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium dark:text-brand-300 text-brand-600 hover:underline mb-4">
                        {pp.visit || 'Visit website'} <ExternalLink size={14} />
                      </a>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {p.tech.map(t => (
                        <span key={t} className="px-2 py-1 rounded-md text-xs font-mono dark:bg-white/5 bg-slate-100 dark:text-slate-400 text-slate-500">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 dark:bg-slate-900/50 bg-slate-100/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-poppins font-black text-3xl dark:text-white text-slate-900 mb-3">
              {pp.cta.pre}<span className="gradient-text">{pp.cta.highlight}</span>
            </h2>
            <p className="dark:text-slate-400 text-slate-600 mb-6">{pp.cta.text}</p>
            <Link to={resolveHref(lang, 'contact')} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white font-medium hover:opacity-90 transition-opacity">
              {pp.cta.button} <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  )
}

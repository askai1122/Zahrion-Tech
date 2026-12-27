// Builds the list of every indexable page with its metadata, structured data and hreflang.
// Used by scripts/generate-seo-files.mjs (sitemap, vercel.json) and scripts/prerender-head.mjs
// (per-URL static HTML head). Plain ESM, no JSX.
import { SITE, staticPages, servicePaths, englishOnlyPaths, blogPath, alternatesFor, absolute } from './routes.js'
import { staticMeta, legacyServiceMetaEn } from './meta.js'
import { servicesDe } from '../data/servicePagesDe.js'
import { servicesEn } from '../data/servicePagesEn.js'
import { allPosts } from '../data/blogAll.js'
import { locationPages } from '../data/locationPageData.js'
import { ui } from './ui.js'
import { allAiPages, aiHubLinks } from '../data/aiCallingContent.js'
import { AI_DATE } from '../data/aiCities.js'
import { organizationSchema, websiteSchema, serviceSchema, faqSchema, articleSchema, breadcrumbSchema } from './schema.js'

const NEW_PAGE_DATE = '2026-10-06'
const TODAY = '2026-12-27'

// blog posts that link to a service (rendered on the service page as "Related articles")
const articleLinks = (key, lang) => allPosts
  .filter(p => p.lang === lang && (p.links || []).includes(key))
  .slice(0, 6)
  .map(p => ({ href: blogPath(lang, p.slug), label: p.title }))

const staticH1 = {
  home: { en: 'We Build Digital Products That Scale', de: 'Individuelle Softwareentwicklung für Unternehmen' },
  about: { en: "We're a Team of Builders", de: 'Wir sind ein Team von Machern' },
  services: { en: 'Our Services', de: 'Unsere Leistungen' },
  portfolio: { en: 'Featured Projects', de: 'Ausgewählte Projekte' },
  contact: { en: 'Start Your Project', de: 'Starten Sie Ihr Projekt' },
  blog: { en: 'From the ZahrionTech Blog', de: 'Aus dem ZahrionTech Blog' },
}

const staticIntro = {
  home: {
    en: 'From concept to deployment — we craft high-performance websites, mobile apps, and enterprise software for businesses across the USA, UK, Germany, and Europe.',
    de: ui.de.home.sub,
  },
  about: { en: ui.en.about.p, de: ui.de.about.p },
  services: { en: ui.en.servicesPage.sub, de: ui.de.servicesPage.sub },
  portfolio: { en: ui.en.portfolioPage.sub, de: ui.de.portfolioPage.sub },
  contact: { en: ui.en.contactPage.sub, de: ui.de.contactPage.sub },
  blog: { en: ui.en.blogPage.sub, de: ui.de.blogPage.sub },
}

function navLinks(lang) {
  const out = ui[lang].nav.links.map(l => ({ href: staticPages[l.key][lang], label: l.label }))
  const order = ['custom', 'software', 'web', 'app', 'crm', 'erp', 'pos', 'saas', 'aicall']
  const svcLabels = ui[lang].serviceLabels
  for (const k of order) out.push({ href: servicePaths[k][lang], label: svcLabels[k] })
  return out
}

export function buildPages() {
  const pages = []

  // ── static pages ──
  for (const [key, paths] of Object.entries(staticPages)) {
    for (const lang of ['en', 'de']) {
      const path = paths[lang]
      const m = staticMeta[key][lang]
      pages.push({
        path, lang, type: key === 'home' ? 'home' : 'page', key,
        ...m,
        h1: staticH1[key][lang],
        intro: staticIntro[key][lang],
        lastmod: lang === 'de' ? NEW_PAGE_DATE : undefined,
        priority: key === 'home' ? 1.0 : key === 'services' ? 0.9 : key === 'blog' ? 0.8 : key === 'contact' ? 0.6 : 0.7,
        changefreq: key === 'home' || key === 'blog' ? 'weekly' : 'monthly',
        schema: key === 'home' ? [organizationSchema(lang), websiteSchema(lang)] : [],
        links: key === 'blog'
          ? navLinks(lang).concat(allPosts.filter(x => x.lang === lang).map(x => ({ href: blogPath(lang, x.slug), label: x.title })))
          : navLinks(lang),
      })
    }
  }

  // ── service pages ──
  for (const [key, paths] of Object.entries(servicePaths)) {
    // German
    const d = servicesDe[key]
    pages.push({
      path: paths.de, lang: 'de', type: 'service', key,
      ...d.meta, h1: `${d.h1.pre} ${d.h1.highlight}`, intro: d.intro,
      features: d.features, faqs: d.faqs,
      lastmod: NEW_PAGE_DATE, priority: 0.9, changefreq: 'monthly',
      schema: [
        serviceSchema({ name: d.badge, description: d.meta.description, url: absolute(paths.de), lang: 'de' }),
        faqSchema(d.faqs),
        breadcrumbSchema([{ name: 'Start', path: '/de' }, { name: 'Leistungen', path: staticPages.services.de }, { name: ui.de.serviceLabels[key], path: paths.de }]),
      ],
      links: d.related.map(r => ({ href: servicePaths[r].de, label: ui.de.serviceLabels[r] })).concat(navLinks('de').slice(0, 6), key === 'aicall' ? aiHubLinks('de') : [], articleLinks(key, 'de')),
    })
    // English
    if (paths.legacy) {
      const m = legacyServiceMetaEn[key]
      pages.push({
        path: paths.en, lang: 'en', type: 'service', key, ...m, intro: '',
        priority: 0.9, changefreq: 'monthly', schema: [], links: navLinks('en').slice(0, 6),
      })
    } else {
      const e = servicesEn[key]
      pages.push({
        path: paths.en, lang: 'en', type: 'service', key,
        ...e.meta, h1: `${e.h1.pre} ${e.h1.highlight}`, intro: e.intro,
        features: e.features, faqs: e.faqs,
        lastmod: NEW_PAGE_DATE, priority: 0.9, changefreq: 'monthly',
        schema: [
          serviceSchema({ name: e.badge, description: e.meta.description, url: absolute(paths.en), lang: 'en' }),
          faqSchema(e.faqs),
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: staticPages.services.en }, { name: ui.en.serviceLabels[key], path: paths.en }]),
        ],
        links: e.related.map(r => ({ href: servicePaths[r].en, label: ui.en.serviceLabels[r] })).concat(navLinks('en').slice(0, 6), key === 'aicall' ? aiHubLinks('en') : [], articleLinks(key, 'en')),
      })
    }
  }

  // ── Privacy Policy (English-only) ──
  pages.push({
    path: '/privacy-policy', lang: 'en', type: 'page', key: 'privacy-policy',
    title: 'Privacy Policy – ZahrionTech',
    description: 'ZahrionTech Privacy Policy: how we collect, use, and protect your personal data, including information about Google AdSense advertising.',
    ogTitle: 'Privacy Policy – ZahrionTech',
    ogDescription: 'Read the ZahrionTech Privacy Policy to understand how your data is handled.',
    h1: 'Privacy Policy', intro: '',
    priority: 0.3, changefreq: 'yearly', schema: [], links: navLinks('en').slice(0, 6),
  })

  // ── English-only location pages ──
  for (const loc of locationPages) {
    const { cityName, region, serviceLabel, headline, intro, included, faqs } = loc
    const title = loc.metaTitle || `${serviceLabel} in ${cityName}, ${region} – ZahrionTech`
    const related = [
      ...(loc.relatedServices || []).map(k => ({ href: servicePaths[k].en, label: ui.en.serviceLabels[k] })),
      ...(loc.extraLinks || []),
    ]
    pages.push({
      path: '/' + loc.slug, lang: 'en', type: 'location', key: loc.slug,
      title,
      description: loc.metaDescription || `ZahrionTech provides ${serviceLabel.toLowerCase()} for businesses in ${cityName}, ${region} — custom-built software, transparent pricing, full code ownership.`,
      ogTitle: title,
      ogDescription: loc.ogDescription || `Custom software development for businesses in ${cityName}, ${region}.`,
      h1: `${headline.pre} ${headline.highlight}`, intro, features: included, faqs,
      body: (loc.sections || []).flatMap(x => [{ h: x.h }, { p: x.p }]),
      lastmod: loc.country ? TODAY : undefined,
      priority: loc.country ? 0.9 : 0.8, changefreq: 'monthly',
      schema: [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: title.replace(/ – ZahrionTech$/, ''), path: '/' + loc.slug }])],
      links: related.concat(navLinks('en').slice(0, 6)),
    })
  }

  // ── AI calling agent: country hubs + city pages (all text comes from data/aiCallingContent.js) ──
  for (const a of allAiPages()) {
    const hub = a.kind === 'hub'
    const sections = a.kind === 'city' ? a.sections.slice(1) : a.sections // city: sections[0] repeats the intro
    pages.push({
      path: a.path, lang: a.lang, type: hub ? 'ai-hub' : 'ai-city', key: a.path,
      ...a.meta,
      h1: `${a.h1.pre} ${a.h1.highlight}`, intro: a.intro,
      features: a.features,
      body: sections.flatMap(x => [{ h: x.h }, { p: x.p }]),
      faqs: a.faqs,
      lastmod: AI_DATE, priority: hub ? 0.7 : 0.6, changefreq: 'monthly',
      schema: [
        serviceSchema({ name: a.badge, description: a.meta.description, url: absolute(a.path), lang: a.lang, areaServed: a.areaServed }),
        faqSchema(a.faqs),
        breadcrumbSchema(a.crumbs),
      ],
      links: hub
        ? a.groups.flatMap(g => g.cities.map(c => ({ href: c.href, label: c.label }))).concat(a.crumbs.slice(1, -1).map(c => ({ href: c.path, label: c.name })), [{ href: staticPages.blog[a.lang], label: ui[a.lang].nav.links.find(l => l.key === 'blog').label }])
        : a.nearby.map(n => ({ href: n.href, label: n.label })).concat(a.crumbs.slice(1, -1).map(c => ({ href: c.path, label: c.name })), [{ href: staticPages.blog[a.lang], label: ui[a.lang].nav.links.find(l => l.key === 'blog').label }]),
    })
  }

  // ── blog posts ──
  for (const p of allPosts) {
    const path = blogPath(p.lang, p.slug)
    pages.push({
      path, lang: p.lang, type: 'article', key: p.slug,
      title: p.seoTitle || (p.lang === 'de' ? `${p.title} | ZahrionTech` : `${p.title} – ZahrionTech Blog`),
      description: p.description,
      ogTitle: p.title, ogDescription: p.description,
      h1: p.title, intro: p.description,
      body: p.body,
      lastmod: p.date, priority: 0.6, changefreq: 'monthly',
      schema: [
        articleSchema({ title: p.title, description: p.description, date: p.date, url: absolute(path), lang: p.lang }),
        breadcrumbSchema([
          { name: p.lang === 'de' ? 'Start' : 'Home', path: p.lang === 'de' ? '/de' : '/' },
          { name: 'Blog', path: staticPages.blog[p.lang] },
          { name: p.title, path },
        ]),
      ],
      links: (p.links || []).map(r => ({ href: servicePaths[r][p.lang], label: ui[p.lang].serviceLabels[r] })),
    })
  }

  // hreflang + canonical
  for (const pg of pages) {
    pg.canonical = absolute(pg.path)
    pg.alternates = alternatesFor(pg.path)
  }
  return pages
}

export { SITE }

// Post-build static site generation: writes one static HTML file per indexable URL with the correct <title>,
// description, canonical, hreflang, Open Graph, JSON-LD AND the full server-rendered page body.
// Why: Google indexes the HTML it receives first and renders JavaScript later (if at all, for low-authority sites).
// With the real content already in the HTML, every page can be indexed on the first crawl.
// The browser bundle then hydrates this markup (hydrateRoot in src/main.jsx) so the page stays interactive.
// Requires the SSR bundle: `vite build --ssr src/entry-server.jsx --outDir .ssr-build` (done by `postbuild`).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { buildPages } from '../src/i18n/pageIndex.js'
import { organizationSchema } from '../src/i18n/schema.js'
import { SITE } from '../src/i18n/routes.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const templatePath = join(dist, 'index.html')
if (!existsSync(templatePath)) { console.error('[prerender] dist/index.html missing – run vite build first'); process.exit(1) }

const ssrEntry = join(root, '.ssr-build', 'entry-server.js')
if (!existsSync(ssrEntry)) { console.error('[prerender] .ssr-build/entry-server.js missing – run `vite build --ssr src/entry-server.jsx --outDir .ssr-build` first'); process.exit(1) }
const { render } = await import(pathToFileURL(ssrEntry).href)

const template = readFileSync(templatePath, 'utf8')
const START = '<!--SEO_HEAD_START-->'
const END = '<!--SEO_HEAD_END-->'
if (!template.includes(START) || !template.includes(END)) { console.error('[prerender] SEO markers missing in index.html'); process.exit(1) }

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const IMG = `${SITE}/zahriontech-logo.png`

// Pages whose React component sets its own Helmet block (legacy English service + location pages):
// their tags are emitted unmarked (runtime Helmet adds identical values). Every other page uses
// <SeoHead>, whose tags are marked data-rh so react-helmet-async replaces (not duplicates) them.
const ownHelmet = p => p.lang === 'en' && (p.type === 'location' || (p.type === 'service' && !p.features))

function headFor(p) {
  // Every tag is marked data-rh so react-helmet-async REPLACES it at runtime instead of appending a second copy
  // (unmarked static tags produced duplicate canonical/description tags on the legacy English pages).
  const rh = ' data-rh="true"'
  const de = p.lang === 'de'
  const L = []
  L.push(`  <title>${esc(p.title)}</title>`)
  L.push(`  <meta name="description" content="${esc(p.description)}"${rh} />`)
  L.push(`  <meta name="robots" content="index, follow" />`)
  L.push(`  <link rel="canonical" href="${esc(p.canonical)}"${rh} />`)
  for (const a of p.alternates) L.push(`  <link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" data-rh="true" />`)
  L.push(`  <meta property="og:type" content="${p.type === 'article' ? 'article' : 'website'}"${rh} />`)
  L.push(`  <meta property="og:url" content="${esc(p.canonical)}"${rh} />`)
  L.push(`  <meta property="og:title" content="${esc(p.ogTitle || p.title)}"${rh} />`)
  L.push(`  <meta property="og:description" content="${esc(p.ogDescription || p.description)}"${rh} />`)
  L.push(`  <meta property="og:image" content="${IMG}"${rh} />`)
  L.push(`  <meta property="og:image:alt" content="ZahrionTech Logo"${rh} />`)
  L.push(`  <meta property="og:locale" content="${de ? 'de_DE' : 'en_US'}"${rh} />`)
  L.push(`  <meta property="og:locale:alternate" content="${de ? 'en_US' : 'de_DE'}" />`)
  L.push(`  <meta name="twitter:card" content="summary_large_image"${rh} />`)
  L.push(`  <meta name="twitter:title" content="${esc(p.ogTitle || p.title)}"${rh} />`)
  L.push(`  <meta name="twitter:description" content="${esc(p.ogDescription || p.description)}"${rh} />`)
  L.push(`  <meta name="twitter:image" content="${IMG}"${rh} />`)
  const schemas = [organizationSchema(p.lang), ...(p.schema || []).filter(s => s['@type'] !== 'ProfessionalService')]
  for (const s of schemas) L.push(`  <script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`)
  return L.join('\n')
}

// Full server-rendered markup. No whitespace inside #root, otherwise hydration sees a mismatch.
function bodyFor(p) {
  return `<div id="root">${render(p.path)}</div>`
}

let count = 0
for (const p of buildPages()) {
  let html = template.replace(new RegExp(`${START}[\\s\\S]*?${END}`), `${START}\n${headFor(p)}\n  ${END}`)
  html = html.replace('<html lang="en">', `<html lang="${p.lang}">`)
  html = html.replace('<div id="root"></div>', () => bodyFor(p))
  // flat files + cleanUrls: /de/softwareentwicklung -> dist/de/softwareentwicklung.html ; "/" -> dist/index.html
  const file = p.path === '/' ? join(dist, 'index.html') : join(dist, `${p.path.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  count++
}
console.log(`[prerender] wrote ${count} static HTML files`)

// Captures landing-page screenshots of the portfolio websites into public/portfolio/*.jpg
// and writes src/data/portfolioShots.json so the Portfolio page shows them.
// Usage (on your own computer, once):   npm i -D playwright && npx playwright install chromium && node scripts/capture-portfolio.mjs
// Then rebuild and deploy. Re-run any time a site's design changes.
import { chromium } from 'playwright'
import { writeFileSync, mkdirSync } from 'node:fs'

const sites = {
  'verholy-relax-park': 'https://verholy.com/',
  'aman-resorts': 'https://www.aman.com/',
  'saloon-grill-bar': 'https://www.thedustyknuckle.com/',
  'fine-dining-estate': 'https://www.addisondelmar.com/',
  'alpine-vegetarian-house': 'https://hiltl.ch/',
  'restobar-lounge': 'https://www.rukarestobar.com/',
  'nordic-tasting-kitchen': 'https://noma.dk/',
  'street-food-eatery': 'https://baolondon.com/',
  'heritage-cafe-collective': 'https://www.dishoom.com/',
}
mkdirSync('public/portfolio', { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const done = {}
for (const [slug, url] of Object.entries(sites)) {
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
    await page.waitForTimeout(3500)
    // try to dismiss common cookie banners
    for (const t of ['Accept all', 'Accept', 'Allow all', 'I agree', 'Got it', 'OK']) {
      const b = page.getByRole('button', { name: t, exact: false }).first()
      if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); break }
    }
    await page.waitForTimeout(800)
    await page.screenshot({ path: `public/portfolio/${slug}.jpg`, type: 'jpeg', quality: 78 })
    done[slug] = true
    console.log('ok  ', slug)
  } catch (e) { console.log('FAIL', slug, e.message.split('\n')[0]) }
}
writeFileSync('src/data/portfolioShots.json', JSON.stringify(done, null, 2) + '\n')
await browser.close()

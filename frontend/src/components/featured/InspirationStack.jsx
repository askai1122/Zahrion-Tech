// Full-width panels that stack while scrolling. These are other businesses' websites, shown as
// design inspiration with their real names and links. They are not presented as ZahrionTech's work.
import './featured.css'
import shots from '../../data/portfolioShots.json'
import { useLang } from '../../hooks/useLang'

const sites = [
  ['fine-dining-estate', 'Addison', 'https://www.addisondelmar.com/', 'A full-screen sunset photograph carries the page, with one clear reservations button.', 'Ein großes Abendfoto trägt die Seite, mit einem klaren Reservierungsbutton.'],
  ['nordic-tasting-kitchen', 'Noma', 'https://noma.dk/', 'Calm, spare and type-led, with booking placed front and centre.', 'Ruhig, reduziert und typografisch, die Buchung steht im Mittelpunkt.'],
  ['alpine-vegetarian-house', 'Hiltl', 'https://hiltl.ch/', 'Bold condensed headlines over warm photography of people and food.', 'Kräftige schmale Überschriften auf warmen Fotos von Menschen und Speisen.'],
  ['heritage-cafe-collective', 'Dishoom', 'https://www.dishoom.com/', 'A dark, story-first opening that sets the mood before the menu.', 'Ein dunkler, erzählender Einstieg, der vor der Karte Stimmung schafft.'],
  ['street-food-eatery', 'BAO London', 'https://baolondon.com/', 'Playful product photography on a soft cream background.', 'Verspielte Produktfotos auf weichem Cremeton.'],
  ['restobar-lounge', 'Ruka', 'https://www.rukarestobar.com/', 'Rich, layered interiors with private dining and gift cards easy to find.', 'Dichte Innenraumbilder, Events und Gutscheine sind leicht zu finden.'],
  ['saloon-grill-bar', 'The Dusty Knuckle', 'https://www.thedustyknuckle.com/', 'Huge type and bright bakery photos with a strong sense of character.', 'Riesige Schrift und helle Bäckereifotos mit viel Charakter.'],
  ['aman-resorts', 'Aman', 'https://www.aman.com/', 'Quiet luxury: generous space, one landscape and very little else.', 'Stiller Luxus: viel Raum, eine Landschaft und sonst wenig.'],
  ['verholy-relax-park', 'Verholy Relax Park', 'https://verholy.com/', 'An evening resort scene with date search built into the first screen.', 'Abendstimmung im Resort, die Datumssuche direkt im ersten Bild.'],
]

const copy = {
  en: { title: 'Websites that inspire our design', lead: 'Hospitality websites we study for layout, photography and booking flow. They belong to their owners and are not our client work.', badge: 'Not our project', visit: 'Visit website' },
  de: { title: 'Websites, die unser Design inspirieren', lead: 'Websites aus der Gastronomie und Hotellerie, deren Layout, Fotografie und Buchung wir studieren. Sie gehören ihren Inhabern und sind keine Kundenprojekte von uns.', badge: 'Nicht unser Projekt', visit: 'Website besuchen' },
}

export default function InspirationStack() {
  const { lang } = useLang()
  const t = copy[lang]
  return (
    <section className="fs-wrap">
      <h2 className="fs-title dark:text-white text-slate-900">{t.title}</h2>
      <p className="fs-lead dark:text-slate-400 text-slate-600">{t.lead}</p>
      {sites.filter(([slug]) => shots[slug]).map(([slug, name, url, en, de], i) => (
        <article key={slug} className={`fs-panel fs-panel-${i % 4}`} style={{ top: `${136 + i * 10}px` }}>
          <div className="fs-copy">
            <h3>{name}</h3>
            <p>{lang === 'de' ? de : en}</p>
            <span className="fs-badge">{t.badge}</span>
            <a className="fs-link" href={url} target="_blank" rel="noopener noreferrer">{t.visit}</a>
          </div>
          <div className="fs-art">
            <div className="fs-window">
              <div className="fs-bar"><i /><i /><i /></div>
              <img src={`/portfolio/${slug}.jpg`} alt={`Homepage of ${name}`} width="1440" height="900" loading="lazy" decoding="async" />
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}

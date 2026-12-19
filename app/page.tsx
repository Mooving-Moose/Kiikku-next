'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import { client } from '../sanity/lib/client';

type Lang = 'en' | 'fi';

const KIIKKU_ADDRESS = 'Hupisaarten Kaupunginpuisto, 90100 Oulu';
const KIIKKU_MAPS_QUERY = 'Hupisaarten Kaupunginpuisto, 90100 Oulu';
const KIIKKU_HOURS_FI = 'Talvikaudella 2026–2027 olemme auki viikonloppuisin säävarauksella. Tarkista aukiolo blogistamme tai Instagram-sivuiltamme!';
const KIIKKU_HOURS_EN = 'During the 2026–2027 winter season, we’re open on weekends, weather permitting. Check our blog or Instagram for the latest opening hours!';

const content = {
  en: {
    topStrip: [`Opening hours: ${KIIKKU_HOURS_EN}`, 'Private events available outside regular café hours'],
    nav: {
      kiikku: 'Kiikku',
      menu: 'Menu',
      hupikioski: 'Hupikioski',
      catering: 'Catering',
      events: 'Private events',
      location: 'Location',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Hupisaaret City Park · Oulu',
      title: 'Kahvila Kiikku',
      subtitle: 'Atmospheric café inside a greenhouse',
      text: 'Coffee, pastries, grill favourites, wine and relaxed summer moments in the greenery of Hupisaaret City Park.',
      primary: 'Welcome to Kiikku',
      secondary: 'Explore the menu',
      eventTitle: "What's happening at Kiikku",
      eventText: 'Ask about private events, celebrations, meetings or seasonal updates directly by email.',
      email: 'Send email',
    },
    welcome: {
      label: 'Welcome to Kahvila Kiikku',
      title: 'Winter coffee in Hupisaaret',
      paragraphs: [
        'Warm up with coffee and a pastry on your walk through the park. During winter the café opens on weekends, weather permitting.',
        'Check the blog or Instagram for opening hours before you visit. Groups can book a grill dinner in the pergola in advance.',
      ],
    },
    highlights: {
      label: 'Good to know',
      title: 'Small details that make the visit easy',
      text: 'Kiikku is made for relaxed park days, families, friends and summer evenings.',
      dogsTitle: 'Dogs welcome',
      dogsText: 'Dogs are welcome at Kiikku, so you can stop by during a walk in Hupisaaret City Park.',
      soupTitle: 'Soup on weekends',
      soupText: 'On weekends we serve soup alongside our café selection, depending on the season and availability.',
    },
    experiences: {
      label: 'Experiences',
      title: 'Come for coffee, stay for the evening',
      text: 'Kiikku combines a café, terrace atmosphere and relaxed grill moments in one summer experience.',
      cards: [
        ['☕', 'Café & treats', "Specialty coffees, sweet treats and summer bites in Kiikku's warm atmosphere."],
        ['🔥', 'Grill it yourself', 'Choose your grill favourites and prepare them yourself at the grill tables.'],
        ['🍷', 'Wine & snacks', 'Licensed service with wine, beer and cocktails makes Kiikku a summer evening destination too.'],
      ],
    },
    menu: {
      label: 'Selection',
      title: 'Menu for summer days and evenings',
      mini: 'Explore the selection',
      sections: [
        { img: '/images/coffee.jpg', title: 'Coffee & treats', items: ['Specialty coffees', 'Fresh pastries', 'Waffles', 'Cakes', 'Ice cream'] },
        { img: '/images/grill.jpg', title: 'Grill favourites', items: ['Grill sausages', 'Burgers', 'Grill-it-yourself products', 'Evening bites'] },
        { img: '/images/wine.jpg', title: 'Wine & drinks', items: ['Wines', 'Beers', 'Long drinks', 'Summer cocktails'] },
      ],
    },
    hupi: {
      label: 'Hupikioski',
      title: 'The Summer Theatre Café in Hupisaaret',
      text: 'Hupikioski serves theatre guests next to Hupisaaret Summer Theatre. Quickbar is the pre-order system for theatre refreshments: you can order products before the performance and pick them up conveniently on site. Hupikioski is open on performance days at least one hour before the show begins.',
      available: 'Available at Hupikioski',
      items: ['Coffee & tea', 'Sweet treats', 'Savoury snacks', 'Soft drinks', 'Wine & beer', 'Theatre snacks'],
      link: 'Quickbar Pre-orders',
    },
    catering: {
      title: 'Catering for celebrations and meetings in Oulu',
      description: 'From meeting refreshments to celebration buffets, we plan the menu around your event. Ask about tableware hire and delivery to your venue.',
      request: 'Request a catering quote',
      shopTitle: 'Online shop',
      shopDescription: 'Browse catering menus, tableware hire and delivery.',
      shopLink: 'Open the catering shop',
      contact: 'Tell us the date, number of guests and venue.',
      subject: 'Catering quote request – Kahvila Kiikku',
    },
    events: {
      label: 'Private events',
      title: 'Celebrations and gatherings at Kiikku',
      text: 'Kiikku can mainly be rented outside regular café opening hours. The space is suitable for birthdays, graduation parties, weddings, meetings, workplace wellbeing days, crayfish parties, Christmas parties and other private occasions.',
      link: 'Ask about a private event',
    },
    location: {
      title: 'Location',
      text: 'Kahvila Kiikku is located in Hupisaaret City Park, surrounded by greenery. Hupikioski serves next to Hupisaaret Summer Theatre as its own service point.',
      kiikku: 'Kahvila Kiikku',
      kiikkuAddress: KIIKKU_ADDRESS,
      hupi: 'Hupikioski',
      hupiAddress: 'Next to Hupisaaret Summer Theatre',
      maps: 'Google Maps',
      hours: 'Opening hours',
      hoursText: KIIKKU_HOURS_EN,
    },
    footer: {
      location: 'Kahvila Kiikku · Hupisaaret City Park · Oulu',
      billing: 'Billing address: 003733517057 APIX',
      oiva: 'Oiva report',
    },
  },
  fi: {
    topStrip: [`Aukioloajat: ${KIIKKU_HOURS_FI}`, 'Yksityistilaisuudet kahvilan aukioloaikojen ulkopuolella'],
    nav: {
      kiikku: 'Kiikku',
      menu: 'Menu',
      hupikioski: 'Hupikioski',
      catering: 'Catering',
      events: 'Yksityistilaisuudet',
      location: 'Sijainti',
      contact: 'Yhteystiedot',
    },
    hero: {
      eyebrow: 'Hupisaarten kaupunginpuisto · Oulu',
      title: 'Kahvila Kiikku',
      subtitle: 'Tunnelmallinen kahvila kasvihuoneessa',
      text: 'Kahvia, leivonnaisia, grilliherkkuja, viiniä ja kiireettömiä kesähetkiä Hupisaarten kaupunginpuiston vehreydessä.',
      primary: 'Tervetuloa Kiikkuun',
      secondary: 'Tutustu menuun',
      eventTitle: 'Kiikussa tapahtuu',
      eventText: 'Kysy yksityistilaisuuksista, juhlista, kokouksista tai ajankohtaisista kuulumisista suoraan sähköpostilla.',
      email: 'Lähetä sähköposti',
    },
    welcome: {
      label: 'Tervetuloa Kahvila Kiikkuun',
      title: 'Talvikahville Hupisaarille',
      paragraphs: [
        'Pysähdy puistokävelyllä kuumalle kahville ja leivonnaiselle. Talvikaudella Kiikku on auki viikonloppuisin säävarauksella.',
        'Tarkista päivän aukiolo blogista tai Instagramista ennen lähtöä. Ryhmille katamme grillipöydän pergolaan ennakkotilauksesta.',
      ],
    },
    highlights: {
      label: 'Hyvä tietää',
      title: 'Pieniä asioita, jotka tekevät vierailusta helpon',
      text: 'Kiikku sopii rentoihin puistopäiviin, perheille, ystäville ja kesäiltoihin.',
      dogsTitle: 'Koirat sallittu',
      dogsText: 'Koirat ovat tervetulleita Kiikkuun, joten meille voi poiketa myös Hupisaarten kaupunginpuiston kävelyn lomassa.',
      soupTitle: 'Viikonloppuisin keittoa',
      soupText: 'Viikonloppuisin tarjoilemme keittoa kahvilavalikoiman rinnalla sesongin ja saatavuuden mukaan.',
    },
    experiences: {
      label: 'Elämykset',
      title: 'Tule kahville, jää iltaan',
      text: 'Kiikku yhdistää kahvilan, terassitunnelman ja rennot grillihetket samaan kesäiseen kokemukseen.',
      cards: [
        ['☕', 'Kahvila & herkut', 'Erikoiskahveja, makeita herkkuja ja kesäisiä annoksia Kiikun lämpimässä tunnelmassa.'],
        ['🔥', 'Grillaa itse', 'Valitse grilliherkut ja grillaa ne itse hiiligrillissä.'],
        ['🍷', 'Viiniä ja naposteltavaa', 'Anniskeluoikeudet, viinit, oluet ja drinkit tekevät Kiikusta myös kesäillan kohteen.'],
      ],
    },
    menu: {
      label: 'Valikoima',
      title: 'Menu kesäpäivään ja iltaan',
      mini: 'Tutustu valikoimaan',
      sections: [
        { img: '/images/coffee.jpg', title: 'Kahvit & herkut', items: ['Erikoiskahvit', 'Tuoreet leivonnaiset', 'Vohvelit', 'Kakut', 'Jäätelöt'] },
        { img: '/images/grill.jpg', title: 'Grilliherkut', items: ['Grillimakkarat', 'Burgerit', 'Grillattavat tuotteet', 'Iltapalat'] },
        { img: '/images/wine.jpg', title: 'Viinit & drinkit', items: ['Viinit', 'Oluet', 'Long drinkit', 'Kesädrinkit'] },
      ],
    },
    hupi: {
      label: 'Hupikioski',
      title: 'Hupisaarten kesäteatterin kahvila',
      text: 'Hupikioski palvelee teatterivieraita Hupisaarten kesäteatterin vieressä. Quickbar on kesäteatterin tarjoiluiden ennakkotilausjärjestelmä: voit tilata tuotteet ennen esitystä ja noutaa ne helposti paikan päältä. Hupikioski on avoinna esityspäivinä viimeistään tunti ennen esitystä.',
      available: 'Saatavilla Hupikioskista',
      items: ['Kahvi & tee', 'Makeat herkut', 'Suolaiset tuotteet', 'Virvokkeet', 'Viinit & oluet', 'Teatterieväät'],
      link: 'Quickbar ennakkotilaukset',
    },
    catering: {
      title: 'Cateringia juhliin ja kokouksiin Oulussa',
      description: 'Suunnittelemme tilaisuuteesi sopivat tarjoilut kokouskahveista juhlabuffettiin. Samalla voit kysyä vuokra-astioita ja kuljetusta juhlapaikalle.',
      request: 'Pyydä catering-tarjous',
      shopTitle: 'Catering Oulussa',
      shopDescription: 'Tutustu catering-menuihin, vuokra-astioihin ja kuljetukseen.',
      shopLink: 'Avaa catering-verkkokauppa',
      contact: 'Kerro tilaisuuden päivämäärä, henkilömäärä ja paikka.',
      subject: 'Catering-tarjouspyyntö – Kahvila Kiikku',
    },
    events: {
      label: 'Yksityistilaisuudet',
      title: 'Juhlat ja tilaisuudet Kiikussa',
      text: 'Kiikkua vuokrataan pääsääntöisesti kahvilan aukioloajan ulkopuolella. Tila soveltuu syntymäpäiviin, valmistujaisiin, häihin, kokouksiin, tykypäiviin, rapujuhliin, pikkujouluihin ja muihin yksityistilaisuuksiin.',
      link: 'Kysy yksityistilaisuudesta',
    },
    location: {
      title: 'Sijainti',
      text: 'Kahvila Kiikku sijaitsee Hupisaarten kaupunginpuistossa vehreän puistoympäristön keskellä. Hupikioski palvelee Hupisaarten kesäteatterin vieressä omana palvelupisteenään.',
      kiikku: 'Kahvila Kiikku',
      kiikkuAddress: KIIKKU_ADDRESS,
      hupi: 'Hupikioski',
      hupiAddress: 'Hupisaarten kesäteatterin vieressä',
      maps: 'Google Maps',
      hours: 'Aukioloajat',
      hoursText: KIIKKU_HOURS_FI,
    },
    footer: {
      location: 'Kahvila Kiikku · Hupisaarten kaupunginpuisto · Oulu',
      billing: 'Laskutusosoite: 003733517057 APIX',
      oiva: 'Oiva-raportti',
    },
  },
};

const eventSubject = {
  en: 'Private event inquiry - Kahvila Kiikku',
  fi: 'Yksityistilaisuus - Kahvila Kiikku',
};

export default function Home() {
const [lang, setLang] = useState<Lang>('fi');
useEffect(() => {
  if(new URLSearchParams(window.location.search).get('lang')==='en') setLang('en');
}, []);
const [menuOpen, setMenuOpen] = useState(false);
const [playGrill, setPlayGrill] = useState(false);
useEffect(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => setPlayGrill(!preference.matches);
  sync();
  preference.addEventListener('change', sync);
  return () => preference.removeEventListener('change', sync);
}, []);
const [blogPosts, setBlogPosts] = useState<
  {
    title: string;
    excerpt?: string;
    publishedAt: string;
    language?: Lang;
    slug?: { current: string };
  }[]
>([]);

const t = content[lang];
const [isDec19, setIsDec19] = useState(false);
useEffect(() => {
  const helsinki = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Helsinki', year: 'numeric', month: '2-digit', day: '2-digit',
  });
  const checkDate = () => setIsDec19(helsinki.format(new Date()) === '2026-12-19');
  checkDate();
  const remaining = Date.parse('2026-12-19T22:00:00Z') - Date.now();
  if (remaining <= 0 || remaining > 86400000) return;
  const timer = window.setTimeout(checkDate, remaining);
  return () => window.clearTimeout(timer);
}, []);
const specialHours = lang === 'fi' ? 'Lauantaina 19.12. klo 10–16' : 'Saturday 19 December, 10:00–16:00';
const cateringShopUrl = `https://quickbar.fi/t/kiikkucatering?lang=${lang}`;

useEffect(() => {
  client
    .fetch(
      `*[_type == "blogPost" && defined(slug.current)] | order(publishedAt desc)[0...3]{
        title,
        excerpt,
        publishedAt,
        language,
        slug
      }`,
      { lang }
    )
    .then(setBlogPosts)
    .catch(console.error);
}, [lang]);

  return (
    <main>
      <header className="nav">
        <div className="top-strip">
          <span>{isDec19 ? specialHours : t.topStrip[0]}</span>
          <span>{t.topStrip[1]}</span>
        </div>
        <div className="nav-inner">
          <a className="logo-wrap" href="#top" aria-label="Kahvila Kiikku home">
            <Image src="/images/kiikku-logo.png" alt="Kahvila Kiikku" width={180} height={60} className="logo" priority />
          </a>
          <nav className="links" aria-label="Main navigation">
            <a href="#menu">{t.nav.menu}</a>
            <a href="#hupikioski">{t.nav.hupikioski}</a>
            <a href={lang === 'fi' ? '/catering' : '/en/catering'}>{t.nav.catering}</a>
            <a href="#events">{t.nav.events}</a>
            <a href="#location">{t.nav.location}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <div className="nav-actions">
            <div className="language-switch" aria-label="Language selection">
              <button type="button" className={lang === 'fi' ? 'active' : ''} onClick={() => setLang('fi')}>FIN</button>
              <button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>ENG</button>
            </div>
            <div className="social-links">
              <a
                href="https://instagram.com/kahvila_kiikku"
               target="_blank"
              rel="noopener noreferrer"
               aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                 href="https://facebook.com/KahvilaKiikku"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
            </div>
          </div>
          <button
            type="button"
            className="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? '×' : '☰'}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav-panel" aria-label="Mobile navigation">
            <a href="#menu" onClick={() => setMenuOpen(false)}>{t.nav.menu}</a>
            <a href="#hupikioski" onClick={() => setMenuOpen(false)}>{t.nav.hupikioski}</a>
            <a href={lang === 'fi' ? '/catering' : '/en/catering'} onClick={() => setMenuOpen(false)}>{t.nav.catering}</a>
            <a href="#events" onClick={() => setMenuOpen(false)}>{t.nav.events}</a>
            <a href="#location" onClick={() => setMenuOpen(false)}>{t.nav.location}</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>{t.nav.contact}</a>
          </nav>
        )}
      </header>

      <section className="hero" id="top">
        <div className="moonlight-stage">
          <div className="hero-intro">
            <p className="eyebrow">Kahvila Kiikku · Oulu</p>
            <h1 className="serif">Moonlight<br />Barbeque</h1>
            <p>{lang === 'fi' ? 'Vain Kiikussa · 8–20 henkilöä' : 'Only at Kiikku · 8–20 guests'}</p>
            <div className="cta-row">
              <a className="primary" href={`https://quickbar.fi/t/kiikkucatering/p/kiikku-moonlight-barbeque?lang=${lang}`}>{lang === 'fi' ? 'Osta verkkokaupasta' : 'Buy in the shop'} <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <video className="grill-film" key={String(playGrill)} autoPlay={playGrill} loop muted playsInline disablePictureInPicture disableRemotePlayback preload="metadata"
            poster="/images/moonlight-hiillos.jpg" aria-label={lang === 'fi' ? 'Liekit Kiikun grillipöydässä' : 'Flames at Kiikku’s grill table'}>
            <source src="/images/moonlight-hiillos.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="container porridge-promo" aria-labelledby="porridge-title">
        <Image src="/images/tuunattu-riisipuuro.webp" alt={lang === 'fi' ? 'Riisipuuroa piparilla, marjoilla ja mantelilastuilla' : 'Rice porridge topped with gingerbread, berries and flaked almonds'} width={760} height={1013} sizes="(max-width: 640px) 100vw, 440px" />
        <div className="porridge-copy">
          <h2 className="serif" id="porridge-title">{lang === 'fi' ? 'Tule herkuttelemaan tuunattua riisipuuroa' : 'Come and enjoy rice porridge with festive toppings'}</h2>
          <p>{specialHours}</p>
          <p>{lang === 'fi' ? 'Sunnuntaina 20.12. klo 10–16' : 'Sunday 20 December, 10:00–16:00'}</p>
          <p><strong>{lang === 'fi' ? 'Myös vegaanisena!' : 'Vegan option available!'}</strong></p>
        </div>
      </section>

      <div className="container catering-shop-wrap">
          <section className="catering-shop-card" aria-labelledby="catering-shop-heading">
            <Image
              src="https://quickbar.fi/webshop/kiikku-catalog-2026/013.webp"
              unoptimized
              alt="Prosciutto e melone"
              width={720}
              height={540}
              sizes="(max-width: 900px) calc(100vw - 32px), (max-width: 1220px) 42vw, 500px"
            />
            <h2 className="serif" id="catering-shop-heading"><a href={lang === 'fi' ? '/catering' : '/en/catering'}>{t.catering.shopTitle}</a></h2>
            <p>{lang === 'fi' ? <a href="/catering" style={{textDecoration:'underline'}}>Tutustu menuihin, hintoihin ja astiavuokraukseen</a> : <a href="/en/catering" style={{textDecoration:"underline"}}>{t.catering.shopDescription}</a>}</p>
            <a className="primary" href={cateringShopUrl}>
              {t.catering.shopLink} <span aria-hidden="true">→</span>
            </a>
          </section>
      </div>

      <section className="home-blog-section" aria-labelledby="home-blog-heading">
        <div className="container home-blog-grid">
          <div className="home-blog-intro">
            <h2 className="serif" id="home-blog-heading">{t.hero.eventTitle}</h2>
            <p>{t.hero.eventText}</p>
            <a className="dark-button" href="mailto:kahvilakiikku@gmail.com">
              {t.hero.email}
            </a>
          </div>
          {blogPosts.length > 0 && (
            <div className="blog-list">
              {blogPosts.map((post) => (
                <article className="blog-item" key={post.slug?.current || `${post.publishedAt}-${post.title}`}>
                  <time dateTime={post.publishedAt}>
                    {new Date(post.publishedAt).toLocaleDateString(lang === 'fi' ? 'fi-FI' : 'en-GB')}
                  </time>
                  <h3>
                    {post.slug?.current ? (
                      <a href={`/blogi/${post.slug.current}`}>{post.title}</a>
                    ) : post.title}
                  </h3>
                  {post.excerpt && <p>{post.excerpt}</p>}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="split" id="kiikku">
        <div className="container split-grid">
          <div className="rounded-img">
            <Image src="/images/talvipolku.webp" alt={lang === 'fi' ? 'Lumiset puut ja valaistu puistopolku Kiikun vieressä' : 'A snowy, lamplit park path beside Kahvila Kiikku'} width={944} height={1120} />
          </div>
          <div>
            <p className="label">{t.welcome.label}</p>
            <h2 className="serif h2" style={{ marginBottom: '28px' }}>
              {t.welcome.title}
            </h2>
            <div className="copy long-copy">
              {t.welcome.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>

      <section className="cards" aria-label="Highlights">
        <div className="container">
          <p className="label">{t.highlights.label}</p>
          <div className="section-head">
            <h2 className="serif h2">{t.highlights.title}</h2>
            <p>{t.highlights.text}</p>
          </div>
          <div className="highlight-grid">
            <article className="highlight-card"><div className="highlight-icon">🐕</div><h3 className="serif">{t.highlights.dogsTitle}</h3><p>{t.highlights.dogsText}</p></article>
            <article className="highlight-card"><div className="highlight-icon">🥣</div><h3 className="serif">{t.highlights.soupTitle}</h3><p>{t.highlights.soupText}</p></article>
          </div>
        </div>
      </section>

      <section className="cards cards-tight">
        <div className="container">
          <p className="label">{t.experiences.label}</p>
          <div className="section-head">
            <h2 className="serif h2">{t.experiences.title}</h2>
            <p>{t.experiences.text}</p>
          </div>
          <div className="card-grid">
            {t.experiences.cards.map((card, index) => (
              <article className="card" key={card[1]}>
                <Image src={index === 0 ? '/images/dessert.jpg' : index === 1 ? '/images/grill.jpg' : '/images/wine.jpg'} alt={card[1]} width={700} height={520} className="card-img" />
                <div className="card-body"><div className="icon">{card[0]}</div><h3 className="serif">{card[1]}</h3><p>{card[2]}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="container">
          <p className="label">{t.menu.label}</p>
          <h2 className="serif h2">{t.menu.title}</h2>
          <div className="menu-grid">
            {t.menu.sections.map((section) => (
              <article className="menu-card" key={section.title}>
                <Image src={section.img} alt={section.title} width={600} height={420} />
                <div className="menu-card-body">
                  <h3 className="serif">{section.title}</h3>
                  <div className="mini">{t.menu.mini}</div>
                  <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hupi" id="hupikioski">
        <div className="container hupi-box">
          <div>
            <img
              src="/images/hupikioski-logo.png"
              alt="Hupikioski"
              className="hupi-logo"
              style={{
                width: '320px',
                maxWidth: '100%',
                height: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
            <div
              className="hupi-photo"
              style={{
                marginTop: '2rem',
                overflow: 'hidden',
                borderRadius: '2rem',
                boxShadow: '0 24px 60px rgba(16, 37, 27, 0.18)',
              }}
            >
              <Image
                src="/images/hupikioski-2025.jpg"
                alt={lang === 'fi' ? 'Hupikioski Hupisaarten kesäteatterin vieressä' : 'Hupikioski next to Hupisaaret Summer Theatre'}
                width={1000}
                height={700}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>
          <div>
            <p className="label">{t.hupi.label}</p>
            <h2 className="serif h2">{t.hupi.title}</h2>
            <p className="copy">{t.hupi.text}</p>
            <div className="hupi-panel">
              <p className="label">{t.hupi.available}</p>
              <div className="hupi-items">
                {t.hupi.items.map((item) => <div key={item}>{item}</div>)}
              </div>
            </div>
            <a className="hupi-link" href="https://www.quickbar.fi" target="_blank" rel="noopener noreferrer">{t.hupi.link}</a>
          </div>
        </div>
      </section>

      <section className="catering-section" id="catering" aria-labelledby="catering-title">
        <div className="container catering-panel">
          <div>
            <p className="label">{t.nav.catering}</p>
            <h2 className="serif h2" id="catering-title">{t.catering.title}</h2>
            <p className="copy">{t.catering.description}</p>
            <p className="copy">{t.catering.contact}</p>
            <a className="primary inline-primary" href={`mailto:kahvilakiikku@gmail.com?subject=${encodeURIComponent(t.catering.subject)}`}>
              {t.catering.request}
            </a>
          </div>
          <Image
            src="/images/kiikku-catering.webp"
            alt=""
            width={720}
            height={540}
            sizes="(max-width: 760px) 100vw, 48vw"
            className="catering-photo"
          />
        </div>
      </section>

      <section className="private-events" id="events">
        <div className="container private-box">
          <div>
            <p className="label">{t.events.label}</p>
            <h2 className="serif h2">{t.events.title}</h2>
          </div>
          <div>
            <p className="copy">{t.events.text}</p>
            <a className="primary inline-primary" href={`mailto:kahvilakiikku@gmail.com?subject=${encodeURIComponent(eventSubject[lang])}`}>{t.events.link}</a>
          </div>
        </div>
      </section>

      <section className="location" id="location">
  <div className="container location-grid">
    <div>
      <h2 className="serif h2">{t.location.title}</h2>
    </div>

    <div>
      <p>{t.location.text}</p>

      <div className="info-grid">
        <div className="info-card">
          <strong>{t.location.kiikku}</strong>
          <span>{t.location.kiikkuAddress}</span>
        </div>

        <div className="info-card">
          <strong>{t.location.hupi}</strong>
          <span>{t.location.hupiAddress}</span>
        </div>
      </div>

      <div className="info-card hours">
        <strong>{t.location.hours}</strong>
        <span>{isDec19 ? specialHours : t.location.hoursText}</span>
      </div>

      <div className="map-section">
        <h3 className="map-title">{t.location.kiikku}</h3>
        <div className="map-embed">
          <iframe
            title="Kahvila Kiikku Google Maps"
            src={`https://www.google.com/maps?q=${encodeURIComponent(KIIKKU_MAPS_QUERY)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="map-section">
        <h3 className="map-title">{t.location.hupi}</h3>
        <div className="map-embed">
          <iframe
            title="Hupikioski Google Maps"
            src="https://www.google.com/maps?q=Hupisaarten%20kes%C3%A4teatteri%20Oulu&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  </div>
</section>

      <footer id="contact">
        <div className="container footer-inner">
          <a className="logo-wrap" href="#top" aria-label="Kahvila Kiikku home"><Image src="/images/kiikku-logo.png" alt="Kahvila Kiikku" width={180} height={60} className="logo" /></a>
          <div className="footer-text">
            <p>{t.footer.location}</p>
            <p><a href="tel:+358444937528">+358 44 493 7528</a> · <a href="mailto:kahvilakiikku@gmail.com">kahvilakiikku@gmail.com</a></p>
            <p>{t.footer.billing}</p>
            <p>
              <a
                href="https://www.oivahymy.fi/yrityshaku?hakusana=kahvila%20kiikku"
                target="_blank"
                rel="noopener noreferrer"
            >
                 {t.footer.oiva}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

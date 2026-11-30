'use client';

import { useState } from 'react';
import Image from 'next/image';
import { categories, type CatalogLanguage, type CatalogProduct } from './catalog';

const copy = {
  fi: {
    title: 'Kiikun Catering', lead: 'Tarjoilut juhliin ja kokouksiin Oulussa',
    description: 'Selaa ruokia, menuja, vuokra-astioita ja lisäpalveluita. Kerro tarjouspyynnössä tilaisuuden päivä, paikka ja henkilömäärä.',
    priceNote: 'Hinnat sisältävät ALV:n ja ovat suuntaa-antavia. Saatavuus, kokonaishinta ja toimitus vahvistetaan tarjouksessa.',
    request: 'Pyydä tarjous', category: 'Tuoteryhmä', all: 'Kaikki tuotteet', contents: 'Katso sisältö',
    onRequest: 'Hinta tarjouksen mukaan', minimum: 'Vähintään', language: 'Sivun kieli', subject: 'Catering-tarjouspyyntö – Kahvila Kiikku',
    inquiry: 'Hei! Haluaisin catering-tarjouksen.', date: 'Päivämäärä', guests: 'Henkilömäärä', venue: 'Paikka', desired: 'Toivotut tarjoilut',
  },
  en: {
    title: 'Kiikku Catering', lead: 'Catering for celebrations and meetings in Oulu',
    description: 'Browse dishes, menus, tableware hire and extra services. Tell us the date, venue and number of guests when requesting a quote.',
    priceNote: 'Guide prices include VAT. We will confirm availability, the total price and delivery in your quote.',
    request: 'Request a quote', category: 'Category', all: 'All products', contents: 'View contents',
    onRequest: 'Price on request', minimum: 'Minimum', language: 'Page language', subject: 'Catering quote request – Kahvila Kiikku',
    inquiry: 'Hello, I would like a catering quote.', date: 'Date', guests: 'Number of guests', venue: 'Venue', desired: 'Requested dishes',
  },
};

function quoteHref(language: CatalogLanguage, name = '') {
  const t = copy[language];
  const body = [t.inquiry, '', t.date + ': ', t.guests + ': ', t.venue + ': ', t.desired + ': ' + name].join('\n');
  return `mailto:kahvilakiikku@gmail.com?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`;
}

function ProductCard({ item, language, euro }: { item: CatalogProduct; language: CatalogLanguage; euro: Intl.NumberFormat }) {
  const t = copy[language];
  const name = item.name[language];
  const contents = item.details[language].split('\n').map(line => line.trim()).filter(Boolean);
  return (
    <article className="catering-product">
      <div className="catering-product-photo">
        <Image src={item.image} alt="" width={720} height={540} sizes="(max-width: 630px) 100vw, (max-width: 950px) 50vw, 33vw" />
        {item.distance && <span aria-hidden="true">{item.distance}</span>}
      </div>
      <div className="catering-product-body">
        <h3>{name}</h3>
        {contents.length > 1 ? (
          <details>
            <summary>{t.contents}</summary>
            <ul>{contents.map((line, index) => <li key={index}>{line}</li>)}</ul>
          </details>
        ) : contents.length === 1 ? <p>{contents[0]}</p> : null}
        <div className="catering-product-price">
          <strong>{item.price === null ? t.onRequest : `${euro.format(item.price)} / ${item.unit[language]}`}</strong>
          {item.minimum > 1 && <span>{t.minimum} {item.minimum} {item.unit[language]}</span>}
        </div>
        <a href={quoteHref(language, name)} aria-label={`${t.request} – ${name}`}>{t.request}</a>
      </div>
    </article>
  );
}

export default function CateringCatalog({ language }: { language: CatalogLanguage }) {
  const [group, setGroup] = useState('');
  const t = copy[language];
  const euro = new Intl.NumberFormat(language === 'fi' ? 'fi-FI' : 'en-IE', { style: 'currency', currency: 'EUR' });
  const visibleCategories = group ? categories.filter(category => category.id === group) : categories;
  return (
    <div className="catering-sales" lang={language}>
      <header className="catering-sales-header">
        <div className="container">
          <a href="/" aria-label="Kahvila Kiikku">
            <Image src="/images/kiikku-logo.png" alt="Kahvila Kiikku" width={180} height={60} className="logo" priority />
          </a>
          <nav aria-label={t.language}>
            <a href="/catering" lang="fi" aria-current={language === 'fi' ? 'page' : undefined}>Suomi</a>
            <a href="/catering?lang=en" lang="en" aria-current={language === 'en' ? 'page' : undefined}>English</a>
          </nav>
        </div>
      </header>
      <main className="container">
        <section className="catering-sales-hero">
          <div>
            <h1 className="serif">{t.title}</h1>
            <h2 className="serif">{t.lead}</h2>
            <p className="copy">{t.description}</p>
            <a className="primary inline-primary" href={quoteHref(language)}>{t.request}</a>
          </div>
          <Image src="/images/kiikku-catering.webp" alt="" width={720} height={540} sizes="(max-width: 760px) 100vw, 48vw" className="catering-photo" priority />
        </section>
        <div className="catering-sales-filter">
          <label htmlFor="catering-category">{t.category}</label>
          <select id="catering-category" value={group} onChange={event => setGroup(event.target.value)}>
            <option value="">{t.all}</option>
            {categories.map(category => <option value={category.id} key={category.id}>{category.name[language]}</option>)}
          </select>
        </div>
        <p className="catering-price-note">{t.priceNote}</p>
        {visibleCategories.map(category => (
          <section className="catering-product-group" key={category.id} aria-labelledby={`catering-${category.id}`}>
            <h2 className="serif" id={`catering-${category.id}`}>{category.name[language]}</h2>
            <div className="catering-product-grid">
              {category.products.map(item => <ProductCard key={item.id} item={item} language={language} euro={euro} />)}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

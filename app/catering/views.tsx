import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { catalog, grill, meta, pathFor, photo, price, shop, site, topic } from './catalog';
import './catering.css';

function Schema({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}} />;
}

const business = {
  '@type':'CafeOrCoffeeShop', '@id':site+'/#kiikku', name:'Kahvila Kiikku', url:site,
  telephone:'+358444937528', email:'kahvilakiikku@gmail.com', image:site+'/images/kiikku-catering.webp',
  address:{'@type':'PostalAddress', streetAddress:'Hupisaarten kaupunginpuisto', postalCode:'90100', addressLocality:'Oulu', addressCountry:'FI'}
};

function Page({children}: {children:ReactNode}) {
  return <main className="kiikku-food">
    <nav><div className="container">
      <a href="/"><img src="/images/kiikku-logo.png" alt="Kahvila Kiikku – etusivu" width="130" height="48" /></a>
      <a href="/catering">Catering</a><a href={shop}>Verkkokauppa →</a>
    </div></nav>
    <div className="container">{children}</div>
    <footer><div className="container">
      <strong>Kahvila Kiikku · Hupisaaret, Oulu</strong>
      <a href="tel:+358444937528">044 493 7528</a>
      <a href="mailto:kahvilakiikku@gmail.com">kahvilakiikku@gmail.com</a>
    </div></footer>
  </main>;
}

function Contact() {
  return <aside><h2 className="serif">Pyydä catering-tarjous</h2>
    <p>Kerro tilaisuuden päivä, paikka, vierasmäärä ja toiveesi tarjoiluista. Mainitse myös, jos tarvitset astioita tai kuljetuksen.</p>
    <a href="mailto:kahvilakiikku@gmail.com?subject=Catering-tarjouspyynt%C3%B6">kahvilakiikku@gmail.com</a> · <a href="tel:+358444937528">044 493 7528</a>
  </aside>;
}

export async function CateringHome() {
  const {categories,products} = await catalog();
  const featured = products.find(p=>p.id===grill);
  return <Page>
    <Schema data={{'@context':'https://schema.org','@type':'Service',name:'Kiikun catering ja pitopalvelu',areaServed:'Oulu',provider:business,url:site+'/catering'}} />
    <section className="food-lead">
      <div><h1 className="serif">Catering ja pitopalvelu Oulussa</h1>
        <p>Tilaa Kahvila Kiikusta aamupala työpaikalle, juhlapöytä kotiin tai tarjoilut muistotilaisuuteen. Voit noutaa tilauksen Hupisaarilta tai valita kuljetuksen verkkokaupassa.</p>
        <a className="primary" href={shop}>Avaa verkkokauppa →</a>
      </div>
      <img src="/images/kiikku-catering.webp" alt="Kahvila Kiikun catering-tarjoiluja" />
    </section>
    <h2 className="serif">Menut, astiat ja palvelut</h2>
    <div className="food-grid">
      {categories.map(c=>{
        const item=products.find(p=>p.id!==grill && p.category_ids.includes(c.id) && photo(p));
        return <a key={c.id} href={topic(c).path}>
          {item && <img loading="lazy" src={photo(item)} alt={item.name} />}
          <strong>{c.name} →</strong>
        </a>;
      })}
    </div>
    {featured && <p><a className="food-link" href={pathFor(featured)}>Grilli-ilta Kiikun pergolassa · {featured.name} →</a></p>}
    <Contact />
  </Page>;
}

export async function categoryFor(slug:string) {
  const {categories,products}=await catalog();
  const category=categories.find(c=>topic(c).path==='/catering/'+encodeURIComponent(slug));
  if(!category) notFound();
  return {...topic(category), products:products.filter(p=>p.category_ids.includes(category.id))};
}
export async function CategoryPage({slug}:{slug:string}) {
  const {title,intro,products}=await categoryFor(slug);
  return <Page>
    <a className="food-link" href="/catering">← Kaikki tuoteryhmät</a>
    <h1 className="serif">{title}</h1><p>{intro}</p>
    <div className="food-grid">{products.map(p=>
      <a key={p.id} href={pathFor(p)}>
        {photo(p) && <img loading="lazy" src={photo(p)} alt={p.name} />}
        <strong>{p.name}</strong><span>{price(p)} →</span>
      </a>)}</div>
    <a className="primary" href={shop}>Avaa verkkokauppa →</a>
    <Contact />
  </Page>;
}
async function productFor(id:string) {
  const product=(await catalog()).products.find(p=>p.id===id);
  if(!product) notFound();
  return product;
}
export async function productMeta(id:string) {
  const p=await productFor(id);
  const description=[p.name,price(p),p.description,'Kahvila Kiikku, Oulu'].filter(Boolean).join(' · ').replace(/\s+/g,' ').slice(0,160);
  return meta(p.name+' Oulu | Kahvila Kiikku',description,pathFor(p),photo(p));
}
export async function ProductPage({id}:{id:string}) {
  const p=await productFor(id);
  const group=(await catalog()).categories.find(c=>p.category_ids.includes(c.id));
  const order=shop+'/p/'+encodeURIComponent(id)+'?lang=fi';
  return <Page>
    <Schema data={{'@context':'https://schema.org','@type':'Product',name:p.name,description:p.description,
      image:photo(p)||undefined,url:site+pathFor(p),sku:p.id,
      offers:Number(p.base_price)>0 ? {'@type':'Offer',price:p.base_price,priceCurrency:'EUR',url:order,seller:business} : undefined}} />
    <a className="food-link" href={group?topic(group).path:'/catering'}>← {group?.name || 'Catering'}</a>
    <section className="food-lead">
      <div><h1 className="serif">{p.name}</h1>
        <strong>{price(p)}</strong>
        <p className="food-details">{p.description}</p>
        {p.min_qty>1 && <p>Vähimmäistilaus {p.min_qty} {p.order_unit==='henkilo'?'hlö':p.order_unit}</p>}
        <a className="primary" href={order}>Katso tuote verkkokaupassa →</a>
      </div>
      {photo(p) && <img src={photo(p)} alt={p.name} />}
    </section>
    <Contact />
  </Page>;
}

import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { catalog, grill, meta, pathFor, photo, price, unit, shop, site, topic } from './catalog';
import './catering.css';
import { englishProduct, englishCategory } from './english';

const link=(path:string,en:boolean)=>en?'/en'+path:path;
const storeUrl=(en:boolean)=>shop+'?lang='+(en?'en':'fi');
async function menu(en:boolean) {
  const data=await catalog();
  if(!en) return data;
  return {categories:data.categories.map(c=>({...c,name:englishCategory(c.slug,c.name)})),
    products:data.products.map(p=>englishProduct(p))};
}

function Schema({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}} />;
}

const business = {
  '@type':'CafeOrCoffeeShop', '@id':site+'/#kiikku', name:'Kahvila Kiikku', url:site,
  telephone:'+358444937528', email:'kahvilakiikku@gmail.com', image:site+'/images/kiikku-catering.webp',
  address:{'@type':'PostalAddress', streetAddress:'Hupisaarten kaupunginpuisto', postalCode:'90100', addressLocality:'Oulu', addressCountry:'FI'}
};

function Page({children,en,path}: {children:ReactNode; en:boolean; path:string}) {
  return <main lang={en?"en":"fi"} className="kiikku-food">
    <nav><div className="container">
      <a href={en?"/?lang=en":"/"}><img src="/images/kiikku-logo.png" alt={en?"Kahvila Kiikku – home":"Kahvila Kiikku – etusivu"} width="130" height="48" /></a>
      <a href={link('/catering',en)}>Catering</a>
      <a href={storeUrl(en)}>{en?'Shop':'Verkkokauppa'} →</a>
      <span className="food-lang">
        <a href={path} lang="fi" aria-label="Suomi" aria-current={!en?'page':undefined}>FIN</a>
        <a href={link(path,true)} lang="en" aria-label="English" aria-current={en?'page':undefined}>ENG</a>
      </span>
    </div></nav>
    <div className="container">{children}</div>
    <footer><div className="container">
      <strong>Kahvila Kiikku · Hupisaaret, Oulu</strong>
      <a href="tel:+358444937528">044 493 7528</a>
      <a href="mailto:kahvilakiikku@gmail.com">kahvilakiikku@gmail.com</a>
    </div></footer>
  </main>;
}

function Contact({en}:{en:boolean}) {
  return <aside><h2 className="serif">{en?'Request a catering quote':'Pyydä catering-tarjous'}</h2>
    <p>{en?'Tell us the date, venue, number of guests and what you’d like to serve. Let us know if you need tableware or delivery.':'Kerro tilaisuuden päivä, paikka, vierasmäärä ja toiveesi tarjoiluista. Mainitse myös, jos tarvitset astioita tai kuljetuksen.'}</p>
    <a href={'mailto:kahvilakiikku@gmail.com?subject='+(en?'Catering%20quote':'Catering-tarjouspyynt%C3%B6')}>kahvilakiikku@gmail.com</a> · <a href="tel:+358444937528">044 493 7528</a>
  </aside>;
}

export async function CateringHome({en=false}:{en?:boolean}) {
  const {categories,products} = await menu(en);
  const featured = products.find(p=>p.id===grill);
  return <Page en={en} path="/catering">
    <Schema data={{'@context':'https://schema.org','@type':'Service',name:en?'Kiikku catering':'Kiikun catering ja pitopalvelu',areaServed:'Oulu',provider:business,url:site+link('/catering',en)}} />
    <section className="food-lead">
      <div><h1 className="serif">{en?'Catering in Oulu':'Catering ja pitopalvelu Oulussa'}</h1>
        <p>{en?'Order breakfast for the office, a buffet for a party at home or refreshments for a memorial reception. Pick up your order from Kahvila Kiikku in Hupisaaret or choose delivery in the shop.':'Tilaa Kahvila Kiikusta aamupala työpaikalle, juhlapöytä kotiin tai tarjoilut muistotilaisuuteen. Voit noutaa tilauksen Hupisaarilta tai valita kuljetuksen verkkokaupassa.'}</p>
        <a className="primary" href={storeUrl(en)}>{en?'Open shop →':'Avaa verkkokauppa →'}</a>
      </div>
      <img src="/images/kiikku-catering.webp" alt={en?'Catering by Kahvila Kiikku':'Kahvila Kiikun catering-tarjoiluja'} />
    </section>
    <h2 className="serif">{en?'Menus, tableware and services':'Menut, astiat ja palvelut'}</h2>
    <div className="food-grid">
      {categories.map(c=>{
        const item=products.find(p=>p.id!==grill && p.category_ids.includes(c.id) && photo(p));
        return <a key={c.id} href={link(topic(c).path,en)}>
          {item && <img loading="lazy" src={photo(item)} alt={item.name} />}
          <strong>{c.name} →</strong>
        </a>;
      })}
    </div>
    {featured && <p><a className="food-link" href={link(pathFor(featured),en)}>{en?'Barbecue in Kiikku’s pergola':'Grilli-ilta Kiikun pergolassa'} · {featured.name} →</a></p>}
    <Contact en={en} />
  </Page>;
}

export async function categoryFor(slug:string,en=false) {
  const {categories,products}=await menu(en);
  const category=categories.find(c=>topic(c).path==='/catering/'+encodeURIComponent(slug));
  if(!category) notFound();
  return {...topic(category), ...(en?{title:category.name,intro:'Browse the selection below. Open a product to see what’s included and check the minimum order.'}:{}), products:products.filter(p=>p.category_ids.includes(category.id))};
}
export async function CategoryPage({slug,en=false}:{slug:string;en?:boolean}) {
  const {title,intro,products,path}=await categoryFor(slug,en);
  return <Page en={en} path={path}>
    <a className="food-link" href={link("/catering",en)}>{en?'← All categories':'← Kaikki tuoteryhmät'}</a>
    <h1 className="serif">{title}</h1><p>{intro}</p>
    <div className="food-grid">{products.map(p=>
      <a key={p.id} href={link(pathFor(p),en)}>
        {photo(p) && <img loading="lazy" src={photo(p)} alt={p.name} />}
        <strong>{p.name}</strong><span>{price(p,en)} →</span>
      </a>)}</div>
    <a className="primary" href={storeUrl(en)}>{en?'Open shop →':'Avaa verkkokauppa →'}</a>
    <Contact en={en} />
  </Page>;
}
async function productFor(id:string,en=false) {
  const product=(await menu(en)).products.find(p=>p.id===id);
  if(!product) notFound();
  return product;
}
export async function productMeta(id:string,en=false) {
  const p=await productFor(id,en);
  const description=[p.name,price(p,en),p.description,'Kahvila Kiikku, Oulu'].filter(Boolean).join(' · ').replace(/\s+/g,' ').slice(0,160);
  return meta(p.name+' Oulu | Kahvila Kiikku',description,link(pathFor(p),en),photo(p),en);
}
export async function ProductPage({id,en=false}:{id:string;en?:boolean}) {
  const p=await productFor(id,en);
  const group=(await menu(en)).categories.find(c=>p.category_ids.includes(c.id));
  const order=shop+'/p/'+encodeURIComponent(id)+(en?'?lang=en':'?lang=fi');
  return <Page en={en} path={pathFor(p)}>
    <Schema data={{'@context':'https://schema.org','@type':'Product',name:p.name,description:p.description,
      image:photo(p)||undefined,url:site+link(pathFor(p),en),sku:p.id,
      offers:Number(p.base_price)>0 ? {'@type':'Offer',price:p.base_price,priceCurrency:'EUR',url:order,seller:business} : undefined}} />
    <a className="food-link" href={link(group?topic(group).path:'/catering',en)}>← {group?.name || 'Catering'}</a>
    <section className="food-lead">
      <div><h1 className="serif">{p.name}</h1>
        <strong>{price(p,en)}</strong>
        <p className="food-details">{p.description}</p>
        {p.min_qty>1 && <p>{en?'Minimum order':'Vähimmäistilaus'} {p.min_qty} {unit(p,en,true)}</p>}
        <a className="primary" href={order}>{en?'View in shop →':'Katso tuote verkkokaupassa →'}</a>
      </div>
      {photo(p) && <img src={photo(p)} alt={p.name} />}
    </section>
    <Contact en={en} />
  </Page>;
}

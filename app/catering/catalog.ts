import { cache } from 'react';

export const site = 'https://www.kiikku.fi';
export const shop = 'https://quickbar.fi/t/kiikkucatering';
export const grill = 'kiikku-moonlight-barbeque';
export type Category = { id: string; slug: string; name: string; description?: string };
export type Product = {
  id: string; name: string; description?: string; image_url?: string;
  base_price: number; order_unit: string; min_qty: number; party_size_max?: number;
  category_ids: string[]; lead_hours?: number;
};
type Catalog = { categories: Category[]; products: Product[] };

export const catalog = cache(async (): Promise<Catalog> => {
  const key = process.env.QUICKBAR_CATALOG_PUBLISHABLE_KEY;
  if (!key) throw new Error('QuickBar catalog configuration missing');
  const response = await fetch('https://uxqxaeftcbpdbkzhomrp.supabase.co/rest/v1/rpc/webshop_storefront_bootstrap?p_slug=kiikun-catering', {
    headers: { apikey: key }, next: { revalidate: 300 }, signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error('QuickBar catalog HTTP ' + response.status);
  const data = await response.json();
  if (!data.ok || data.organization?.slug !== 'kiikun-catering' ||
      !Array.isArray(data.categories) || !Array.isArray(data.products)) throw new Error('Invalid Kiikku catalog');
  return data;
});

const topics: Record<string, [string,string,string]> = {
  'juhlapoydat': ['juhlat','Pitopalvelu juhliin Oulussa','Valitse tarjoilut syntymäpäiville, valmistujaisiin tai sukujuhliin. Kerro tarjouspyynnössä vierasmäärä ja juhlapaikka, niin voimme suunnitella myös kuljetuksen ja kattauksen.'],
  'muistotilaisuudet': ['muistotilaisuudet','Muistotilaisuuden tarjoilut Oulussa','Valitse läheistesi kanssa vierasmäärään sopiva menu. Jos tarvitset apua tarjoilujen tai astioiden määrän arvioinnissa, voit soittaa meille tai pyytää tarjouksen sähköpostilla.'],
  'kokous-ja-kahvituspaketit': ['kokoukset','Kokoustarjoilut Oulussa','Tilaa kahvitus aamun palaveriin, koulutuspäivään tai iltapäivän asiakastapaamiseen. Merkitse tilaukseen aika, jolloin tarjoilut tarvitaan, sekä toimituspaikan tarkka osoite.'],
  'aamiaiset-ja-brunssit': ['aamupalat','Aamupalat ja brunssit Oulussa','Aloita työpäivä yhteisellä aamiaisella tai kokoa ystävät viikonloppubrunssille. Vertaa menujen sisältöjä ja henkilökohtaisia hintoja ennen tilaamista.'],
  'joulupoyta': ['joulupoyta','Joulucatering Oulussa','Suunnittele yrityksen pikkujoulut tai perheen joulupöytä. Voit valita valmiin menun tai täydentää omaa joulupöytääsi yksittäisillä herkuilla.'],
  'astiat-ja-kalusteet': ['astiavuokraus','Astiavuokraus Oulussa','Valitse valmis astiasto vierasmäärän mukaan tai täydennä kattausta yksittäisillä astioilla. Tarkista palautus ja pesupalvelu tilausta tehdessäsi.']
};
export function topic(c: Category) {
  const [slug,title,intro] = topics[c.slug] || [c.slug,c.name + ' – catering Oulussa',c.description || 'Valitse tarjoilut ja tarkista tilausmäärät. Voit yhdistää saman tilauksen tuotteita eri ryhmistä.'];
  return { path: '/catering/' + encodeURIComponent(slug), title, intro };
}
export function pathFor(p: Product) {
  return p.id === grill ? '/moonlight-barbeque' : '/catering/tuote/' + encodeURIComponent(p.id);
}
export function photo(p: Product) {
  if (!p.image_url) return '';
  try {
    const url = new URL(p.image_url, 'https://quickbar.fi');
    return url.protocol === 'https:' ? url.href : '';
  } catch { return ''; }
}
export function unit(p:Product,en:boolean,plural=false) {
  if(!en) return p.order_unit==='henkilo'?'hlö':p.order_unit;
  if(p.order_unit==='henkilo') return plural?'people':'person';
  return (p.order_unit==='pkt'?'pack':'item')+(plural?'s':'');
}
export function price(p:Product,en=false) {
  if(Number(p.base_price)<=0) return en?'Request a quote':'Pyydä tarjous';
  return Number(p.base_price).toLocaleString(en?'en-IE':'fi-FI',{style:'currency',currency:'EUR'})+' / '+unit(p,en);
}
export function meta(title: string, description: string, path: string, image?: string,en=false) {
  const url = site + path;
  return { title, description, alternates:{ canonical:url,languages:{fi:site+path.replace(/^\/en\//,"/"),en:site+"/en"+path.replace(/^\/en\//,"/")} }, openGraph:{title,description,url,locale:en?'en_GB':'fi_FI',images:image ? [image] : []} };
}

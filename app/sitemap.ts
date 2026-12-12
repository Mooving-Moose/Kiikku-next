import type { MetadataRoute } from 'next';
import { catalog,site,topic,pathFor } from './catering/catalog';
import { client } from '../sanity/lib/client';
export const revalidate=300;
export default async function sitemap():Promise<MetadataRoute.Sitemap> {
  const {categories,products}=await catalog();
  const posts=await client.fetch<string[]>('*[_type=="blogPost" && defined(slug.current)].slug.current');
  const paths=['/','/catering',...categories.map(c=>topic(c).path),...products.map(pathFor),
    ...posts.map(slug=>'/blogi/'+encodeURIComponent(slug))];
  return Array.from(new Set(paths)).map(path=>({url:site+path}));
}

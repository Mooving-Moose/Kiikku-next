import { site } from './catering/catalog';
export default function robots() {
  return {rules:{userAgent:'*',allow:'/',disallow:'/studio'},sitemap:site+'/sitemap.xml'};
}

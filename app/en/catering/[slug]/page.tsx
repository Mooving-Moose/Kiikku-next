import { CategoryPage,categoryFor } from '../../../catering/views';
import { meta } from '../../../catering/catalog';
type Props={params:{slug:string}};
export const revalidate=300;
export async function generateMetadata({params}:Props) {
  const c=await categoryFor(params.slug,true);
  return meta(c.title+' | Kahvila Kiikku',c.intro,'/en'+c.path,undefined,true);
}
export default function Page({params}:Props) { return <CategoryPage en slug={params.slug}/>; }

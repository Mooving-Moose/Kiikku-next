import { CategoryPage,categoryFor } from '../views';
import { meta } from '../catalog';
type Props={params:{slug:string}};
export const revalidate=300;
export async function generateMetadata({params}:Props) {
  const c=await categoryFor(params.slug);
  return meta(c.title+' | Kahvila Kiikku',c.intro,c.path);
}
export default function Page({params}:Props) { return <CategoryPage slug={params.slug}/>; }

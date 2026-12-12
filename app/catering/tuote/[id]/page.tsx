import { redirect } from 'next/navigation';
import { ProductPage,productMeta } from '../../views';
import { grill } from '../../catalog';
type Props={params:{id:string}};
export const revalidate=300;
export function generateMetadata({params}:Props) { return productMeta(params.id); }
export default function Page({params}:Props) {
  if(params.id===grill) redirect('/moonlight-barbeque');
  return <ProductPage id={params.id}/>;
}

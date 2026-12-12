import { redirect } from 'next/navigation';
import { ProductPage,productMeta } from '../../../../catering/views';
import { grill } from '../../../../catering/catalog';
type Props={params:{id:string}};
export const revalidate=300;
export function generateMetadata({params}:Props) { return productMeta(params.id,true); }
export default function Page({params}:Props) {
  if(params.id===grill) redirect('/en/moonlight-barbeque');
  return <ProductPage en id={params.id}/>;
}

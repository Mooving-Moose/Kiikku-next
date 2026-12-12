import { grill } from '../../catering/catalog';
import { ProductPage,productMeta } from '../../catering/views';
export const revalidate=300;
export function generateMetadata() { return productMeta(grill,true); }
export default function Page() { return <ProductPage en id={grill}/>; }

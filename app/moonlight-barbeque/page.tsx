import { grill } from '../catering/catalog';
import { ProductPage,productMeta } from '../catering/views';
export const revalidate=300;
export function generateMetadata() { return productMeta(grill); }
export default function Page() { return <ProductPage id={grill}/>; }

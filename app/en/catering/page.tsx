import { CateringHome } from '../../catering/views';
import { meta,site } from '../../catering/catalog';
export const revalidate=300;
export const metadata=meta('Catering in Oulu | Kahvila Kiikku','Explore breakfast, meeting and party menus, tableware hire and delivery in Oulu.','/en/catering',site+'/images/kiikku-catering.webp',true);
export default function Page(){return <CateringHome en/>;}
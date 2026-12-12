import { CateringHome } from './views';
import { meta,site } from './catalog';
export const revalidate = 300;
export const metadata=meta('Catering Oulu – pitopalvelu juhliin ja kokouksiin | Kahvila Kiikku','Tutustu Kiikun juhlamenuihin, kokoustarjoiluihin, aamupaloihin ja astiavuokraukseen. Katso hinnat ja tilaa nouto tai kuljetus Oulussa.','/catering',site+'/images/kiikku-catering.webp');
export default function Page(){return <CateringHome/>;}

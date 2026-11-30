import type { Metadata } from 'next';
import CateringCatalog from './CateringCatalog';

export const metadata: Metadata = {
  title: 'Kiikun Catering | Tarjoilut juhliin ja kokouksiin Oulussa',
  description: 'Tutustu Kiikun Cateringin tarjoiluihin, vuokra-astioihin ja kuljetuspalveluihin. Pyydä tarjous tilaisuuteesi Oulussa.',
  alternates: {
    canonical: 'https://www.kiikku.fi/catering',
    languages: { fi: 'https://www.kiikku.fi/catering', en: 'https://www.kiikku.fi/catering?lang=en' },
  },
};

export default function CateringPage({ searchParams }: { searchParams: { lang?: string | string[] } }) {
  return <CateringCatalog language={searchParams.lang === 'en' ? 'en' : 'fi'} />;
}

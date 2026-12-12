import type { Metadata } from 'next';
import './globals.css';
import { Analytics } from '@vercel/analytics/react';

export const metadata: Metadata = {
  title: 'Kahvila Kiikku – kahvila ja catering Oulussa',
  description:
    'Kahvila Kiikku Oulun Hupisaarilla. Tule kahville, varaa grilli-ilta tai tilaa pitopalvelu juhliin ja kokouksiin. Tutustu catering-menuihin ja hintoihin.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fi">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
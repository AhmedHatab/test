import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { languages } from '../i18n/settings';
import { LanguageProvider } from '../contexts/LanguageContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'LMS Platform',
  description: 'Professional Learning Management System',
};

export async function generateStaticParams() {
  return languages.map((lng) => ({ lng }));
}

export default function RootLayout({
  children,
  params: { lng },
}: {
  children: React.ReactNode;
  params: { lng: string };
}) {
  const dir = lng === 'ar' ? 'rtl' : 'ltr';
  
  return (
    <html lang={lng} dir={dir}>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200`}>
        <LanguageProvider initialLanguage={lng}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
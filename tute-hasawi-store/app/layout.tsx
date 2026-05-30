import type { Metadata } from 'next';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'التوت الحساوي | Al-Hasa Berries',
  description: 'متجر التوت الحساوي العضوي، أجود المنتجات الطبيعية من مزارع الأحساء.',
  openGraph: {
    title: 'التوت الحساوي | Al-Hasa Berries',
    description: 'متجر التوت الحساوي العضوي، أجود المنتجات الطبيعية من مزارع الأحساء.',
    url: 'https://tute-hasawi.com',
    siteName: 'التوت الحساوي',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1590005354167-6da97ce23110?auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

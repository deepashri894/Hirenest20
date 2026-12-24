import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BackToTop from '@/components/BackToTop';
import MotionProvider from '@/components/MotionProvider';
import { BrandIntroOverlay } from '@/components/BrandLoader';
import ChristmasCelebration from '@/components/ChristmasCelebration';
import { site } from '@/lib/config';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });

const description =
  'HireNest is an overseas placement consultancy offering international job placement, internships and recruitment services for freshers and job seekers in Kuwait, Thailand, Dubai, Mauritius, India, Maldives and Hong Kong.';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'HireNest | Overseas Placement Consultancy & International Job Placement', template: '%s | HireNest' },
  description,
  keywords: ['Overseas Placement Consultancy', 'International Job Placement', 'Abroad Job Opportunities', 'Overseas Recruitment Agency', 'Job Consultancy in India', 'International Recruitment Services', 'Foreign Job Opportunities for Freshers'],
  openGraph: { title: 'HireNest – Connecting Talent to Global Opportunities', description, url: site.url, siteName: 'HireNest', images: ['/logo.png'], type: 'website' },
  icons: { icon: '/logo-icon.png' },
};

export default function RootLayout({ children }) {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'EmploymentAgency',
    name: 'HireNest',
    url: site.url,
    logo: `${site.url}/logo.png`,
    description,
    sameAs: [site.instagram],
    telephone: site.phone,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2nd Floor K.P Complex, Near Bank of Baroda, Main road',
      addressLocality: 'Puttur taluk, Dakshina Kannada',
      postalCode: '574201',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
  };
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <MotionProvider>
          <BrandIntroOverlay />
          <ChristmasCelebration />
          <Header />
          <main>{children}</main>
          <Footer />
          <BackToTop />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}

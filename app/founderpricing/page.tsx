import type { Metadata } from 'next';
import SaysoNavbar from '@/components/landing/SaysoNavbar';
import { Footer } from '@/components/landing/Footer';
import { FounderPricingSection } from '@/components/landing/FounderPricingSection';
import { DemoCalendarProvider } from '@/app/context/landing/DemoCalendarContext';
import { siteUrl } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Early Access Pricing',
  description:
    'One price for your whole team, every Sayso product included for every agent, plus Real Play and Bailey Coach when they launch. Lock in lifetime Early Access Pricing before public launch.',
  alternates: {
    canonical: `${siteUrl}/founderpricing/`,
  },
  // Noindex: time-limited promo that overlaps /pricing/. When the program closes,
  // replace this with a 301 redirect to /pricing/. follow:true keeps links crawlable.
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Early Access Pricing | Sayso',
    description:
      'One price for your whole team, every Sayso product included for every agent, plus Real Play and Bailey Coach when they launch. Lock in lifetime Early Access Pricing before public launch.',
    url: `${siteUrl}/founderpricing/`,
    type: 'website',
    images: [
      {
        url: '/images/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Sayso Early Access Pricing',
      },
    ],
  },
  twitter: {
    title: 'Early Access Pricing | Sayso',
    description:
      'One price for your whole team, every Sayso product included for every agent, plus Real Play and Bailey Coach when they launch. Lock in lifetime Early Access Pricing before public launch.',
    images: ['/images/og-default.png'],
  },
};

export default function FounderPricingPage() {
  return (
    <DemoCalendarProvider>
      <div className="relative min-h-screen bg-[#F4F4F5] text-[#10233A]">
        <SaysoNavbar />
        <main>
          <FounderPricingSection />
        </main>
        <Footer />
      </div>
    </DemoCalendarProvider>
  );
}

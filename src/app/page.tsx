import type { Metadata } from 'next';
import { Hero } from '@/components/hero/Hero';
import { NetworkSection } from '@/components/marketing/NetworkSection';
import {
  FeaturedBrokersSection,
  WhyAavasSection,
  HowItWorksSection,
  BecomeBrokerSection,
  TestimonialsSection,
  FAQSection,
  ContactSection,
} from '@/components/marketing/Sections';

export const metadata: Metadata = {
  title: 'AAVAS — Find Your Perfect Home | Premium Real Estate India',
  description:
    'AAVAS is India\'s most premium real estate platform. Browse curated luxury homes, connect with verified brokers, and find your perfect home across 38+ cities.',
  keywords: ['luxury real estate india', 'premium homes', 'verified brokers', 'buy property india'],
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <NetworkSection />
      <FeaturedBrokersSection />
      <WhyAavasSection />
      <HowItWorksSection />
      <BecomeBrokerSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}

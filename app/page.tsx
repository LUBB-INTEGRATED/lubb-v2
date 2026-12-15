import HeroSection from '@/components/HeroSection';
import CredibilityStrip from '@/components/CredibilityStrip';
import IntroSection from '@/components/IntroSection';
import AnimatedServicesSection from '@/components/AnimatedServicesSection';
import FeaturedWork from '@/components/FeaturedWork';
import ProcessSection from '@/components/ProcessSection';
import WhyLubbSection from '@/components/WhyLubbSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />
      {/* 2. Trusted By */}
      <CredibilityStrip />
      {/* 3. Introduction */}
      <IntroSection />
      {/* 4. Capabilities / Animated Services */}
      <AnimatedServicesSection />
      {/* 5. Selected Work */}
      <FeaturedWork />
      {/* 6. Our Approach */}
      <ProcessSection />
      {/* 7. Why LUBB */}
      <WhyLubbSection />
      {/* 8. Testimonials */}
      <TestimonialsSection />
      {/* 9. Contact */}
      <ContactSection />
    </>
  );
}

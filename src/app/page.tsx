import { TopBanner } from '@/components/landing/top-banner';
import { Hero } from '@/components/landing/hero';
import { ProblemSolution } from '@/components/landing/problem-solution';
import { ProductShowcase } from '@/components/landing/product-showcase';
import { BeforeAfter } from '@/components/landing/before-after';
import { ForWhom } from '@/components/landing/for-whom';
import { HowItWorks } from '@/components/landing/how-it-works';
import { BonusSection } from '@/components/landing/bonus-section';
import { Testimonials } from '@/components/landing/testimonials';
import { PricingSection } from '@/components/landing/pricing-section';
import { FAQ } from '@/components/landing/faq';
import { FinalCTA } from '@/components/landing/final-cta';
import { Footer } from '@/components/landing/footer';
import { FloatingCTA } from '@/components/landing/floating-cta';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-background text-foreground">
      <TopBanner />
      <main className="flex-grow">
        <Hero />
        <ProblemSolution />
        <ProductShowcase />
        <BeforeAfter />
        <ForWhom />
        <HowItWorks />
        <BonusSection />
        <Testimonials />
        <PricingSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingCTA />
      <Toaster />
    </div>
  );
}

import { Navbar } from '@/components/landing/navbar';
import { Hero } from '@/components/landing/hero';
import { ProblemSolution } from '@/components/landing/problem-solution';
import { ProductShowcase } from '@/components/landing/product-showcase';
import { BonusSection } from '@/components/landing/bonus-section';
import { PricingSection } from '@/components/landing/pricing-section';
import { FAQ } from '@/components/landing/faq';
import { Footer } from '@/components/landing/footer';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <ProblemSolution />
        <ProductShowcase />
        <BonusSection />
        <PricingSection />
        <FAQ />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
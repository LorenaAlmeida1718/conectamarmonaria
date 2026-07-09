import { Navbar } from '@/components/landing/navbar';
import { Hero } from '@/components/landing/hero';
import { Products } from '@/components/landing/products';
import { Gallery } from '@/components/landing/gallery';
import { ContactCTA } from '@/components/landing/contact-cta';
import { Footer } from '@/components/landing/footer';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Products />
        <Gallery />
        <ContactCTA />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

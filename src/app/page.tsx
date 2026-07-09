import { Navbar } from '@/components/landing/navbar';
import { Hero } from '@/components/landing/hero';
import { Benefits } from '@/components/landing/benefits';
import { Products } from '@/components/landing/products';
import { Gallery } from '@/components/landing/gallery';
import { ContactCTA } from '@/components/landing/contact-cta';
import { Footer } from '@/components/landing/footer';
import { FloatingWhatsApp } from '@/components/landing/floating-whatsapp';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Benefits />
        <Products />
        <Gallery />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Toaster />
    </div>
  );
}

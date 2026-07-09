import { Navbar } from '@/components/landing/navbar';
import { Hero } from '@/components/landing/hero';
import { Benefits } from '@/components/landing/benefits';
import { Products } from '@/components/landing/products';
import { Gallery } from '@/components/landing/gallery';
import { ContactForm } from '@/components/landing/contact-form';
import { ContactCTA } from '@/components/landing/contact-cta';
import { Footer } from '@/components/landing/footer';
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
        <ContactForm />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

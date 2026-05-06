'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button after scrolling 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div 
      className={cn(
        "fixed bottom-6 left-0 right-0 z-50 px-4 transition-all duration-500 md:hidden",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
      )}
    >
      <Button 
        className="w-full h-14 bg-primary text-white font-bold text-lg rounded-2xl shadow-[0_10px_30px_rgba(34,197,94,0.4)] border-2 border-white/20"
        asChild
      >
        <a href="#precos">
          <ShoppingCart className="mr-2 h-5 w-5" /> QUERO O MEU PACK AGORA
        </a>
      </Button>
    </div>
  );
}

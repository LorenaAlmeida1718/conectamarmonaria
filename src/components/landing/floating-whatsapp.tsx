'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <a
      href="#"
      className={cn(
        "fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.25)] hover:bg-[#20ba5a] hover:scale-110 active:scale-95 transition-all duration-300",
        isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
      )}
      aria-label="Atendimento via WhatsApp"
    >
      {/* Pulse effect */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75 animate-ping -z-10"></span>
      
      <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.025-5.125-2.887-6.991C16.581 1.884 14.1 1.857 12.005 1.857c-5.437 0-9.863 4.413-9.866 9.865-.001 1.745.457 3.447 1.328 4.966L2.477 20.3l3.855-1.012z"/>
        <path d="M16.924 13.916c-.27-.135-1.597-.788-1.845-.878-.248-.09-.43-.136-.61.135-.18.27-.697.878-.855 1.058-.158.18-.315.2-.585.065-2.032-1.019-3.327-2.128-4.52-4.175-.27-.464.27-.43.771-1.43.082-.165.041-.31-.02-.444-.06-.135-.61-1.472-.836-2.015-.22-.53-.443-.457-.61-.466-.157-.008-.337-.01-.518-.01-.18 0-.472.067-.72.337-.247.27-.945.922-.945 2.247s.965 2.607 1.1 2.787c.135.18 1.9 2.9 4.606 4.07.644.277 1.147.443 1.54.568.647.206 1.237.177 1.703.107.519-.078 1.597-.652 1.822-1.282.225-.63.225-1.17.157-1.282-.068-.112-.248-.18-.518-.315z"/>
      </svg>
    </a>
  );
}

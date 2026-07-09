
import { Image as ImageIcon } from 'lucide-react';

export function Gallery() {
  const placeholders = Array.from({ length: 8 });

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-primary mb-4 uppercase italic">Confira Nosso Trabalho</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">
            Veja algumas das peças e projetos entregues para nossos clientes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {placeholders.map((_, i) => (
            <div 
              key={i} 
              className="relative aspect-square overflow-hidden rounded-[2rem] border-4 border-dashed border-slate-200 bg-slate-100 flex flex-col items-center justify-center p-6 text-slate-400 hover:border-primary/50 hover:text-slate-500 transition-all duration-300 shadow-sm"
            >
              <ImageIcon className="h-12 w-12 stroke-[1.5] mb-3 text-slate-300" />
              <span className="font-black uppercase text-[10px] md:text-xs tracking-wider">
                Foto do Projeto
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

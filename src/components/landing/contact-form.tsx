'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MessageCircle } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Por favor, informe seu nome.' }),
  service: z.string().min(1, { message: 'Selecione o tipo de serviço.' }),
  details: z.string().min(5, { message: 'Conte-nos um pouco mais sobre o que precisa.' }),
});

export function ContactForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      service: '',
      details: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const phoneNumber = '559999999999'; // Substituir pelo número real da marmoraria
    const message = `Olá! Meu nome é *${values.name}*.\n\nPreciso de um orçamento para: *${values.service}*.\n\n*Detalhes/Medidas:* ${values.details}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  }

  return (
    <section id="orcamento" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-navy uppercase italic mb-4 leading-tight">
              Orçamento <span className="text-gold">Rápido</span>
            </h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs md:text-sm">
              Preencha os dados e receba o valor pelo WhatsApp
            </p>
          </div>

          <div className="bg-slate-50 p-6 md:p-12 rounded-[2rem] md:rounded-[3rem] border-2 border-slate-100 shadow-2xl">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 md:space-y-8">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-black text-navy uppercase text-[10px] md:text-xs tracking-widest">Seu Nome</FormLabel>
                      <FormControl>
                        <Input placeholder="Como podemos te chamar?" className="rounded-xl border-slate-200 h-12 md:h-14 text-sm md:text-base" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-black text-navy uppercase text-[10px] md:text-xs tracking-widest">O que você precisa?</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="rounded-xl border-slate-200 h-12 md:h-14 text-sm md:text-base">
                            <SelectValue placeholder="Selecione um serviço" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Pia de Cozinha">Pia de Cozinha</SelectItem>
                          <SelectItem value="Bancada Gourmet">Bancada Gourmet</SelectItem>
                          <SelectItem value="Escada">Escada</SelectItem>
                          <SelectItem value="Banheiro / Lavatório">Banheiro / Lavatório</SelectItem>
                          <SelectItem value="Revestimento">Revestimento</SelectItem>
                          <SelectItem value="Outro">Outro</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="details"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-black text-navy uppercase text-[10px] md:text-xs tracking-widest">Medidas ou Detalhes</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Ex: Pia de 1,50m em Granito São Gabriel com cuba gourmet..." 
                          className="rounded-xl border-slate-200 min-h-[120px] md:min-h-[150px] text-sm md:text-base" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="whatsapp-green w-full h-16 md:h-20 text-lg md:text-2xl font-black rounded-xl md:rounded-2xl shadow-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-3">
                  <MessageCircle className="h-6 w-6 md:h-8 md:w-8" /> ENVIAR PARA O WHATSAPP
                </Button>
                
                <p className="text-center text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-widest">
                  Atendimento rápido e personalizado
                </p>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}

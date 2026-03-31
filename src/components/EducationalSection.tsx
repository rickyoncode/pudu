import React from 'react';
import { MapPin, Info, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface EducationalSectionProps {
  product: Product;
}

export const EducationalSection: React.FC<EducationalSectionProps> = ({ product }) => {
  return (
    <section className="py-12 px-6 space-y-12 bg-stone-50">
      {/* Ficha Educativa */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <div className="flex items-center gap-2 text-stone-400 uppercase tracking-widest text-[10px] font-bold">
          <Info size={14} />
          <span>Ficha Territorial</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {product.facts.map((fact, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
              <p className="text-stone-600 text-sm leading-snug">{fact}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Mapa y Origen */}
      <div className="space-y-4">
        <div className="aspect-video rounded-3xl overflow-hidden grayscale opacity-80 border border-stone-200 relative">
          <img 
            src="https://picsum.photos/seed/valdivia-map/800/450" 
            alt="Mapa de la Región de los Ríos"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 bg-emerald-500 rounded-full animate-ping" />
            <div className="w-3 h-3 bg-emerald-500 rounded-full absolute" />
          </div>
        </div>
        <div className="flex items-center justify-between text-stone-500">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-emerald-600" />
            <span className="text-sm font-medium">{product.origin}</span>
          </div>
          <span className="text-[10px] uppercase tracking-widest">Región de los Ríos, Chile</span>
        </div>
      </div>

      {/* CTA Social */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="bg-stone-900 rounded-3xl p-8 text-center space-y-6 shadow-xl"
      >
        <h3 className="text-white text-xl font-serif italic">¿Ya armaste tu kit?</h3>
        <p className="text-stone-400 text-sm">Comparte tu creación y sé parte de nuestra comunidad phygital.</p>
        <button className="w-full py-4 bg-white text-black rounded-full font-bold flex items-center justify-center gap-2 hover:bg-stone-100 transition-colors">
          <Share2 size={18} />
          Compartir en Instagram
        </button>
      </motion.div>
    </section>
  );
};

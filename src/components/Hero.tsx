import React from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface HeroProps {
  product: Product;
}

export const Hero: React.FC<HeroProps> = ({ product }) => {
  return (
    <header className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src="https://picsum.photos/seed/pudu-forest/1080/1920"
          alt={product.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-stone-950" />
      </motion.div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="space-y-2"
        >
          <span className="text-emerald-400 text-xs uppercase tracking-[0.3em] font-bold">
            Colección Bosque Templado
          </span>
          <h1 className="text-white text-6xl font-serif italic leading-none">
            {product.name}
          </h1>
          <p className="text-stone-300 text-sm max-w-[280px] font-light leading-relaxed">
            {product.description}
          </p>
        </motion.div>
      </div>

      {/* Badge */}
      <div className="absolute top-8 right-8">
        <div className="w-16 h-16 rounded-full border border-white/20 backdrop-blur-sm flex items-center justify-center text-[8px] text-white uppercase tracking-tighter text-center leading-tight p-2">
          Hecho a mano en Reumén
        </div>
      </div>
    </header>
  );
};

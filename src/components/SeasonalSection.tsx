import React from 'react';
import { motion } from 'motion/react';
import { SeasonalData } from '../types';

interface SeasonalSectionProps {
  data: SeasonalData;
  season: string;
}

const seasonNames: Record<string, string> = {
  summer: 'Verano Austral',
  autumn: 'Otoño en el Bosque',
  winter: 'Invierno Valdiviano',
  spring: 'Primavera del Sur'
};

export const SeasonalSection: React.FC<SeasonalSectionProps> = ({ data, season }) => {
  return (
    <section className="py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif italic text-stone-800">El Objeto Vivo</h2>
          <span className="px-3 py-1 bg-stone-100 text-stone-500 text-[10px] uppercase tracking-widest rounded-full border border-stone-200">
            {seasonNames[season]}
          </span>
        </div>

        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl group">
          {data.video ? (
            <video
              src={data.video}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={data.image}
              alt={season}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-white/90 text-lg leading-relaxed font-light">
              {data.text}
            </p>
          </div>
        </div>
        
        <p className="text-stone-500 text-sm italic text-center">
          "El bosque cambia, el vínculo permanece."
        </p>
      </motion.div>
    </section>
  );
};

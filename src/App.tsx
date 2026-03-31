import { useEffect, useState } from 'react';
import { doc, getDoc, setDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, auth } from './firebase';
import { Product } from './types';
import { getSeason } from './lib/utils';
import { Hero } from './components/Hero';
import { AudioPlayer } from './components/AudioPlayer';
import { SeasonalSection } from './components/SeasonalSection';
import { EducationalSection } from './components/EducationalSection';
import { AdminDashboard } from './components/AdminDashboard';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, AlertCircle } from 'lucide-react';

const PUDU_MOCK: Product = {
  id: 'pudu-serie1',
  name: 'El Pudú',
  origin: 'Reumén, Región de los Ríos',
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  description: 'Un encuentro íntimo con el ciervo más pequeño del mundo, habitante silencioso de nuestras selvas valdivianas.',
  facts: [
    'Es el ciervo más pequeño del mundo.',
    'Habita en los bosques templados de Chile y Argentina.',
    'Se encuentra en estado vulnerable de conservación.'
  ],
  seasonalContent: {
    summer: {
      image: 'https://picsum.photos/seed/pudu-summer/800/1000',
      text: 'En el verano, el Pudú busca la frescura de los arroyos bajo el sol filtrado por los arrayanes.'
    },
    autumn: {
      image: 'https://picsum.photos/seed/pudu-autumn/800/1000',
      text: 'El bosque se tiñe de ocre y el Pudú camina sobre una alfombra de hojas secas de Roble.'
    },
    winter: {
      image: 'https://picsum.photos/seed/pudu-winter/800/1000',
      text: 'La lluvia valdiviana renueva la vida. El Pudú se refugia en la densidad del sotobosque.'
    },
    spring: {
      image: 'https://picsum.photos/seed/pudu-spring/800/1000',
      text: 'Nuevos brotes de Quila alimentan al Pudú mientras el bosque despierta con cantos de Chucao.'
    }
  }
};

export default function App() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const season = getSeason();

  useEffect(() => {
    console.log('App mounted, starting data fetch...');
    const params = new URLSearchParams(window.location.search);
    setIsAdmin(params.has('admin'));

    const fetchData = async () => {
      try {
        const productId = params.get('id') || 'pudu-serie1';
        console.log('Fetching product:', productId);

        const docRef = doc(db, 'products', productId);
        
        let productData: Product;
        try {
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            productData = docSnap.data() as Product;
            console.log('Product data loaded from Firestore');
          } else {
            console.log('Product not found in Firestore, using mock');
            productData = PUDU_MOCK;
            // Try to seed if it's the default
            if (productId === 'pudu-serie1') {
              setDoc(docRef, PUDU_MOCK).catch(e => console.warn('Seed failed:', e));
            }
          }
        } catch (dbErr) {
          console.error('Firestore getDoc error:', dbErr);
          productData = PUDU_MOCK; // Fallback to mock on any DB error
        }

        setProduct(productData);

        // Record Scan Analytics (Fire and forget)
        const scanRef = doc(collection(db, 'scans'));
        setDoc(scanRef, {
          productId: productId,
          timestamp: serverTimestamp(),
          device: navigator.userAgent,
          platform: navigator.platform,
          language: navigator.language
        }).catch(e => console.warn('Analytics record failed:', e));

      } catch (err) {
        console.error('Global fetch error:', err);
        setError('Error al cargar los datos. Usando versión local.');
        setProduct(PUDU_MOCK);
      } finally {
        console.log('Fetch complete, setting loading to false');
        setLoading(false);
      }
    };

    fetchData();

    // Emergency timeout - 5 seconds is plenty for a simple fetch
    const timeout = setTimeout(() => {
      setLoading(currentLoading => {
        if (currentLoading) {
          console.warn('Emergency timeout triggered');
          setProduct(PUDU_MOCK);
          return false;
        }
        return false;
      });
    }, 5000);

    return () => clearTimeout(timeout);
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-stone-950 text-stone-400 space-y-4">
        <Loader2 className="animate-spin w-8 h-8 text-emerald-500" />
        <p className="text-xs uppercase tracking-[0.2em]">Conectando con el territorio...</p>
        <button 
          onClick={() => setLoading(false)}
          className="mt-4 text-[10px] underline opacity-50"
        >
          Saltar espera
        </button>
      </div>
    );
  }

  if (isAdmin) {
    return <AdminDashboard />;
  }

  // If we have an error but no product, show error screen
  if (error && !product) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-stone-950 text-stone-400 p-8 text-center space-y-6">
        <AlertCircle className="w-12 h-12 text-red-500/50" />
        <h2 className="text-white text-xl font-serif italic">{error}</h2>
        <button 
          onClick={() => window.location.reload()}
          className="px-8 py-3 bg-white text-black rounded-full font-bold text-sm"
        >
          Reintentar
        </button>
      </div>
    );
  }

  // Final fallback if somehow product is still null
  const displayProduct = product || PUDU_MOCK;

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 selection:bg-emerald-500/30">
      <AnimatePresence mode="wait">
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="max-w-md mx-auto bg-white min-h-screen shadow-2xl overflow-x-hidden"
        >
          <Hero product={displayProduct} />
          <div className="px-6 -mt-12 relative z-10">
            <AudioPlayer 
              url={displayProduct.audioUrl} 
              title={`Sonidos del ${displayProduct.name}`} 
            />
          </div>
          <SeasonalSection 
            data={displayProduct.seasonalContent[season]} 
            season={season} 
          />
          <EducationalSection product={displayProduct} />
          <footer className="py-12 px-6 text-center bg-stone-900 space-y-4">
            <div className="flex flex-col items-center gap-2">
              <span className="text-stone-500 text-[10px] uppercase tracking-[0.4em]">Lasercrafts Portal</span>
              <p className="text-stone-400 text-xs">© 2026 Bórquez Solutions SpA</p>
            </div>
            <div className="h-px w-12 bg-stone-800 mx-auto" />
            <p className="text-stone-600 text-[10px] italic">
              Manufactura consciente desde el corazón de la Región de los Ríos.
            </p>
          </footer>
        </motion.main>
      </AnimatePresence>
    </div>
  );
}

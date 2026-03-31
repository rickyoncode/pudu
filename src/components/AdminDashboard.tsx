import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { Product, ScanRecord } from '../types';
import { motion } from 'motion/react';
import { BarChart3, Settings, LogOut, Save, Loader2 } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  return new Error(JSON.stringify(errInfo));
}

export const AdminDashboard: React.FC = () => {
  const [user, setUser] = useState(auth.currentUser);
  const [scans, setScans] = useState<any[]>([]);
  const [product, setProduct] = useState<Product | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'stats' | 'edit'>('stats');

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => setUser(u));
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    // Fetch Scans
    const scanPath = 'scans';
    const q = query(collection(db, scanPath), orderBy('timestamp', 'desc'), limit(50));
    const unsubScans = onSnapshot(q, (snap) => {
      setScans(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, scanPath);
    });

    // Fetch Product (Pudu)
    const productPath = 'products/pudu-serie1';
    const unsubProduct = onSnapshot(doc(db, 'products', 'pudu-serie1'), (snap) => {
      if (snap.exists()) setProduct(snap.data() as Product);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, productPath);
    });

    return () => {
      unsubScans();
      unsubProduct();
    };
  }, [user]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const handleSave = async () => {
    if (!product) return;
    setIsSaving(true);
    const path = `products/${product.id}`;
    try {
      await updateDoc(doc(db, 'products', product.id), { ...product });
    } catch (err) {
      throw handleFirestoreError(err, OperationType.UPDATE, path);
    } finally {
      setIsSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-stone-900 p-8 text-center">
        <Settings className="w-12 h-12 text-stone-600 mb-6" />
        <h1 className="text-white text-2xl font-serif italic mb-2">Portal de Administración</h1>
        <p className="text-stone-400 text-sm mb-8">Acceso exclusivo para Bórquez Solutions SpA</p>
        <button 
          onClick={handleLogin}
          className="px-8 py-3 bg-white text-black rounded-full font-bold"
        >
          Iniciar Sesión con Google
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <nav className="bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center text-white font-bold text-xs">LP</div>
          <span className="font-bold text-sm tracking-tight">Admin Portal</span>
        </div>
        <button onClick={() => signOut(auth)} className="text-stone-400 hover:text-red-500 transition-colors">
          <LogOut size={20} />
        </button>
      </nav>

      <div className="p-6 max-w-md mx-auto space-y-8">
        <div className="flex bg-stone-200 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('stats')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'stats' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500'}`}
          >
            <BarChart3 size={16} /> Estadísticas
          </button>
          <button 
            onClick={() => setActiveTab('edit')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'edit' ? 'bg-white shadow-sm text-stone-900' : 'text-stone-500'}`}
          >
            <Settings size={16} /> Contenido
          </button>
        </div>

        {activeTab === 'stats' ? (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
              <p className="text-stone-400 text-xs uppercase tracking-widest mb-1">Total Escaneos</p>
              <h2 className="text-4xl font-serif italic">{scans.length}</h2>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest">Actividad Reciente</h3>
              <div className="space-y-2">
                {scans.map((scan) => (
                  <div key={scan.id} className="bg-white p-4 rounded-2xl border border-stone-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-stone-800">{scan.productId}</p>
                      <p className="text-[10px] text-stone-400">{new Date(scan.timestamp?.toDate()).toLocaleString()}</p>
                    </div>
                    <div className="text-[10px] text-stone-400 bg-stone-50 px-2 py-1 rounded-md">
                      {scan.platform || 'Mobile'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-24">
            {product && (
              <>
                <div className="space-y-4">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">Nombre del Producto</label>
                  <input 
                    type="text" 
                    value={product.name}
                    onChange={(e) => setProduct({...product, name: e.target.value})}
                    className="w-full p-4 bg-white border border-stone-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">Audio URL (Ambiental)</label>
                  <input 
                    type="text" 
                    value={product.audioUrl}
                    onChange={(e) => setProduct({...product, audioUrl: e.target.value})}
                    className="w-full p-4 bg-white border border-stone-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">Contenido Estacional (Invierno)</label>
                  <textarea 
                    value={product.seasonalContent.winter.text}
                    onChange={(e) => setProduct({
                      ...product, 
                      seasonalContent: {
                        ...product.seasonalContent,
                        winter: { ...product.seasonalContent.winter, text: e.target.value }
                      }
                    })}
                    className="w-full p-4 bg-white border border-stone-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none h-32"
                  />
                </div>

                <button 
                  onClick={handleSave}
                  disabled={isSaving}
                  className="fixed bottom-8 left-6 right-6 py-4 bg-stone-900 text-white rounded-full font-bold flex items-center justify-center gap-2 shadow-2xl disabled:opacity-50"
                >
                  {isSaving ? <Loader2 className="animate-spin" /> : <Save size={18} />}
                  Guardar Cambios
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

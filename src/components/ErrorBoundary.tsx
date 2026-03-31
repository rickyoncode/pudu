import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export class ErrorBoundary extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    (this as any).state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error('ErrorBoundary caught an error', error, errorInfo);
  }

  render() {
    const state = (this as any).state;
    const props = (this as any).props;

    if (state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-stone-950 text-stone-400 p-8 text-center space-y-6">
          <AlertCircle className="w-16 h-16 text-red-500/50" />
          <div className="space-y-2">
            <h2 className="text-white text-xl font-serif italic">¡Ups! Tuvimos un problema</h2>
            <p className="text-sm max-w-xs mx-auto">Algo salió mal. Por favor, intenta refrescar la página.</p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full font-bold text-sm hover:bg-stone-100 transition-colors"
          >
            <RefreshCw size={18} />
            Refrescar Página
          </button>
        </div>
      );
    }

    return props.children;
  }
}

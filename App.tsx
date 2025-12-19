
import React, { useState, useEffect, useCallback } from 'react';
import { ClothingItem, StylistState, ViewType } from './types';
import { CLOTHING_CATALOG, COLOR_PALETTE, INITIAL_MANNEQUIN_PROMPT } from './constants';
import { generateInitialMannequin, applyClothingToMannequin } from './services/geminiService';

const CatalogItem: React.FC<{ 
  item: ClothingItem, 
  isSelected: boolean, 
  onClick: (item: ClothingItem) => void 
}> = ({ item, isSelected, onClick }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      onClick={() => onClick(item)}
      className={`group flex items-center gap-4 p-3 rounded-2xl border transition-all duration-300 ${
        isSelected
          ? 'border-stone-900 bg-stone-50 shadow-md scale-[1.02]'
          : 'border-stone-100 hover:border-stone-300 hover:bg-stone-50/50'
      }`}
    >
      <div className="w-16 h-16 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0 flex items-center justify-center border border-stone-100 relative">
        {!imgError ? (
          <img 
            src={item.previewUrl} 
            alt={item.name} 
            className={`w-full h-full object-cover transition-all duration-500 ${isSelected ? 'grayscale-0' : 'grayscale-[0.6] group-hover:grayscale-[0.2]'}`}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="text-[10px] font-black text-stone-300 uppercase tracking-tighter">Preview</div>
        )}
        {isSelected && (
          <div className="absolute inset-0 bg-stone-900/10 flex items-center justify-center">
             <div className="bg-white rounded-full p-1 shadow-sm">
                <svg className="w-3 h-3 text-stone-900" fill="currentColor" viewBox="0 0 20 20">
                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
             </div>
          </div>
        )}
      </div>
      <div className="text-left flex-1">
        <p className="text-sm font-bold text-stone-800 leading-tight mb-1">{item.name}</p>
        <div className="flex items-center gap-2">
           <span className="text-[9px] font-black text-stone-400 uppercase tracking-widest">{item.material}</span>
           {item.name.toLowerCase().includes('fio dental') && (
             <span className="text-[8px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-md font-bold uppercase">Sexy</span>
           )}
        </div>
      </div>
    </button>
  );
};

const App: React.FC = () => {
  const [state, setState] = useState<StylistState>({
    currentMannequinUrl: '',
    isGenerating: false,
    selectedTop: null,
    selectedBottom: null,
    activeColor: 'Preto',
    currentView: 'front',
    history: []
  });

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      setState(prev => ({ ...prev, isGenerating: true }));
      const url = await generateInitialMannequin(INITIAL_MANNEQUIN_PROMPT);
      if (url) {
        setState(prev => ({ 
          ...prev, 
          currentMannequinUrl: url, 
          history: [url],
          isGenerating: false 
        }));
      } else {
        setError("Ocorreu um erro ao carregar o manequim. Tente recarregar a página.");
        setState(prev => ({ ...prev, isGenerating: false }));
      }
    };
    init();
  }, []);

  const handleSelectClothing = useCallback((item: ClothingItem) => {
    setState(prev => {
      const newState = { ...prev };
      if (item.type === 'bra') newState.selectedTop = item;
      if (item.type === 'panty') newState.selectedBottom = item;
      if (item.type === 'set' || item.type === 'outfit') {
        newState.selectedTop = item;
        newState.selectedBottom = item;
      }
      return newState;
    });
  }, []);

  const handleApply = async (viewOverride?: ViewType) => {
    if (state.isGenerating) return;
    
    const targetView = viewOverride || state.currentView;
    setState(prev => ({ ...prev, isGenerating: true, currentView: targetView }));
    setError(null);

    const baseImage = state.history[0];
    const newUrl = await applyClothingToMannequin(
      baseImage,
      state.selectedTop,
      state.selectedBottom,
      state.activeColor,
      targetView
    );

    if (newUrl) {
      setState(prev => ({
        ...prev,
        currentMannequinUrl: newUrl,
        isGenerating: false
      }));
    } else {
      setError("A IA não conseguiu renderizar este conjunto. Tente outra cor ou peça.");
      setState(prev => ({ ...prev, isGenerating: false }));
    }
  };

  const toggleView = () => {
    if (state.isGenerating) return;
    const nextView = state.currentView === 'front' ? 'back' : 'front';
    handleApply(nextView);
  };

  const handleReset = () => {
    setState(prev => ({
      ...prev,
      selectedTop: null,
      selectedBottom: null,
      activeColor: 'Preto',
      currentView: 'front',
      currentMannequinUrl: prev.history[0]
    }));
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] flex flex-col md:flex-row">
      {/* Sidebar de Controle */}
      <aside className="w-full md:w-[400px] bg-white border-r border-stone-200 p-8 flex flex-col overflow-y-auto max-h-screen shadow-2xl z-20">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-stone-900 rounded-2xl flex items-center justify-center text-white text-lg font-black italic shadow-lg shadow-stone-200">VA</div>
            <div>
              <h1 className="text-2xl font-black text-stone-900 tracking-tighter leading-none">ATELIER LUXO</h1>
              <p className="text-[11px] text-stone-400 font-black uppercase tracking-[0.3em] mt-1">Experimental Design</p>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {/* Seção de Cores */}
          <section>
            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-stone-400 mb-6 flex items-center gap-2">
              <span className="w-6 h-[1px] bg-stone-300"></span>
              Escolha o Tom
            </h2>
            <div className="flex flex-wrap gap-5">
              {COLOR_PALETTE.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setState(p => ({ ...p, activeColor: color.name }))}
                  className={`relative w-14 h-14 rounded-[1.2rem] transition-all duration-500 group ${
                    state.activeColor === color.name 
                      ? 'scale-110 shadow-2xl shadow-stone-300 ring-2 ring-stone-900 ring-offset-4' 
                      : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-stone-500 opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
                    {color.name}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Seção de Catálogo */}
          <section className="pt-4">
            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-stone-400 mb-6 flex items-center gap-2">
              <span className="w-6 h-[1px] bg-stone-300"></span>
              Coleção de Peças
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {CLOTHING_CATALOG.map((item) => (
                <CatalogItem 
                  key={item.id}
                  item={item}
                  isSelected={state.selectedTop?.id === item.id || state.selectedBottom?.id === item.id}
                  onClick={handleSelectClothing}
                />
              ))}
            </div>
          </section>

          {/* Seção de Visualização */}
          <section className="pt-4 pb-12">
            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-stone-400 mb-6 flex items-center gap-2">
              <span className="w-6 h-[1px] bg-stone-300"></span>
              Angulação
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={toggleView}
                disabled={state.isGenerating || !state.selectedTop}
                className="py-5 px-4 bg-stone-50 text-stone-900 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-stone-100 transition-all border border-stone-100 flex flex-col items-center justify-center gap-3 disabled:opacity-30 disabled:grayscale shadow-sm"
              >
                <div className={`transition-transform duration-1000 ${state.currentView === 'back' ? 'rotate-180' : ''}`}>
                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                   </svg>
                </div>
                {state.currentView === 'front' ? 'Vista Traseira' : 'Vista Frontal'}
              </button>
              <button 
                onClick={handleReset}
                className="py-5 px-4 bg-white text-stone-300 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] border border-stone-100 hover:text-stone-500 hover:border-stone-300 transition-all flex flex-col items-center justify-center gap-3"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Limpar Tudo
              </button>
            </div>
          </section>
        </div>
        
        <div className="mt-auto border-t border-stone-100 pt-8">
          <button
            onClick={() => handleApply()}
            disabled={state.isGenerating || !state.selectedTop}
            className={`w-full py-7 rounded-[2.5rem] font-black uppercase tracking-[0.5em] text-[13px] transition-all duration-700 ${
              state.isGenerating || !state.selectedTop
                ? 'bg-stone-50 text-stone-300 cursor-not-allowed border border-stone-100' 
                : 'bg-stone-900 text-white hover:bg-black shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] hover:translate-y-[-6px] active:translate-y-0 active:scale-95'
            }`}
          >
            {state.isGenerating ? (
              <div className="flex items-center justify-center gap-4">
                <div className="w-5 h-5 border-3 border-white/20 border-t-white rounded-full animate-spin"></div>
                <span className="animate-pulse">Renderizando...</span>
              </div>
            ) : 'Gerar Visualização'}
          </button>
          {error && <p className="text-red-400 text-[10px] mt-5 text-center font-black tracking-[0.2em] px-4 leading-relaxed uppercase">{error}</p>}
        </div>
      </aside>

      {/* Visualizador Principal */}
      <main className="flex-1 p-8 md:p-16 flex flex-col items-center justify-center relative bg-[#fdfdfc] overflow-hidden">
        {/* Elementos Decorativos de Background */}
        <div className="absolute top-0 right-0 w-[60%] aspect-square bg-stone-100/40 rounded-full blur-[150px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[50%] aspect-square bg-stone-200/30 rounded-full blur-[120px] pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

        <div className="relative w-full max-w-[560px] aspect-[3/4] bg-white rounded-[4rem] shadow-[0_80px_160px_-40px_rgba(0,0,0,0.12)] overflow-hidden border-[12px] border-white group">
          {state.currentMannequinUrl ? (
            <img 
              src={state.currentMannequinUrl} 
              alt="Fashion Mannequin Art" 
              className={`w-full h-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${state.isGenerating ? 'scale-110 opacity-20 blur-3xl' : 'scale-100 opacity-100'}`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center space-y-10 p-16 text-center">
              <div className="w-20 h-20 border-4 border-stone-50 border-t-stone-900 rounded-full animate-spin"></div>
              <div className="space-y-3">
                 <p className="text-stone-900 font-black uppercase tracking-[0.6em] text-sm">Laboratório Digital</p>
                 <p className="text-stone-300 text-[11px] font-bold uppercase tracking-[0.3em]">Preparando Porcelana Esculpida...</p>
              </div>
            </div>
          )}
          
          {state.isGenerating && (
            <div className="absolute inset-0 flex items-center justify-center z-30">
               <div className="bg-white/60 backdrop-blur-3xl px-16 py-8 rounded-[3rem] border border-white/80 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.2)] flex flex-col items-center gap-6">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-stone-900 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-stone-900 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-stone-900 rounded-full animate-bounce"></div>
                  </div>
                  <div className="text-center">
                    <span className="text-[12px] font-black text-stone-900 uppercase tracking-[0.6em] block mb-1">Processamento</span>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.3em]">Cálculo de Caimento</span>
                  </div>
               </div>
            </div>
          )}

          {/* Overlays de Interface de Luxo */}
          <div className="absolute top-12 left-12 right-12 flex justify-between items-start pointer-events-none z-20">
             <div className="flex flex-col">
                <span className="text-[11px] font-black text-stone-200 uppercase tracking-[0.6em] mb-2">Exibition Mode</span>
                <span className="text-[13px] font-black text-stone-900 uppercase tracking-[0.3em] bg-white/40 backdrop-blur-sm px-3 py-1 rounded-lg border border-white/50">{state.currentView === 'front' ? 'Vista Frontal' : 'Vista Traseira'}</span>
             </div>
             <div className="w-14 h-14 rounded-2xl border border-stone-100 flex items-center justify-center bg-white/30 backdrop-blur-md shadow-sm">
                <div className="w-2 h-2 bg-stone-900 rounded-full animate-ping"></div>
             </div>
          </div>
          
          <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end pointer-events-none z-20">
             <div className="max-w-[240px]">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em] leading-relaxed italic">
                   "A estética brasileira encontra o minimalismo digital em porcelana cinza."
                </p>
             </div>
             <div className="text-right">
                <span className="block text-[10px] font-black text-stone-200 uppercase tracking-[0.6em] mb-2">Active Color</span>
                <span className="text-[14px] font-black text-stone-900 uppercase tracking-[0.2em]">{state.activeColor || 'Original'}</span>
             </div>
          </div>
        </div>

        <div className="mt-16 text-center max-w-xl px-10 relative">
           <div className="w-12 h-[1px] bg-stone-200 mx-auto mb-8"></div>
           <p className="text-stone-400 text-[11px] leading-relaxed font-black uppercase tracking-[0.3em] opacity-80">
             Ambiente de simulação 3D para análise de corte e textura. <br/>
             <span className="text-stone-300">Fio dental, rendas e seda premium em visualização 180°.</span>
           </p>
        </div>
      </main>
    </div>
  );
};

export default App;

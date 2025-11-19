
import React, { useState, useEffect } from 'react';
import { AppView, DailyProduction } from './types';
import { Dashboard } from './components/Dashboard';
import { ProductionForm } from './components/ProductionForm';
import { DataList } from './components/DataList';
import { AnalysisView } from './components/AnalysisView';
import { LayoutGrid, PlusCircle, History, BrainCircuit } from 'lucide-react';

const INITIAL_DATA: DailyProduction[] = [];

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  // Changed key to v3 for the new Experimental Schema
  const [data, setData] = useState<DailyProduction[]>(() => {
    const saved = localStorage.getItem('eggTrackData_v3_experimental');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem('eggTrackData_v3_experimental', JSON.stringify(data));
  }, [data]);

  const handleAddEntry = (newEntry: Omit<DailyProduction, 'id'>) => {
    const entry: DailyProduction = {
      ...newEntry,
      id: Date.now().toString(),
    };
    setData(prev => [...prev, entry]);
    setView(AppView.DASHBOARD);
  };

  const handleDeleteEntry = (id: string) => {
    if (window.confirm('¿Estás seguro de eliminar este registro diario completo?')) {
      setData(prev => prev.filter(d => d.id !== id));
    }
  };

  const renderContent = () => {
    switch (view) {
      case AppView.DASHBOARD:
        return <Dashboard data={data} />;
      case AppView.ENTRY:
        return <ProductionForm onSubmit={handleAddEntry} onCancel={() => setView(AppView.DASHBOARD)} />;
      case AppView.HISTORY:
        return <DataList data={data} onDelete={handleDeleteEntry} />;
      case AppView.AI_ANALYSIS:
        return <AnalysisView data={data} />;
      default:
        return <Dashboard data={data} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-indigo-900 shadow-lg sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-700 p-2 rounded-lg border border-indigo-600">
              <LayoutGrid className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">EggTrack <span className="text-indigo-300">Exp</span></h1>
          </div>
          <div className="text-xs text-indigo-200 hidden sm:block bg-indigo-800 px-3 py-1 rounded-full">
            Modo Experimental: 5 Tratamientos
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-3 py-6">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full pb-safe z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="max-w-5xl mx-auto flex justify-around items-center h-16">
          <button
            onClick={() => setView(AppView.DASHBOARD)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${view === AppView.DASHBOARD ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <LayoutGrid className="w-6 h-6" />
            <span className="text-[10px] font-medium">Inicio</span>
          </button>
          
          <button
            onClick={() => setView(AppView.HISTORY)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${view === AppView.HISTORY ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <History className="w-6 h-6" />
            <span className="text-[10px] font-medium">Historial</span>
          </button>

          <div className="relative -top-6">
            <button
              onClick={() => setView(AppView.ENTRY)}
              className="bg-indigo-600 text-white p-4 rounded-2xl shadow-xl hover:bg-indigo-700 hover:scale-105 transition-all focus:ring-4 focus:ring-indigo-200 ring-offset-2"
            >
              <PlusCircle className="w-7 h-7" />
            </button>
          </div>

          <button
            onClick={() => setView(AppView.AI_ANALYSIS)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${view === AppView.AI_ANALYSIS ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <BrainCircuit className="w-6 h-6" />
            <span className="text-[10px] font-medium">IA Análisis</span>
          </button>
        </div>
      </nav>
      
      {/* Spacer for bottom nav */}
      <div className="h-24" />
    </div>
  );
};

export default App;

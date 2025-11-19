
import React, { useState } from 'react';
import { DailyProduction, EXPERIMENTAL_LAYOUT, TREATMENTS, getTreatmentColorClass, TreatmentColor } from '../types';
import { Save, Scale, Egg } from 'lucide-react';

interface ProductionFormProps {
  onSubmit: (data: Omit<DailyProduction, 'id'>) => void;
  onCancel: () => void;
}

export const ProductionForm: React.FC<ProductionFormProps> = ({ onSubmit, onCancel }) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [cageCounts, setCageCounts] = useState<Record<string, number>>({});
  const [treatmentWeights, setTreatmentWeights] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState('');

  const handleCageCountChange = (row: number, col: number, val: string) => {
    const key = `${row}-${col}`;
    setCageCounts(prev => ({
      ...prev,
      [key]: val === '' ? 0 : parseInt(val, 10)
    }));
  };

  const handleWeightChange = (treatment: string, val: string) => {
    setTreatmentWeights(prev => ({
      ...prev,
      [treatment]: val === '' ? 0 : parseFloat(val)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      date,
      cageCounts,
      treatmentWeights,
      notes
    });
  };

  // Calculate summary for real-time feedback
  const totalEggs = (Object.values(cageCounts) as number[]).reduce((a, b) => a + b, 0);
  const totalWeight = (Object.values(treatmentWeights) as number[]).reduce((a, b) => a + b, 0);

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 pb-20">
      <div className="bg-indigo-900 p-4 text-white sticky top-0 z-20 shadow-md">
        <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold flex items-center gap-2">
            Nuevo Registro Experimental
            </h2>
            <div className="text-xs bg-indigo-800 px-3 py-1 rounded-full flex gap-3">
                <span>🥚 {totalEggs} unds</span>
                <span>⚖️ {totalWeight.toFixed(2)} g</span>
            </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-8">
        {/* Date Section */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <label className="block text-sm font-bold text-gray-700 mb-1">Fecha de Recolección</label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full md:w-1/3 rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        {/* SECTION 1: CAGE GRID */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                <Egg className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-gray-800">1. Conteo de Huevos por Jaula</h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">Ingresa la cantidad de huevos recolectados en cada casilla correspondiente a la jaula física.</p>
          
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[600px]">
                {/* Header Rows (Batteries) */}
                <div className="grid grid-cols-6 gap-2 mb-2 text-center text-xs font-bold text-gray-500 uppercase">
                    <div className="flex items-end justify-center pb-1">Jaula / BAT</div>
                    <div>BAT 1</div>
                    <div>BAT 2</div>
                    <div>BAT 3</div>
                    <div>BAT 4</div>
                    <div>BAT 5</div>
                </div>

                {/* Grid Rows */}
                {EXPERIMENTAL_LAYOUT.map((rowCells, rowIndex) => (
                    <div key={rowIndex} className="grid grid-cols-6 gap-2 mb-2">
                        {/* Row Label */}
                        <div className="flex items-center justify-center font-bold text-gray-400 bg-gray-50 rounded">
                            {rowIndex + 1}
                        </div>
                        {/* Cells */}
                        {rowCells.map((cell) => {
                            const count = cageCounts[`${cell.row}-${cell.col}`] || '';
                            return (
                                <div 
                                    key={`${cell.row}-${cell.col}`} 
                                    className={`relative rounded-lg border-2 p-2 flex flex-col items-center justify-center h-16 transition-all ${getTreatmentColorClass(cell.treatment)}`}
                                >
                                    <span className="absolute top-1 left-1 text-[10px] opacity-50 font-mono">{cell.treatment.substring(0,3).toUpperCase()}</span>
                                    <input 
                                        type="number"
                                        min="0"
                                        placeholder="0"
                                        value={count}
                                        onChange={(e) => handleCageCountChange(cell.row, cell.col, e.target.value)}
                                        className="w-full h-full bg-transparent text-center font-bold text-lg outline-none placeholder-gray-400/50 focus:scale-110 transition-transform"
                                        style={{ color: 'inherit' }}
                                    />
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
          </div>
        </div>

        {/* SECTION 2: TREATMENT WEIGHTS */}
        <div className="border-t border-gray-100 pt-6">
            <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-700">
                    <Scale className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">2. Peso por Tratamiento</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4">Pesa todos los huevos de un mismo color (tratamiento) juntos e ingresa el peso total (gramos o kg).</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {TREATMENTS.map((treatment) => (
                    <div key={treatment} className={`rounded-xl p-4 border shadow-sm ${getTreatmentColorClass(treatment)} bg-opacity-10 bg-blend-soft-light`}>
                        <label className={`block text-xs font-bold uppercase mb-1 opacity-80 ${treatment === 'Blanco' ? 'text-gray-500' : 'text-inherit'}`}>
                            {treatment}
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={treatmentWeights[treatment] || ''}
                            onChange={(e) => handleWeightChange(treatment, e.target.value)}
                            className="w-full bg-white/50 backdrop-blur-sm border border-black/10 rounded p-2 text-gray-900 font-bold focus:ring-2 focus:ring-white/50 outline-none"
                        />
                        <span className={`text-[10px] block mt-1 text-right ${treatment === 'Blanco' ? 'text-gray-400' : 'text-inherit opacity-70'}`}>
                            gramos/kg
                        </span>
                    </div>
                ))}
            </div>
        </div>

        {/* Notes */}
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Observaciones Generales</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Incidencias, clima, cambios en alimentación..."
              className="w-full rounded-lg border-gray-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
        </div>

        <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-bold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Guardar Registro
            </button>
        </div>
      </form>
    </div>
  );
};


import React from 'react';
import { DailyProduction } from '../types';
import { Trash2, FileText, ChevronRight } from 'lucide-react';

interface DataListProps {
  data: DailyProduction[];
  onDelete: (id: string) => void;
}

export const DataList: React.FC<DataListProps> = ({ data, onDelete }) => {
  const sortedData = [...data].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (sortedData.length === 0) {
     return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-400">
        <FileText className="w-12 h-12 mb-2 opacity-20" />
        <p>No hay registros experimentales.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
        {sortedData.map((entry) => {
            const totalEggs = (Object.values(entry.cageCounts) as number[]).reduce((a,b) => a+b, 0);
            const totalWeight = (Object.values(entry.treatmentWeights) as number[]).reduce((a,b) => a+b, 0);

            return (
                <div key={entry.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between group">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-gray-800">{entry.date}</h4>
                            <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                                {Object.keys(entry.cageCounts).length} jaulas activas
                            </span>
                        </div>
                        <div className="flex gap-4 text-sm text-gray-500">
                            <span>🥚 <b>{totalEggs}</b> huevos</span>
                            <span>⚖️ <b>{totalWeight.toFixed(2)}</b> total</span>
                        </div>
                        {entry.notes && <p className="text-xs text-gray-400 mt-1 truncate max-w-xs">{entry.notes}</p>}
                    </div>
                    
                    <div className="flex items-center gap-2 pl-4 border-l border-gray-100">
                        <button 
                            onClick={() => onDelete(entry.id)}
                            className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            );
        })}
    </div>
  );
};

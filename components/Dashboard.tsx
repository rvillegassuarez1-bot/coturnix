
import React, { useMemo } from 'react';
import { DailyProduction, TREATMENTS, EXPERIMENTAL_LAYOUT, TreatmentColor } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Scale, Egg, Calendar } from 'lucide-react';

interface DashboardProps {
  data: DailyProduction[];
}

export const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  
  // Calculate aggregate stats per treatment
  const treatmentStats = useMemo(() => {
    const stats: Record<string, { totalEggs: number; totalWeight: number; count: number }> = {};
    
    TREATMENTS.forEach(t => {
        stats[t] = { totalEggs: 0, totalWeight: 0, count: 0 };
    });

    data.forEach(entry => {
        // Process grid counts
        (Object.entries(entry.cageCounts) as [string, number][]).forEach(([key, count]) => {
            // Find which treatment this cell belongs to
            const [r, c] = key.split('-').map(Number);
            const cellLayout = EXPERIMENTAL_LAYOUT[r-1]?.[c-1];
            if (cellLayout && count) {
                stats[cellLayout.treatment].totalEggs += count;
            }
        });

        // Process weights
        (Object.entries(entry.treatmentWeights) as [string, number][]).forEach(([t, weight]) => {
            if (stats[t] && weight) {
                stats[t].totalWeight += weight;
                // Assuming 1 entry per day, we count the entry occurrence to avg later if needed
            }
        });
    });

    return Object.entries(stats).map(([name, val]) => ({
        name,
        eggs: val.totalEggs,
        weight: val.totalWeight,
        color: getColorHex(name)
    }));
  }, [data]);

  const grandTotalEggs = treatmentStats.reduce((acc, curr) => acc + curr.eggs, 0);
  const grandTotalWeight = treatmentStats.reduce((acc, curr) => acc + curr.weight, 0);

  if (data.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm max-w-md mx-auto border border-gray-100">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Egg className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Sin datos experimentales</h3>
            <p className="text-gray-500">Registra la primera recolección para ver la comparativa entre tratamientos.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-start justify-between">
             <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Recolección Total</p>
                <h3 className="text-3xl font-bold text-indigo-900">{grandTotalEggs.toLocaleString()}</h3>
             </div>
             <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <Egg className="w-6 h-6" />
             </div>
          </div>
          <div className="mt-4 text-xs text-indigo-400 font-medium bg-indigo-50/50 p-2 rounded-lg inline-block">
             Huevos acumulados
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div className="flex items-start justify-between">
             <div>
                <p className="text-sm text-gray-500 font-medium mb-1">Peso Acumulado</p>
                <h3 className="text-3xl font-bold text-blue-900">{grandTotalWeight.toFixed(1)}</h3>
             </div>
             <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Scale className="w-6 h-6" />
             </div>
          </div>
           <div className="mt-4 text-xs text-blue-400 font-medium bg-blue-50/50 p-2 rounded-lg inline-block">
             Unidad de registro (g/kg)
          </div>
        </div>
      </div>

      {/* Main Comparison Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            Comparativa por Tratamiento
        </h3>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={treatmentStats} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="name" 
                tick={{fontSize: 12, fill: '#4b5563', fontWeight: 500}} 
                tickLine={false} 
                axisLine={false}
              />
              <YAxis 
                yAxisId="left"
                tick={{fontSize: 12, fill: '#9ca3af'}} 
                tickLine={false} 
                axisLine={false}
                label={{ value: 'Huevos', angle: -90, position: 'insideLeft', style: {fill: '#9ca3af'} }}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                tick={{fontSize: 12, fill: '#9ca3af'}} 
                tickLine={false} 
                axisLine={false}
                label={{ value: 'Peso', angle: 90, position: 'insideRight', style: {fill: '#9ca3af'} }}
              />
              <Tooltip 
                cursor={{fill: '#f9fafb'}}
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
              />
              <Legend verticalAlign="top" height={36}/>
              <Bar 
                yAxisId="left"
                dataKey="eggs" 
                name="Cantidad Huevos" 
                fill="#6366f1" 
                radius={[4, 4, 0, 0]} 
                barSize={40}
              />
              <Bar 
                yAxisId="right"
                dataKey="weight" 
                name="Peso Total" 
                fill="#10b981" 
                radius={[4, 4, 0, 0]} 
                barSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 justify-center text-xs text-gray-500">
            {treatmentStats.map(t => (
                <div key={t.name} className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded border border-gray-100">
                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: t.color}}></div>
                    {t.name}: {t.eggs} huevos
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

// Helper for chart colors (matching standard Tailwind approximations)
function getColorHex(name: string): string {
    switch(name) {
        case 'Negro': return '#1f2937';
        case 'Azul': return '#3b82f6';
        case 'Amarillo': return '#facc15';
        case 'Blanco': return '#e5e7eb'; // Gray for visibility on white chart
        case 'Naranja': return '#f97316';
        default: return '#9ca3af';
    }
}


import React, { useState } from 'react';
import { DailyProduction } from '../types';
import { analyzeProductionData } from '../services/geminiService';
import { Bot, RefreshCw, AlertCircle, FlaskConical } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AnalysisViewProps {
  data: DailyProduction[];
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ data }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const result = await analyzeProductionData(data);
      setAnalysis(result);
    } catch (error) {
      setAnalysis("Ocurrió un error al intentar analizar los datos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 p-4 max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm p-6 border border-indigo-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-100 rounded-lg">
            <FlaskConical className="w-6 h-6 text-indigo-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">Análisis Experimental (Gemini)</h2>
        </div>
        
        <p className="text-gray-600 mb-6">
          Utiliza IA para comparar el rendimiento entre los diferentes tratamientos (colores) y detectar diferencias significativas en la producción o peso.
        </p>

        {!analysis && !loading && (
          <button
            onClick={handleAnalyze}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <Bot className="w-5 h-5" />
            Generar Informe Experimental
          </button>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <RefreshCw className="w-8 h-8 animate-spin mb-2 text-indigo-600" />
            <p>Procesando datos de tratamientos...</p>
          </div>
        )}

        {analysis && !loading && (
          <div className="animate-fade-in">
            <div className="prose prose-indigo max-w-none bg-indigo-50/50 p-6 rounded-xl border border-indigo-100">
               <ReactMarkdown>{analysis}</ReactMarkdown>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleAnalyze}
                className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium text-sm"
              >
                <RefreshCw className="w-4 h-4" />
                Actualizar
              </button>
            </div>
          </div>
        )}

        {data.length < 3 && !analysis && (
          <div className="mt-4 flex items-start gap-2 text-amber-600 bg-amber-50 p-3 rounded-lg text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>Registra más días para obtener una comparativa estadística relevante.</p>
          </div>
        )}
      </div>
    </div>
  );
};

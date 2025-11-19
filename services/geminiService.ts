
import { GoogleGenAI, Type } from "@google/genai";
import { DailyProduction, EXPERIMENTAL_LAYOUT } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeProductionData = async (data: DailyProduction[]): Promise<string> => {
  if (data.length === 0) return "No hay datos suficientes para realizar un análisis.";

  // Aggregate for summary
  const summary = data.slice(-7).map(d => {
      const totalEggs = Object.values(d.cageCounts).reduce((a,b) => a+b, 0);
      const weightsStr = Object.entries(d.treatmentWeights).map(([t, w]) => `${t}:${w}`).join(', ');
      return `Fecha: ${d.date}, Total Huevos: ${totalEggs}, Pesos por Tratamiento: [${weightsStr}]`;
  }).join('\n');

  const prompt = `
    Actúa como un investigador avícola analizando un experimento con codornices/gallinas.
    Tenemos 5 tratamientos (colores): Negro, Azul, Amarillo, Blanco, Naranja.
    
    Datos recientes:
    ${summary}
    
    Genera un reporte Markdown breve:
    1. **Mejor Tratamiento**: ¿Qué color parece tener mejor peso o producción?
    2. **Tendencia**: ¿Sube o baja la producción general?
    3. **Recomendación**: Sugerencia científica breve para el manejo experimental.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No se pudo generar el análisis.";
  } catch (error) {
    console.error("Error analyzing data:", error);
    return "Error al conectar con IA.";
  }
};

// Image extraction needs to be totally rethought for this matrix, simplified for now to generic reading
export const extractDataFromImage = async (base64Image: string): Promise<any> => {
    // This feature might need to be specific to the new grid format, keeping generic for now
    return {}; 
};


export type TreatmentColor = 'Negro' | 'Azul' | 'Amarillo' | 'Blanco' | 'Naranja';

export interface GridCell {
  row: number;
  col: number; // Represents BAT 1-5
  treatment: TreatmentColor;
}

// The experimental layout configuration
export const EXPERIMENTAL_LAYOUT: GridCell[][] = [
  // Row 1
  [
    { row: 1, col: 1, treatment: 'Negro' },
    { row: 1, col: 2, treatment: 'Azul' },
    { row: 1, col: 3, treatment: 'Amarillo' },
    { row: 1, col: 4, treatment: 'Blanco' },
    { row: 1, col: 5, treatment: 'Negro' }
  ],
  // Row 2
  [
    { row: 2, col: 1, treatment: 'Azul' },
    { row: 2, col: 2, treatment: 'Naranja' },
    { row: 2, col: 3, treatment: 'Negro' },
    { row: 2, col: 4, treatment: 'Amarillo' },
    { row: 2, col: 5, treatment: 'Negro' }
  ],
  // Row 3
  [
    { row: 3, col: 1, treatment: 'Naranja' },
    { row: 3, col: 2, treatment: 'Azul' },
    { row: 3, col: 3, treatment: 'Azul' },
    { row: 3, col: 4, treatment: 'Naranja' },
    { row: 3, col: 5, treatment: 'Negro' }
  ],
  // Row 4
  [
    { row: 4, col: 1, treatment: 'Naranja' },
    { row: 4, col: 2, treatment: 'Blanco' },
    { row: 4, col: 3, treatment: 'Amarillo' },
    { row: 4, col: 4, treatment: 'Blanco' },
    { row: 4, col: 5, treatment: 'Negro' }
  ],
  // Row 5
  [
    { row: 5, col: 1, treatment: 'Negro' },
    { row: 5, col: 2, treatment: 'Naranja' },
    { row: 5, col: 3, treatment: 'Blanco' },
    { row: 5, col: 4, treatment: 'Amarillo' },
    { row: 5, col: 5, treatment: 'Negro' }
  ],
  // Row 6
  [
    { row: 6, col: 1, treatment: 'Blanco' },
    { row: 6, col: 2, treatment: 'Amarillo' },
    { row: 6, col: 3, treatment: 'Azul' },
    { row: 6, col: 4, treatment: 'Negro' },
    { row: 6, col: 5, treatment: 'Negro' }
  ]
];

export interface DailyProduction {
  id: string;
  date: string;
  // Map of "Row-Col" string to egg count
  cageCounts: Record<string, number>; 
  // Map of Treatment Color to weight (kg/g)
  treatmentWeights: Record<string, number>;
  notes?: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  ENTRY = 'ENTRY',
  HISTORY = 'HISTORY',
  AI_ANALYSIS = 'AI_ANALYSIS'
}

export const TREATMENTS: TreatmentColor[] = ['Negro', 'Azul', 'Amarillo', 'Blanco', 'Naranja'];

export const getTreatmentColorClass = (t: string) => {
  switch (t) {
    case 'Negro': return 'bg-gray-800 text-white border-gray-900';
    case 'Azul': return 'bg-blue-500 text-white border-blue-600';
    case 'Amarillo': return 'bg-yellow-400 text-black border-yellow-500';
    case 'Blanco': return 'bg-white text-gray-900 border-gray-300';
    case 'Naranja': return 'bg-orange-500 text-white border-orange-600';
    default: return 'bg-gray-100 text-gray-800';
  }
};

import _ from 'lodash';

export interface FrequencyData {
  class: string;
  min: number;
  max: number;
  fi: number; // Frecuencia absoluta
  fr: number; // Frecuencia relativa
  Fi: number; // Frecuencia acumulada
  Fr: number; // Frecuencia relativa acumulada
  mid: number; // Marca de clase
}

export interface StatsResult {
  sortedData: number[];
  range: number;
  k: number; // Número de clases
  amplitude: number;
  min: number;
  max: number;
  mean: number;
  median: number;
  mode: number[];
  variance: number;
  stdDev: number;
  table: FrequencyData[];
}

export const calculateStats = (data: number[], manualK?: number): StatsResult => {
  const sortedData = [...data].sort((a, b) => a - b);
  const n = sortedData.length;
  const min = sortedData[0];
  const max = sortedData[n - 1];
  const range = max - min;
  
  // Regla de Sturges para número de clases (k) si no es manual
  const k = manualK || Math.ceil(1 + 3.322 * Math.log10(n));
  const amplitude = Number((range / k).toFixed(2));

  const mean = _.sum(sortedData) / n;
  
  // Mediana
  const mid = Math.floor(n / 2);
  const median = n % 2 !== 0 ? sortedData[mid] : (sortedData[mid - 1] + sortedData[mid]) / 2;

  // Moda
  const counts = _.countBy(sortedData);
  const maxCount = _.max(Object.values(counts));
  const mode = Object.keys(counts)
    .filter(key => counts[key] === maxCount)
    .map(Number);

  // Varianza y Desviación Estándar
  const variance = _.sum(sortedData.map(x => Math.pow(x - mean, 2))) / (n - 1);
  const stdDev = Math.sqrt(variance);

  // Tabla de Frecuencias
  const table: FrequencyData[] = [];
  let currentMin = min;
  let accumulatedFi = 0;

  for (let i = 0; i < k; i++) {
    const currentMax = Number((currentMin + amplitude).toFixed(2));
    // En la última clase, incluimos el máximo exacto
    const fi = sortedData.filter(x => 
      i === k - 1 ? (x >= currentMin && x <= max) : (x >= currentMin && x < currentMax)
    ).length;
    
    accumulatedFi += fi;
    const fr = fi / n;

    table.push({
      class: `[${currentMin.toFixed(2)} - ${currentMax.toFixed(2)}${i === k - 1 ? ']' : ')'}`,
      min: currentMin,
      max: currentMax,
      fi,
      fr,
      Fi: accumulatedFi,
      Fr: accumulatedFi / n,
      mid: (currentMin + currentMax) / 2
    });
    
    currentMin = currentMax;
  }

  return {
    sortedData, range, k, amplitude, min, max,
    mean, median, mode, variance, stdDev, table
  };
};

export const getStemAndLeaf = (data: number[]) => {
  const stems: { [key: number]: number[] } = {};
  data.forEach(val => {
    const stem = Math.floor(val / 10);
    const leaf = Math.round(val % 10);
    if (!stems[stem]) stems[stem] = [];
    stems[stem].push(leaf);
  });
  
  return Object.keys(stems).map(Number).sort((a,b) => a-b).map(stem => ({
    stem,
    leaves: stems[stem].sort((a,b) => a-b)
  }));
};

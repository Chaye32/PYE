export const factorial = (n: number): number => {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
};

export const permutation = (n: number, r: number): number => {
  if (n < r) return 0;
  return factorial(n) / factorial(n - r);
};

export const combination = (n: number, r: number): number => {
  if (n < r) return 0;
  return factorial(n) / (factorial(r) * factorial(n - r));
};

export const setOperations = (setA: string[], setB: string[]) => {
  const a = new Set(setA.map(s => s.trim()).filter(s => s !== ""));
  const b = new Set(setB.map(s => s.trim()).filter(s => s !== ""));
  
  const union = new Set([...a, ...b]);
  const intersection = new Set([...a].filter(x => b.has(x)));
  const differenceAB = new Set([...a].filter(x => !b.has(x)));
  const differenceBA = new Set([...b].filter(x => !a.has(x)));
  
  return {
    union: Array.from(union).sort(),
    intersection: Array.from(intersection).sort(),
    diffAB: Array.from(differenceAB).sort(),
    diffBA: Array.from(differenceBA).sort(),
  };
};

export const multiplicationRule = (stages: number[]): number => {
  return stages.reduce((acc, curr) => acc * curr, 1);
};

export const generateTreeData = (stages: string[][]) => {
  // Función recursiva para generar todas las rutas del árbol
  const generatePaths = (currentStage: number, currentPath: string[]): string[][] => {
    if (currentStage === stages.length) return [currentPath];
    
    let paths: string[][] = [];
    for (const option of stages[currentStage]) {
      paths = [...paths, ...generatePaths(currentStage + 1, [...currentPath, option])];
    }
    return paths;
  };
  
  return generatePaths(0, []);
};

export const probabilityOfEvent = (data: number[], condition: string): number => {
  try {
    const total = data.length;
    if (total === 0) return 0;
    const cleanCond = condition.replace(/x/g, 'val').trim();
    const count = data.filter(val => {
      try {
        // eslint-disable-next-line no-eval
        return eval(cleanCond);
      } catch {
        return false;
      }
    }).length;
    return count / total;
  } catch {
    return 0;
  }
};

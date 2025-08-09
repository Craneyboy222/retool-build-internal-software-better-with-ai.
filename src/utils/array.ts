export const uniqueArray = <T>(arr: T[]): T[] => {
  return Array.from(new Set(arr));
};

export const flattenArray = <T>(arr: T[][]): T[] => {
  return arr.reduce((flat, toFlatten) => flat.concat(toFlatten), []);
};

export const chunkArray = <T>(arr: T[], size: number): T[][] => {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};
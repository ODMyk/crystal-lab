export interface Random {
  next(): number;
}

function create(seed: number): Random {
  let currentSeed = seed % 2147483647;

  if (currentSeed <= 0) currentSeed += 2147483646;

  const a = 16807;
  const m = 2147483647;

  return {
    next: (): number => {
      currentSeed = (a * currentSeed) % m;
      return currentSeed / m;
    },
  };
}

export const Random = {
  create,
};

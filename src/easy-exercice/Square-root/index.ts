const sqrtComplex = (x: number): number => {
  const factoring: number[] = [2, 3, 5, 7, 11];
  const divisible: number[] = [];

  for (let i = 0; i < factoring.length; i++) {
    while (x % factoring[i] === 0) {
      divisible.push(factoring[i]);
      x /= factoring[i];
    }
  }

  let outside = 1;
  let inside = 1;

  for (let i = 0; i < divisible.length; i++) {
    if (divisible[i] === -1) continue;

    for (let j = i + 1; j < divisible.length; j++) {
      if (divisible[i] === divisible[j]) {
        outside *= divisible[i];

        divisible[i] = -1;
        divisible[j] = -1;

        break;
      }
    }
  }

  for (const factor of divisible) {
    if (factor !== -1) {
      inside *= factor;
    }
  }

  let root = 0;

  while ((root + 1) * (root + 1) <= inside) {
    root++;
  }

  return outside * root;
};

export default sqrtComplex;

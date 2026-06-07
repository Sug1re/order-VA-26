export const shuffle = <T>(array: T[]): T[] => {
  const sf = [...array];

  for (let i = sf.length - 1; i > 0; i--) {
    const random = Math.floor(Math.random() * (i + 1));

    [sf[i], sf[random]] = [
      sf[random],
      sf[i],
    ];
  }

  return sf;
};
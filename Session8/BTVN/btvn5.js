const players = [
    "Messi - ronado - 25 - 15",
    "Rona - ronado - 30 - 10",
    "Neymar - ronado - 18 - 20",
    "De gea - quanghai - 8 - 25",
    "Kante - quanghai - 2 - 5",
    "Van - De gear - 5 - 3",
    "Alesando - linda - 0 - 1",
];
function reportTopPerformers(minPerformance, players) {
  const filtered = players
    .map(p => {
      const parts = p.split(" - ");
      const name = parts[0];
      const goals = Number(parts[2]);
      const assists = Number(parts[3]);
      return { name, performance: goals + assists };
    })
    .filter(p => p.performance >= minPerformance);
  filtered.forEach(p => {
    console.log(`${p.name}: ${p.performance}`);
  });
  const total = filtered.reduce((sum, p) => sum + p.performance, 0);
  console.log(`Tổng hiệu suất: ${total}`);
  return total;
}
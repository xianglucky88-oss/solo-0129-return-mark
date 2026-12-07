export function ranking(players) {
  function compare(a, b) {
    return b.score - a.score || b.caught - a.caught || a.fouls - b.fouls;
  }
  const sorted = players.map(({ name, score, caught, fouls }, index) => ({ index, name, score, caught, fouls })).sort(compare);
  return sorted.map((row, index) => ({ ...row, rank: sorted.findIndex(other => compare(row, other) === 0) + 1, order: index + 1 }));
}

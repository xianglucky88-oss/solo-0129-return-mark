export function standings(fixtures) {
  const teams = new Map();
  for (const fixture of fixtures) {
    const [a, b] = fixture.result.ranking;
    for (const team of [a, b]) {
      if (!teams.has(team.name)) teams.set(team.name, { name: team.name, played: 0, points: 0, difference: 0, pending: 0 });
      const row = teams.get(team.name);
      if (fixture.phase !== 'certified') {
        row.pending++;
        continue;
      }
      row.played++;
      row.points += a.rank === b.rank ? 1 : team === a ? 3 : 0;
      row.difference += team.score - (team === a ? b.score : a.score);
    }
  }
  const compares = (a, b) => b.points - a.points || b.difference - a.difference;
  const sorted = [...teams.values()].sort(compares);
  return sorted.map(row => ({ ...row, rank: sorted.findIndex(peer => compares(peer, row) === 0) + 1 }));
}

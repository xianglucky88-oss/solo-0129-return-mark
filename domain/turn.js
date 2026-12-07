export function slot(index, rosterSize) {
  return { playerIndex: index % rosterSize, round: Math.floor(index / rosterSize) + 1 };
}

export function phase(completed, total) {
  if (completed === total) return 'final';
  return completed === 0 ? 'ready' : 'active';
}

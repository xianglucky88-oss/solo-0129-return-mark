export function judgeGate(flight, venue) {
  if (flight.reach < 2) return { passed: false, reason: 'short' };
  if (flight.reach > 4) return { passed: false, reason: 'high' };
  if (!venue.gates.includes(flight.gate)) return { passed: false, reason: 'unmarked' };
  return { passed: true, reason: 'passed' };
}

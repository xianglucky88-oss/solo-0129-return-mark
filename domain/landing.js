export function zoneAt(flight, venue) {
  if (venue.closed.includes(flight.landing)) return 'closed';
  if (flight.radius > 1.6) return 'outside';
  return flight.radius <= .65 ? 'center' : 'outer';
}

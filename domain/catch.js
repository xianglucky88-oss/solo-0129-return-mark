import { separation } from './sector.js';

export function closeCatch(throwing, flight, zone, stamina, count) {
  const breadth = throwing.mode === 'wide' ? 1 : 0;
  const difference = separation(throwing.catchSector, flight.landing, count);
  const timingError = Math.abs(throwing.timing - flight.arrival);
  if (zone === 'closed' || zone === 'outside') return { caught: false, difference, timingError, reason: zone };
  if (stamina < 1 + breadth) return { caught: false, difference, timingError, reason: 'fatigue' };
  if (difference > breadth) return { caught: false, difference, timingError, reason: 'sector' };
  if (timingError > breadth) return { caught: false, difference, timingError, reason: 'timing' };
  return { caught: true, difference, timingError, reason: 'caught' };
}

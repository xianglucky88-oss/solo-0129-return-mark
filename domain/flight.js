import { sectorOf, wrap } from './sector.js';

export function fly(throwing, gear, wind, venue) {
  const { heading, power } = throwing;
  const drift = wind.cross * (3 - gear.stability) / 4;
  const gateHeading = wrap(heading + drift / 2, venue.count);
  const returnHeading = wrap(heading + gear.turn + drift, venue.count);
  return {
    release: heading,
    gateAngle: gateHeading,
    gate: sectorOf(gateHeading, venue.count),
    returnAngle: returnHeading,
    landing: sectorOf(returnHeading, venue.count),
    radius: Math.max(0, Math.abs(power - gear.center) + .3 * Math.abs(wind.cross) + .35 * wind.head),
    arrival: power + (wind.head > 0 ? 1 : 0),
    reach: power - wind.head,
  };
}

import { spend } from './gear.js';
import { fly } from './flight.js';
import { judgeGate } from './gate.js';
import { zoneAt } from './landing.js';
import { closeCatch } from './catch.js';
import { exert } from './stamina.js';
import { award } from './scoring.js';

export function resolveThrow(player, move, wind, venue) {
  const gear = player.gear[move.gear];
  const effort = exert(player, move);
  spend(gear);
  const flight = fly(move, gear, wind, venue);
  const gate = judgeGate(flight, venue);
  const zone = zoneAt(flight, venue);
  const catching = closeCatch(move, flight, zone, player.stamina, venue.count);
  const score = award(player, gate, zone, catching, move.mode);
  return { gear: gear.name, effort, flight, gate, zone, catching, score };
}

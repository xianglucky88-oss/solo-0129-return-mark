import { venue } from './venue.js';
import { windCycle, windFor } from './wind.js';
import { roster } from './roster.js';
import { replay } from './log.js';
import { ranking } from './ranking.js';
import { phase, slot } from './turn.js';
import { integer, requireRule } from './validate.js';

export function run(input) {
  requireRule(input && input.version === 1, '输入版本须为 1');
  const course = venue(input.venue);
  const wind = windCycle(input.wind);
  const players = roster(input.players);
  const total = integer(input.rounds, 1, 10, '回合数') * players.length;
  requireRule(Array.isArray(input.moves) && input.moves.length <= total, '出手记录超过本赛投次');
  const events = replay(input.moves, players, course, wind);
  const stage = phase(events.length, total);
  return {
    version: 1, venue: course, phase: stage, total, players, events, ranking: ranking(players),
    next: stage === 'final' ? null : { ...slot(events.length, players.length), wind: windFor(wind, events.length) },
  };
}

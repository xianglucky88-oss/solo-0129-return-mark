import { run } from './run.js';
import { refereeEntry } from './league-card.js';
import { InputError, requireRule } from './validate.js';

export function reviewFixture({ id, match, revisions }) {
  let inputs = [...(Array.isArray(match.moves) ? match.moves : [])];
  let replay = run(match);
  let certificate = null;
  const audit = [];
  for (const raw of revisions) {
    const entry = refereeEntry(raw, replay);
    if (entry.kind === 'certify') {
      requireRule(replay.phase === 'final' && !certificate, '只有完赛且待签认的赛程可以签认');
      certificate = entry.referee;
      audit.push(entry);
      continue;
    }
    const amended = inputs.slice();
    const index = entry.turn - 1;
    if (entry.kind === 'withdraw') amended.length = index;
    else amended[index] = raw.move;
    let next;
    try {
      next = run({ ...match, moves: amended });
    } catch (error) {
      if (error instanceof InputError) throw new InputError(`赛程 ${id} 改判无法重放：${error.message}`);
      throw error;
    }
    const changedTurns = replay.events.slice(index).filter((event, offset) => {
      const other = next.events[index + offset];
      return !other || JSON.stringify(other) !== JSON.stringify(event);
    }).map(event => event.turn);
    audit.push({ ...entry, changedTurns, invalidatedCertificate: certificate });
    inputs = amended;
    replay = next;
    certificate = null;
  }
  return { id, phase: certificate ? 'certified' : replay.phase === 'final' ? 'awaiting-referee' : 'open',
    certificate, audit, result: replay };
}

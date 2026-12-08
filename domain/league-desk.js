import { leagueCard } from './league-card.js';
import { reviewFixture } from './fixture-review.js';
import { standings } from './league-table.js';
import { example } from './example.js';

export function closeLeague(input) {
  const cards = leagueCard(input);
  const fixtures = cards.map(reviewFixture);
  return { sealed: fixtures.every(fixture => fixture.phase === 'certified'), fixtures, table: standings(fixtures) };
}

export function refereeSample() {
  const initial = example();
  const complete = { ...initial, rounds: 2, moves: [...initial.moves, { kind: 'rest' }, { kind: 'rest' }] };
  return { version: 1, fixtures: [
    { id: '晨场', match: complete, revisions: [{ kind: 'certify', referee: '周裁判' }] },
    { id: '晚场', match: complete, revisions: [
      { kind: 'certify', referee: '梁裁判' },
      { kind: 'replace', turn: 1, move: { kind: 'rest' }, reason: '更正投次记录' },
    ] },
  ] };
}

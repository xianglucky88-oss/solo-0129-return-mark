import { closeLeague, refereeSample } from '../domain/league-desk.js';
import assert from 'node:assert/strict';
import { run } from '../domain/run.js';
import { example } from '../domain/example.js';

const shot = values => ({ kind:'throw', gear:0, heading:2, power:3, catchSector:6, timing:3, mode:'precise', ...values });
function play(moves, configure = () => {}) {
  const input = example();
  input.wind = [{ cross:0, head:0 }];
  input.moves = moves;
  configure(input);
  return run(input);
}

export const scenarios = {
  league_certify() {
    const input = refereeSample();
    const review = closeLeague(input);
    assert.equal(review.sealed, false);
    assert.equal(review.table[0].played, 1);
    assert.equal(review.fixtures[1].audit[1].invalidatedCertificate, '梁裁判');
    assert(review.fixtures[1].audit[1].changedTurns.includes(3));
    input.fixtures[1].revisions.push({ kind:'certify', referee:'杨裁判' });
    assert.equal(closeLeague(input).sealed, true);
    assert.equal(closeLeague(input).table[0].played, 2);
  },
  league_withdraw() {
    const input = refereeSample();
    input.fixtures[0].revisions.push({ kind:'withdraw', turn:3, reason:'录像缺失' });
    const result = closeLeague(input);
    assert.equal(result.fixtures[0].phase,'open');
    assert.deepEqual(result.fixtures[0].audit.at(-1).changedTurns,[3,4]);
    assert.equal(result.table[0].played,0);
    input.fixtures[0].revisions.push({ kind:'certify',referee:'杜裁判' });
    assert.throws(() => closeLeague(input), /只有完赛/);
  },
  venue() {
    assert.equal(play([shot({ heading: 3, catchSector: 7 })]).events[0].outcome.zone, 'closed');
    assert.throws(() => play([], input => { input.venue.gates = [1, 1]; }), /不能重复/);
  },
  wind() {
    const calm = play([shot()]).events[0];
    const gust = play([shot()], input => { input.wind[0] = { cross: 2, head: 1 }; }).events[0];
    assert.equal(calm.outcome.flight.landing, 6);
    assert.equal(gust.outcome.flight.landing, 7);
    assert.equal(gust.outcome.flight.arrival, 4);
    assert.throws(() => play([], input => { input.wind = []; }), /风档表/);
  },
  gear() {
    const cap = input => { input.players[0].gear[0].uses = 1; };
    assert.equal(play([shot()], cap).players[0].gear[0].uses, 0);
    assert.throws(() => play([shot(), { kind:'rest' }, shot()], cap), /第 3 投.*用完/);
  },
  gate() {
    const result = play([shot(), shot({ heading: 1, catchSector: 5 })]);
    assert.equal(result.events[0].outcome.gate.passed, true);
    assert.equal(result.events[1].outcome.gate.reason, 'unmarked');
    assert.equal(result.events[1].outcome.score.points, 0);
  },
  landing() {
    const result = play([shot(), shot({ power:5 }), shot({ power:4, timing:4 })]);
    assert.deepEqual(result.events.map(x => x.outcome.zone), ['center','outside','outer']);
  },
  catch() {
    const result = play([shot({ timing:4 }), shot({ catchSector:5, timing:4, mode:'wide' })]);
    assert.equal(result.events[0].outcome.catching.reason, 'timing');
    assert.equal(result.events[1].outcome.catching.caught, true);
    assert.equal(result.players[1].stamina, 5);
  },
  penalty() {
    const result = play([shot(), {kind:'rest'}, shot({ heading:3, catchSector:7 })]);
    assert.equal(result.players[0].streak, 0);
    assert.equal(result.players[0].fouls, 1);
    assert.equal(result.players[0].score, 5);
  },
  turn() {
    assert.equal(play([]).phase, 'ready');
    const rest = {kind:'rest'};
    const completed = play([shot(), rest, rest, rest], input => { input.rounds = 2; });
    assert.deepEqual(completed.events.map(row => row.playerIndex), [0,1,0,1]);
    assert.equal(completed.players[0].stamina, 8);
    assert.equal(completed.next, null);
    assert.throws(() => play([rest, rest, rest], input => { input.rounds = 1; }), /超过/);
  },
  score() {
    const result = play([shot(), shot(), shot()]);
    assert.equal(result.events[2].outcome.score.bonus, 1);
    assert.deepEqual(result.ranking.map(row => row.score), [15, 7]);
    assert.deepEqual(play([shot(), shot()]).ranking.map(row => row.rank), [1,1]);
  },
  replay() {
    const input = example();
    const before = JSON.stringify(input);
    assert.deepEqual(run(input), run(JSON.parse(before)));
    assert.equal(JSON.stringify(input), before);
    assert.throws(() => run({ ...input, moves:[shot({ power:9 })] }), /第 1 投.*力量/);
  },
};

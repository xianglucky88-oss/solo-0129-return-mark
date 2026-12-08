import { element, scoreTable } from './elements.js';

const reasons = { caught:'接住', closed:'禁接犯规', outside:'出界', fatigue:'体力不足', sector:'错区', timing:'错拍' };

export function scorecard(evidence, match, select) {
  element('h2', '积分与回接', evidence);
  scoreTable(evidence, ['名次', '选手', '积分', '回接', '犯规', '体力'], match.ranking.map(row => [
    row.rank, row.name, row.score, row.caught, row.fouls, match.players[row.index].stamina,
  ]));
  element('h2', '逐投裁决', evidence);
  const rows = scoreTable(evidence, ['投次', '选手', '过门', '回接', '本投'], match.events.map(event => {
    const { gate, catching, score } = event.outcome;
    return [event.turn, event.player, gate ? gate.passed ? '有效' : '未过' : '休息', reasons[catching?.reason] ?? '—', score?.points ?? 0];
  }));
  rows.forEach((row, index) => {
    const button = element('button', '看落点', element('td', undefined, row));
    button.type = 'button';
    button.addEventListener('click', () => {
      rows.forEach(item => item.toggleAttribute('data-active', item === row));
      select(match.events[index]);
    });
  });
}

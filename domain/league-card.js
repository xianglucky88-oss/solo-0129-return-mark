import { integer, label, requireRule } from './validate.js';

export function leagueCard(input) {
  requireRule(input?.version === 1 && Array.isArray(input.fixtures) && input.fixtures.length >= 1 && input.fixtures.length <= 12,
    '联赛须提供 1 至 12 份赛程');
  const seen = new Set();
  return input.fixtures.map(fixture => {
    const id = label(fixture?.id, '赛程编号');
    requireRule(!seen.has(id), `赛程重复：${id}`);
    seen.add(id);
    const match = fixture.match;
    requireRule(Array.isArray(match?.players) && match.players.length === 2, `赛程 ${id} 须有两队`);
    const names = match.players.map(player => label(player?.name, '队名'));
    requireRule(names[0] !== names[1], '同队不能互赛');
    const revisions = fixture.revisions ?? [];
    requireRule(Array.isArray(revisions) && revisions.length <= 10, '每场最多登记十条复核');
    return { id, match, revisions };
  });
}

export function refereeEntry(entry, replay) {
  requireRule(entry && ['replace', 'withdraw', 'certify'].includes(entry.kind), '无效的裁判记录');
  if (entry.kind === 'certify') return { kind: entry.kind, referee: label(entry.referee, '裁判') };
  const turn = integer(entry.turn, 1, replay.events.length, '复核投次');
  if (entry.kind === 'replace') requireRule(entry.move, '缺少改判后的出手记录');
  return { kind: entry.kind, turn, reason: label(entry.reason, '复核理由') };
}

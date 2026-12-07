import { kit } from './gear.js';
import { label, requireRule } from './validate.js';

export function roster(raw) {
  requireRule(Array.isArray(raw) && raw.length >= 2 && raw.length <= 4, '比赛须有 2 至 4 位选手');
  const players = raw.map(player => {
    requireRule(player && typeof player === 'object', '选手格式错误');
    return {
      name: label(player.name, '选手名'),
      gear: kit(player.gear),
      stamina: 8,
      streak: 0,
      caught: 0,
      score: 0,
      fouls: 0,
    };
  });
  requireRule(new Set(players.map(player => player.name)).size === players.length, '选手名称不可重复');
  return players;
}

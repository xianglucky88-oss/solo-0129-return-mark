import { integer, requireRule } from './validate.js';

export function action(raw, player, count) {
  requireRule(raw && (raw.kind === 'rest' || raw.kind === 'throw'), '出手记录须为投掷或休息');
  if (raw.kind === 'rest') return { kind: 'rest' };
  requireRule(raw.mode === 'precise' || raw.mode === 'wide', '回接方式须为窄接或宽接');
  return {
    kind: 'throw',
    gear: integer(raw.gear, 0, player.gear.length - 1, '器材位置'),
    heading: integer(raw.heading, 0, count - 1, '去程扇区'),
    power: integer(raw.power, 1, 5, '力量'),
    catchSector: integer(raw.catchSector, 0, count - 1, '接球扇区'),
    timing: integer(raw.timing, 1, 6, '出手后接球拍数'),
    mode: raw.mode,
  };
}

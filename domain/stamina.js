import { requireRule } from './validate.js';

export function throwingCost(move) {
  return Math.ceil(move.power / 2) + (move.mode === 'wide' ? 1 : 0);
}

export function exert(player, move) {
  const fee = throwingCost(move);
  requireRule(player.stamina >= fee, '体力不足，需减少力量或改为休息');
  player.stamina -= fee;
  return fee;
}

export function recover(player) {
  const previous = player.stamina;
  player.stamina = Math.min(8, player.stamina + 3);
  return player.stamina - previous;
}

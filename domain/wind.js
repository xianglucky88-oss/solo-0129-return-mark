import { integer, requireRule } from './validate.js';

export function windCycle(raw) {
  requireRule(Array.isArray(raw) && raw.length >= 1 && raw.length <= 12, '风档表须有 1 至 12 档');
  return raw.map(entry => {
    requireRule(entry && typeof entry === 'object', '风档格式错误');
    return { cross: integer(entry.cross, -2, 2, '横风'), head: integer(entry.head, -1, 1, '顶风') };
  });
}

export function windFor(cycle, turn) {
  return cycle[turn % cycle.length];
}

import { integer, label, requireRule } from './validate.js';

export function kit(raw) {
  requireRule(Array.isArray(raw) && raw.length >= 1 && raw.length <= 6, '每人需要 1 至 6 台回标');
  const equipment = raw.map(item => {
    requireRule(item && typeof item === 'object', '回标器材格式错误');
    return {
      name: label(item.name, '回标名'),
      turn: integer(item.turn, 2, 6, '回旋偏转'),
      center: integer(item.center, 2, 4, '额定力量'),
      stability: integer(item.stability, 0, 2, '抗侧漂'),
      uses: integer(item.uses, 1, 12, '剩余投掷次数'),
    };
  });
  requireRule(new Set(equipment.map(item => item.name)).size === equipment.length, '同一组器材名称不可重复');
  return equipment;
}

export function spend(gear) {
  requireRule(gear.uses > 0, '该回标已用完规定次数');
  gear.uses -= 1;
}

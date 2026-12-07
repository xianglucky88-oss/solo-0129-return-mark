import { integer, requireRule } from './validate.js';

export function venue(raw) {
  requireRule(raw && typeof raw === 'object', '缺少场地配置');
  const count = integer(raw.sectors, 6, 12, '扇区数');
  function sectors(values, title) {
    requireRule(Array.isArray(values) && values.length <= count, `${title}格式错误`);
    const next = values.map(value => integer(value, 0, count - 1, title));
    requireRule(new Set(next).size === next.length, `${title}不能重复`);
    return next;
  }
  const gates = sectors(raw.gates, '门标');
  const closed = sectors(raw.closed, '封闭回接区');
  requireRule(gates.length > 0 && closed.length < count, '至少保留一个门标和一个可回接区');
  return { count, gates, closed };
}

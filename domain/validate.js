export class InputError extends Error {}

export function requireRule(condition, message) {
  if (!condition) throw new InputError(message);
}

export function integer(value, minimum, maximum, label) {
  requireRule(Number.isInteger(value) && value >= minimum && value <= maximum,
    `${label}须为 ${minimum} 至 ${maximum} 的整数`);
  return value;
}

export function label(value, field) {
  requireRule(typeof value === 'string' && value.trim().length > 0 && value.length <= 24,
    `${field}须为 1 至 24 字的文本`);
  return value.trim();
}

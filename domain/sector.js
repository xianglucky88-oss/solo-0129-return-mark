export function wrap(value, count) {
  return ((value % count) + count) % count;
}

export function sectorOf(heading, count) {
  return wrap(Math.floor(heading + .5), count);
}

export function separation(first, second, count) {
  const difference = wrap(first - second, count);
  return Math.min(difference, count - difference);
}

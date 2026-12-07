import { choice, field } from './elements.js';

export function moveFields(form, entry, document) {
  const previous = Object.fromEntries(new FormData(form));
  form.replaceChildren();
  if (!entry) {
    form.textContent = '本场投次已结束';
    return;
  }
  const player = document.players[entry.playerIndex];
  choice(form, '动作', 'kind', [['throw','投掷'],['rest','休息']], previous.kind || 'throw');
  choice(form, '回标', 'gear', player.gear.map((item, i) => [i, item.name]), player.gear[Number(previous.gear)] ? previous.gear : '0');
  const sector = { min: 0, max: document.venue.sectors - 1, required: true };
  field(form, '门标方向', 'heading', 'number', Math.min(Number(previous.heading ?? 2), sector.max), sector);
  field(form, '力量', 'power', 'number', previous.power ?? 3, { min: 1, max: 5, required: true });
  field(form, '回接方向', 'catchSector', 'number', Math.min(Number(previous.catchSector ?? 6), sector.max), sector);
  field(form, '回接拍数', 'timing', 'number', previous.timing ?? 3, { min: 1, max: 6, required: true });
  choice(form, '回接方式', 'mode', [['precise','窄接'],['wide','宽接']], previous.mode || 'precise');
}

export function newMove(input, form) {
  const data = new FormData(form);
  if (!data.has('kind')) return input;
  if (!form.reportValidity()) throw new Error('请填写有效的出手参数');
  const kind = data.get('kind');
  if (kind === 'rest') return { ...input, moves: [...input.moves, { kind }] };
  const fields = ['gear', 'heading', 'power', 'catchSector', 'timing'];
  const move = Object.fromEntries(fields.map(name => [name, Number(data.get(name))]));
  return { ...input, moves: [...input.moves, { kind, mode: data.get('mode'), ...move }] };
}

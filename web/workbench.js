import { pitch } from './field-map.js';
import { scorecard } from './scorecard.js';
import { moveFields, newMove } from './moves.js';

export const filename = 'return-mark-results.json';
export const inputFilename = 'return-mark-match.json';
export const nextInput = newMove;

export function setup(_form, picker) {
  picker.accept = '.json,application/json';
}

export async function importAsset(file) {
  if (file.size > 2 * 1024 * 1024) throw new Error('比赛档超过 2 MiB');
  return JSON.parse(await file.text());
}

export function present({ view, evidence, result, input, form }) {
  const show = event => {
    view.replaceChildren();
    pitch(view, result.venue, event?.outcome.flight);
  };
  show(result.events.at(-1));
  scorecard(evidence, result, show);
  moveFields(form, result.next, input);
  const person = result.next ? input.players[result.next.playerIndex].name : '';
  const wind = result.next?.wind;
  return { status: wind ? `${person}出手 · 横风 ${wind.cross} / 顶风 ${wind.head}` : '比赛已结算' };
}

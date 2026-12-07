import { action } from './actions.js';
import { recover } from './stamina.js';
import { resolveThrow } from './throw.js';
import { slot } from './turn.js';
import { InputError } from './validate.js';
import { windFor } from './wind.js';

export function replay(moves, players, venue, cycle) {
  return moves.map((input, index) => {
    const { playerIndex, round } = slot(index, players.length);
    const player = players[playerIndex];
    const wind = windFor(cycle, index);
    try {
      const move = action(input, player, venue.count);
      const outcome = move.kind === 'rest' ? { recovered: recover(player) } : resolveThrow(player, move, wind, venue);
      if (move.kind === 'rest') player.streak = 0;
      return { turn: index + 1, playerIndex, player: player.name, round, move, wind, outcome, stamina: player.stamina, runningScore: player.score };
    } catch (error) {
      if (error instanceof InputError) throw new InputError(`第 ${index + 1} 投：${error.message}`);
      throw error;
    }
  });
}

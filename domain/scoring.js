export function award(player, gate, landing, catching, mode) {
  const foul = landing === 'closed';
  if (foul) player.fouls += 1;
  if (catching.caught) player.caught += 1;
  const qualified = gate.passed && catching.caught;
  player.streak = qualified ? player.streak + 1 : 0;
  const bonus = qualified ? Math.min(3, player.streak - 1) : 0;
  const points = foul ? -2 : qualified ? 4 + (landing === 'center' ? 2 : 1) + bonus + (mode === 'precise' ? 1 : 0) : 0;
  player.score += points;
  return { points, bonus, foul, qualified };
}

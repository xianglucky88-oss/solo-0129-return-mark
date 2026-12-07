const gear = () => [
  { name: '纸鸢四号', turn: 4, center: 3, stability: 1, uses: 5 },
  { name: '素梭二号', turn: 2, center: 2, stability: 2, uses: 4 },
];

export function example() {
  return {
    version: 1,
    venue: { sectors: 8, gates: [0, 2, 4, 6], closed: [7] },
    wind: [{ cross: 0, head: 0 }, { cross: 1, head: 0 }, { cross: -1, head: 0 }],
    rounds: 4,
    players: [{ name: '朱队', gear: gear() }, { name: '靛队', gear: gear() }],
    moves: [
      { kind: 'throw', gear: 0, heading: 2, power: 3, catchSector: 6, timing: 3, mode: 'precise' },
      { kind: 'throw', gear: 1, heading: 0, power: 2, catchSector: 2, timing: 2, mode: 'wide' },
    ],
  };
}

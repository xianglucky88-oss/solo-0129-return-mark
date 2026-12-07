import { element } from './elements.js';

export function pitch(view, venue, flight) {
  const canvas = element('canvas', undefined, view);
  canvas.width = 670;
  canvas.height = 500;
  canvas.setAttribute('aria-label', '场地扇区图');
  const ctx = canvas.getContext('2d');
  const [x, y, radius] = [335, 250, 193];
  const angle = value => 2 * Math.PI * value / venue.count - Math.PI / 2;
  const point = (position, distance) => [x + distance * Math.cos(angle(position)), y + distance * Math.sin(angle(position))];
  ctx.fillStyle = '#20212a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < venue.count; i++) {
    const closed = venue.closed.includes(i);
    const gate = venue.gates.includes(i);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, radius, angle(i - .5), angle(i + .5));
    ctx.closePath();
    ctx.fillStyle = closed ? '#623b38' : i % 2 ? '#35363d' : '#41434a';
    ctx.fill();
    ctx.strokeStyle = '#676776';
    ctx.stroke();
    ctx.font = '16px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = gate ? '#ffc18c' : '#e4e6ed';
    ctx.fillText(`${i}${gate ? ' 门' : closed ? ' 禁' : ''}`, ...point(i, radius + 26));
  }
  for (const scale of [.42, .7]) {
    ctx.beginPath();
    ctx.arc(x, y, radius * scale, 0, Math.PI * 2);
    ctx.strokeStyle = '#9797a4';
    ctx.stroke();
  }
  if (flight) {
    const gate = point(flight.gateAngle, radius * .94);
    const land = point(flight.returnAngle, Math.min(radius * 1.02, radius * (.27 + flight.radius * .39)));
    const far = point(flight.gateAngle, radius * 1.13);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(...gate);
    ctx.quadraticCurveTo(...far, ...land);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ff8c5f';
    ctx.stroke();
    for (const [a, b] of [gate, land]) {
      ctx.beginPath();
      ctx.arc(a, b, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#fff0ba';
      ctx.fill();
    }
  }
}

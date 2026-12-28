// Custom Saudi Nitaqat 3-tier ascending compliance bar emblem on deep Saudi emerald (#1e5640).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRoundedRect(x, y, rx, ry, rw, rh, r) {
  if (x < rx || x > rx + rw || y < ry || y > ry + rh) return false;
  const cx = Math.max(rx + r, Math.min(rx + rw - r, x));
  const cy = Math.max(ry + r, Math.min(ry + rh - r, y));
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const bw = n * 0.14;
  const gap = n * 0.06;
  const baseBottom = n * 0.75;
  const startX = (n - (bw * 3 + gap * 2)) / 2;
  const bars = [
    { x: startX, h: n * 0.22, color: 0xe6d49b },                  // Warm gold accent (threshold step)
    { x: startX + bw + gap, h: n * 0.36, color: 0xf5f3ec },       // Paper cream
    { x: startX + (bw + gap) * 2, h: n * 0.50, color: 0xf5f3ec }  // Paper cream (top band)
  ];
  const radius = Math.max(2, n * 0.025);

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      let color = 0x1e5640; // Saudi emerald base
      const px = x + 0.5;
      const py = y + 0.5;
      for (const bar of bars) {
        if (inRoundedRect(px, py, bar.x, baseBottom - bar.h, bw, bar.h, radius)) {
          color = bar.color;
          break;
        }
      }
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}

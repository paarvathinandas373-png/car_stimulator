import * as THREE from 'three';

/**
 * Generates a 2x2 twill carbon fiber pattern canvas for reuse.
 */
export function createCarbonTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#15171a';
  ctx.fillRect(0, 0, size, size);

  const step = 16;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const parity = ((x / step) + (y / step)) % 2 === 0;
      const grad = ctx.createLinearGradient(x, y, x + step, y + step);
      if (parity) {
        grad.addColorStop(0, '#2a2e35');
        grad.addColorStop(0.5, '#1b1e23');
        grad.addColorStop(1, '#101215');
      } else {
        grad.addColorStop(0, '#121417');
        grad.addColorStop(0.5, '#252930');
        grad.addColorStop(1, '#17191d');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, step, step);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(12, 12);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a procedural livery texture mapped onto the car's body panels.
 * UV convention for our procedural body:
 *  - X (U): 0..1 across car width (left to right) when projected top-down, OR
 *  - We use a planar/box-friendly layout where center U=0.5 is the centerline of the car!
 *  Let's make sure the carBuilder maps top/hood/roof/trunk U around 0.5 (width) and V along length,
 *  and side panels map V along height/length cleanly.
 */
export function createLiveryTexture({
  baseColor,
  liveryId,
  accentColor,
  racingNumber,
  customText,
}) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // 1. Base coat
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  // Subtle metallic micro-grain
  if (liveryId === 'racing-stripes') {
    // Dual Le Mans stripes centered at U = 0.5
    const stripeW = 68;
    const gap = 26;
    const pinW = 10;
    const pinGap = 10;

    ctx.fillStyle = accentColor;
    ctx.fillRect(size / 2 - gap / 2 - stripeW, 0, stripeW, size);
    ctx.fillRect(size / 2 + gap / 2, 0, stripeW, size);

    // Pinstripes
    ctx.fillRect(size / 2 - gap / 2 - stripeW - pinGap - pinW, 0, pinW, size);
    ctx.fillRect(size / 2 + gap / 2 + stripeW + pinGap, 0, pinW, size);
  } else if (liveryId === 'side-motorsport') {
    // Diagonal motorsport slashes on left/right edges (U < 0.25 and U > 0.75)
    ctx.save();
    ctx.fillStyle = accentColor;
    for (let i = 0; i < 4; i++) {
      const yBase = 260 + i * 80;
      // Left side
      ctx.beginPath();
      ctx.moveTo(0, yBase);
      ctx.lineTo(240, yBase - 90);
      ctx.lineTo(240, yBase - 52);
      ctx.lineTo(0, yBase + 38);
      ctx.closePath();
      ctx.fill();

      // Right side
      ctx.beginPath();
      ctx.moveTo(size, yBase);
      ctx.lineTo(size - 240, yBase - 90);
      ctx.lineTo(size - 240, yBase - 52);
      ctx.lineTo(size, yBase + 38);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  } else if (liveryId === 'camo-geo') {
    // Deterministic polygonal camo shards
    const palette = [
      shadeColor(baseColor, -28),
      shadeColor(baseColor, 22),
      accentColor,
      '#181a1f',
    ];
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
      ctx.globalAlpha = 0.72;
      const cx = rand() * size;
      const cy = rand() * size;
      const r = 45 + rand() * 110;
      ctx.beginPath();
      const sides = 3 + Math.floor(rand() * 3);
      for (let s = 0; s < sides; s++) {
        const ang = (s / sides) * Math.PI * 2 + rand() * 0.6;
        const px = cx + Math.cos(ang) * r;
        const py = cy + Math.sin(ang) * r;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (liveryId === 'cyber-grid') {
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.85;
    const step = 64;
    for (let x = 0; x <= size; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    for (let y = 0; y <= size; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }
    // Glowing diagonal accent
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.25);
    ctx.lineTo(size * 0.5, size * 0.5);
    ctx.lineTo(size, size * 0.25);
    ctx.stroke();
    ctx.globalAlpha = 1;
  } else if (liveryId === 'two-tone') {
    // Upper/center aero contrast band
    ctx.fillStyle = accentColor;
    ctx.fillRect(size * 0.22, 0, size * 0.56, size);
  }

  // Optional Racing Number roundel on hood/center
  if (racingNumber && racingNumber.trim() !== '') {
    const num = racingNumber.trim().slice(0, 3);
    const cx = size / 2;
    const cy = size * 0.72;
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111111';
    ctx.stroke();

    ctx.fillStyle = '#111111';
    ctx.font = '900 74px "Inter", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(num, cx, cy + 3);
    ctx.restore();
  }

  // Optional Custom Text decal
  if (customText && customText.trim() !== '') {
    const text = customText.trim().toUpperCase().slice(0, 14);
    ctx.save();
    ctx.fillStyle = accentColor === baseColor ? '#ffffff' : accentColor;
    ctx.font = '800 38px "Inter", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, size / 2, size * 0.22);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function shadeColor(hex, percent) {
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, Math.max(0, (num >> 16) + amt));
  const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
  const B = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
  return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
}

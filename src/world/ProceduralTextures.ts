import * as THREE from 'three';

export interface WorldTextures {
  grassMap: THREE.CanvasTexture;
  grassBump: THREE.CanvasTexture;
  asphaltMap: THREE.CanvasTexture;
  concreteMap: THREE.CanvasTexture;
  buildingGlassMap: THREE.CanvasTexture;
  buildingGlassRoughness: THREE.CanvasTexture;
  helipadMap: THREE.CanvasTexture;
  waterNormalMap: THREE.CanvasTexture;
  carbonMap: THREE.CanvasTexture;
}

export function createWorldTextures(): WorldTextures {
  return {
    grassMap: makeGrassAlbedo(),
    grassBump: makeGrassBump(),
    asphaltMap: makeAsphaltTexture(),
    concreteMap: makeConcreteTexture(),
    buildingGlassMap: makeSkyscraperAlbedo(),
    buildingGlassRoughness: makeSkyscraperRoughness(),
    helipadMap: makeHelipadTexture(),
    waterNormalMap: makeWaterNormalMap(),
    carbonMap: makeCarbonTexture(),
  };
}

function makeGrassAlbedo(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#476e3a';
  ctx.fillRect(0, 0, size, size);

  // Organic soil & lush meadow patches
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 3 + Math.random() * 20;
    const pick = Math.random();
    if (pick < 0.35) ctx.fillStyle = 'rgba(54, 88, 42, 0.24)';
    else if (pick < 0.72) ctx.fillStyle = 'rgba(84, 122, 58, 0.2)';
    else if (pick < 0.92) ctx.fillStyle = 'rgba(110, 134, 66, 0.16)';
    else ctx.fillStyle = 'rgba(92, 78, 52, 0.14)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine blade texture strokes for crisp ground optical flow!
  ctx.lineWidth = 1;
  for (let i = 0; i < 4500; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(130, 165, 82, 0.22)' : 'rgba(38, 62, 28, 0.22)';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 4, y + 3 + Math.random() * 5);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(95, 95);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGrassBump(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 90 + Math.floor(Math.random() * 85);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(95, 95);
  return tex;
}

function makeAsphaltTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#2d323b';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const v = 35 + Math.floor(Math.random() * 35);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
    ctx.fillRect(x, y, 2, 2);
  }
  // Subtle tarmac expansion seams
  ctx.strokeStyle = 'rgba(18, 22, 28, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, size - 2, size - 2);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeConcreteTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#8b8f94';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const s = 2 + Math.random() * 8;
    const v = 115 + Math.floor(Math.random() * 48);
    ctx.fillStyle = `rgba(${v},${v},${v - 3},0.22)`;
    ctx.fillRect(x, y, s, s);
  }
  // Architectural panel joint lines
  ctx.strokeStyle = 'rgba(55, 58, 64, 0.38)';
  ctx.lineWidth = 2;
  for (let y = 0; y < size; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSkyscraperAlbedo(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  // Dark steel mullions background
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, size, size);

  const cols = 8;
  const rows = 12;
  const padX = 6;
  const padY = 6;
  const w = size / cols;
  const h = size / rows;

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const lit = Math.random() < 0.24;
      const grad = ctx.createLinearGradient(col * w, r * h, col * w, (r + 1) * h);
      if (lit) {
        grad.addColorStop(0, '#f8deb0');
        grad.addColorStop(1, '#c99c62');
      } else {
        const shade = 44 + Math.floor(Math.random() * 24);
        grad.addColorStop(0, `rgb(${shade + 22}, ${shade + 42}, ${shade + 62})`);
        grad.addColorStop(1, `rgb(${shade}, ${shade + 16}, ${shade + 32})`);
      }
      ctx.fillStyle = grad;
      ctx.fillRect(col * w + padX * 0.5, r * h + padY * 0.5, w - padX, h - padY);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 2);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSkyscraperRoughness(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  // Mullions are rougher (brighter); glass panes are glossy (darker)
  ctx.fillStyle = '#d0d0d0';
  ctx.fillRect(0, 0, size, size);

  const cols = 8;
  const rows = 12;
  const w = size / cols;
  const h = size / rows;
  ctx.fillStyle = '#222222';
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      ctx.fillRect(col * w + 3, r * h + 3, w - 6, h - 6);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 2);
  return tex;
}

function makeHelipadTexture(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#262c35';
  ctx.fillRect(0, 0, size, size);

  // Subtle weathered tarmac grain
  for (let i = 0; i < 3500; i++) {
    const v = 32 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgb(${v},${v + 3},${v + 7})`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }

  const cx = size / 2;
  const cy = size / 2;

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(248, 250, 252, 0.72)';
  ctx.lineWidth = 8;
  ctx.setLineDash([22, 16]);
  ctx.beginPath();
  ctx.arc(cx, cy, 165, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(cx - 68, cy - 84, 28, 168);
  ctx.fillRect(cx + 40, cy - 84, 28, 168);
  ctx.fillRect(cx - 68, cy - 15, 136, 30);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWaterNormalMap(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const dx =
        Math.cos(u * 3 + v * 2) * 0.35 +
        Math.cos(u * 7 - v * 5) * 0.2 +
        Math.sin(u * 11 + v * 9) * 0.1;
      const dy =
        Math.sin(u * 2 - v * 4) * 0.35 +
        Math.cos(u * 6 + v * 8) * 0.2 +
        Math.sin(u * 9 - v * 12) * 0.1;
      const idx = (y * size + x) * 4;
      img.data[idx] = Math.floor((dx * 0.5 + 0.5) * 255);
      img.data[idx + 1] = Math.floor((dy * 0.5 + 0.5) * 255);
      img.data[idx + 2] = 235;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(28, 28);
  return tex;
}

function makeCarbonTexture(): THREE.CanvasTexture {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#1b1f26';
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 8) {
    for (let x = 0; x < size; x += 8) {
      const even = ((x + y) / 8) % 2 === 0;
      ctx.fillStyle = even ? '#262c36' : '#161a20';
      ctx.fillRect(x, y, 7, 7);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ---------- seeded random ---------- */
let seed = 20261129;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ---------- canvas textures ---------- */
function ctex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) t.repeat.set(rep[0], rep[1]);
  return t;
}
const woodFloorTex = ctex(512, 512, (g, w, h) => {
  const rows = 8, ph = h / rows;
  for (let r = 0; r < rows; r++) {
    let x = -rnd() * w * 0.5;
    while (x < w) {
      const len = w * (0.35 + rnd() * 0.4);
      const c = [168 + rnd() * 26 - 13, 112 + rnd() * 20 - 10, 66 + rnd() * 14 - 7].map(Math.round);
      g.fillStyle = `rgb(${c})`; g.fillRect(x, r * ph, len, ph);
      for (let i = 0; i < 12; i++) {
        g.strokeStyle = `rgba(70,38,16,${0.05 + rnd() * 0.08})`; g.lineWidth = 0.6 + rnd();
        const y = r * ph + rnd() * ph; g.beginPath(); g.moveTo(x, y);
        g.bezierCurveTo(x + len * .3, y + rnd() * 6 - 3, x + len * .6, y + rnd() * 6 - 3, x + len, y + rnd() * 4 - 2); g.stroke();
      }
      g.fillStyle = 'rgba(55,30,12,.55)'; g.fillRect(x, r * ph, 1.5, ph);
      x += len;
    }
    g.fillStyle = 'rgba(55,30,12,.45)'; g.fillRect(0, r * ph, w, 1.5);
  }
});
const marbleTex = ctex(512, 512, (g, w, h) => {
  g.fillStyle = '#efe9de'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * 0.08})`; g.fillRect((i % 2) * w / 2, Math.floor(i / 2) * h / 2, w / 2, h / 2); }
  for (let i = 0; i < 22; i++) {
    g.strokeStyle = `rgba(150,138,120,${0.08 + rnd() * 0.16})`; g.lineWidth = 0.8 + rnd() * 2.2;
    g.beginPath(); const y = rnd() * h; g.moveTo(-10, y);
    g.bezierCurveTo(w * .3, y + rnd() * 160 - 80, w * .6, y + rnd() * 160 - 80, w + 10, y + rnd() * 120 - 60); g.stroke();
  }
  g.fillStyle = 'rgba(175,160,140,.55)'; g.fillRect(0, 0, w, 2); g.fillRect(0, h / 2, w, 2); g.fillRect(0, 0, 2, h); g.fillRect(w / 2, 0, 2, h);
});
function athTile(g, ox, oy, s, p) {
  g.save(); g.beginPath(); g.rect(ox, oy, s, s); g.clip();
  g.fillStyle = p.bg; g.fillRect(ox, oy, s, s);
  const C = [[ox, oy], [ox + s, oy], [ox, oy + s], [ox + s, oy + s]];
  g.fillStyle = p.c1; C.forEach(([x, y]) => { g.beginPath(); g.arc(x, y, s * .3, 0, 7); g.fill(); });
  g.fillStyle = p.bg; C.forEach(([x, y]) => { g.beginPath(); g.arc(x, y, s * .2, 0, 7); g.fill(); });
  g.fillStyle = p.c3; C.forEach(([x, y]) => { g.beginPath(); g.arc(x, y, s * .1, 0, 7); g.fill(); });
  const cx = ox + s / 2, cy = oy + s / 2;
  g.fillStyle = p.c2; g.beginPath(); g.arc(cx, cy, s * .27, 0, 7); g.fill();
  g.fillStyle = p.bg; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.ellipse(cx + Math.cos(a) * s * .15, cy + Math.sin(a) * s * .15, s * .075, s * .035, a, 0, 7); g.fill(); }
  g.fillStyle = p.c3; g.beginPath(); g.arc(cx, cy, s * .06, 0, 7); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 1.5; g.strokeRect(ox + .75, oy + .75, s - 1.5, s - 1.5);
  g.restore();
}
const athTex = ctex(256, 256, (g, w) => { const p = { bg: '#e9dcc0', c1: '#3f6b55', c2: '#9e3b26', c3: '#d39b2a' }; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) athTile(g, i * 128, j * 128, 128, p); });
const athKitchenTex = ctex(256, 256, (g) => { const p = { bg: '#f0e7d4', c1: '#2f6f6a', c2: '#c8892c', c3: '#8e3b26' }; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) athTile(g, i * 128, j * 128, 128, p); });
const ktileTex = ctex(512, 512, (g, w, h) => {
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const v = Math.round(rnd() * 10 - 5); g.fillStyle = `rgb(${212 + v},${201 + v},${182 + v})`; g.fillRect(i * w / 2, j * h / 2, w / 2, h / 2); }
  for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(120,100,80,${rnd() * .06})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
  g.fillStyle = '#b5a993'; g.fillRect(0, 0, w, 3); g.fillRect(0, h / 2, w, 3); g.fillRect(0, 0, 3, h); g.fillRect(w / 2, 0, 3, h);
});
const terrazzoTex = ctex(512, 512, (g, w, h) => {
  g.fillStyle = '#ddd7cb'; g.fillRect(0, 0, w, h);
  const cols = ['#a89f90', '#6f6a62', '#c9b9a0', '#8e5b45', '#fbfaf7', '#4f6b5c'];
  for (let i = 0; i < 1700; i++) { g.fillStyle = cols[Math.floor(rnd() * cols.length)]; const s = 1.5 + rnd() * 5; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, s, s * (.5 + rnd() * .5), rnd() * 3, 0, 7); g.fill(); }
});
const bathWallTex = ctex(512, 512, (g, w, h) => {
  const cw = w / 8, rh = h / 4;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const v = Math.round(rnd() * 12 - 6); g.fillStyle = `rgb(${181 + v},${196 + v},${176 + v})`; g.fillRect(i * cw, j * rh, cw, rh); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(i * cw + 3, j * rh + 3, cw * .4, rh - 6); }
  g.fillStyle = '#ecebe4'; for (let i = 0; i <= 8; i++) g.fillRect(i * cw - 1.5, 0, 3, h); for (let j = 0; j <= 4; j++) g.fillRect(0, j * rh - 1.5, w, 3);
});
const limeTex = ctex(256, 256, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const x = rnd() * w, y = rnd() * h, r = 20 + rnd() * 60; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(196,182,160,${.05 + rnd() * .06})`); gr.addColorStop(1, 'rgba(196,182,160,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
});
const teakTex = ctex(256, 256, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${rnd() < .5 ? '90,55,30' : '255,230,200'},${.08 + rnd() * .14})`; g.lineWidth = .5 + rnd() * 2; const x = rnd() * w; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + rnd() * 16 - 8, h * .33, x + rnd() * 16 - 8, h * .66, x + rnd() * 10 - 5, h); g.stroke(); }
});
const caneTex = ctex(128, 128, (g, w, h) => {
  g.fillStyle = '#d6b77d'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(120,85,40,.55)'; g.lineWidth = 2;
  for (let k = -h; k < w + h; k += 16) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + h, h); g.stroke(); g.beginPath(); g.moveTo(k, h); g.lineTo(k + h, 0); g.stroke(); }
  for (let k = 0; k <= w; k += 16) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, h); g.stroke(); }
  g.fillStyle = 'rgba(60,40,18,.75)'; for (let x = 8; x < w; x += 16) for (let y = 8; y < h; y += 16) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
}, [3, 3]);
function jaaliTexture(col) {
  return ctex(256, 256, (g, w, h) => {
    g.fillStyle = col; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'destination-out';
    const s = 64;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const cx = i * s + s / 2, cy = j * s + s / 2;
      [[11, 0], [-11, 0], [0, 11], [0, -11]].forEach(([dx, dy]) => { g.beginPath(); g.arc(cx + dx, cy + dy, 10, 0, 7); g.fill(); });
      g.beginPath(); g.moveTo(i * s, j * s - 7); g.lineTo(i * s + 7, j * s); g.lineTo(i * s, j * s + 7); g.lineTo(i * s - 7, j * s); g.closePath(); g.fill();
    }
    g.globalCompositeOperation = 'source-over';
  });
}
const jaaliTex = jaaliTexture('#8a5a2e');
const rugTex = ctex(512, 512, (g, w, h) => {
  g.fillStyle = '#2e4566'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#c9922f'; g.fillRect(28, 28, w - 56, h - 56);
  g.fillStyle = '#efe5d0'; g.fillRect(40, 40, w - 80, h - 80);
  g.strokeStyle = '#9c4a2f'; g.lineWidth = 3;
  for (let x = 40; x < w - 40; x += 48) for (let y = 40; y < h - 40; y += 48) { g.beginPath(); g.moveTo(x + 24, y + 6); g.lineTo(x + 42, y + 24); g.lineTo(x + 24, y + 42); g.lineTo(x + 6, y + 24); g.closePath(); g.stroke(); g.fillStyle = '#2e4566'; g.beginPath(); g.arc(x + 24, y + 24, 4, 0, 7); g.fill(); }
  g.fillStyle = '#efe5d0'; for (let x = 6; x < w; x += 22) { g.fillRect(x, 10, 10, 8); g.fillRect(x, h - 18, 10, 8); g.fillRect(10, x, 8, 10); g.fillRect(w - 18, x, 8, 10); }
});
const rug2Tex = ctex(256, 512, (g, w, h) => {
  g.fillStyle = '#7a3a26'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8d9bd'; g.fillRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#7a3a26'; for (let y = 30; y < h - 30; y += 36) { g.beginPath(); g.moveTo(w / 2, y); g.lineTo(w / 2 + 40, y + 18); g.lineTo(w / 2, y + 36); g.lineTo(w / 2 - 40, y + 18); g.closePath(); g.fill(); }
  g.fillStyle = '#c9922f'; for (let y = 30; y < h - 30; y += 36) { g.beginPath(); g.arc(w / 2, y + 18, 6, 0, 7); g.fill(); }
});
const rug3Tex = ctex(512, 512, (g, w, h) => {
  g.fillStyle = '#d9cbb2'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(110,90,60,${rnd() * .12})`; g.fillRect(rnd() * w, rnd() * h, 3, 1); }
  g.strokeStyle = '#8b6a43'; g.lineWidth = 6; g.strokeRect(22, 22, w - 44, h - 44); g.lineWidth = 2; g.strokeRect(36, 36, w - 72, h - 72);
});
const kolamTex = ctex(256, 256, (g, w, h) => {
  g.fillStyle = '#9b4a2e'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#f6efe2'; g.fillStyle = '#f6efe2'; g.lineWidth = 3;
  const n = 6, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = i * s + s / 2, y = j * s + s / 2; g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill(); if ((i + j) % 2 === 0) { g.beginPath(); g.arc(x, y, s * .42, 0, 7); g.stroke(); } }
  g.beginPath(); g.moveTo(w / 2, 8); g.lineTo(w - 8, h / 2); g.lineTo(w / 2, h - 8); g.lineTo(8, h / 2); g.closePath(); g.stroke();
});
function artTexture(bg, fg, acc) {
  return ctex(256, 320, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = fg; g.beginPath(); g.moveTo(w * .2, h * .92); g.lineTo(w * .2, h * .42); g.arc(w / 2, h * .42, w * .3, Math.PI, 0); g.lineTo(w * .8, h * .92); g.closePath(); g.fill();
    g.fillStyle = bg; g.beginPath(); g.moveTo(w * .3, h * .92); g.lineTo(w * .3, h * .46); g.arc(w / 2, h * .46, w * .2, Math.PI, 0); g.lineTo(w * .7, h * .92); g.closePath(); g.fill();
    g.fillStyle = acc; g.beginPath(); g.arc(w / 2, h * .55, w * .11, 0, 7); g.fill();
    g.strokeStyle = fg; g.lineWidth = 3; for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * .14, h * .55 - Math.sin(a) * w * .14); g.lineTo(w / 2 + Math.cos(a) * w * .19, h * .55 - Math.sin(a) * w * .19); g.stroke(); }
    g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
  });
}

/* ---------- materials ---------- */
const S = (color, roughness = .8, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const M = {
  wall: S(0xf2eadc, .95, 0, { map: limeTex }),
  duct: S(0xa29d97, .95),
  slab: S(0xc9c2b6, .95),
  teak: S(0xa06a3a, .55, 0, { map: teakTex }),
  teakDark: S(0x6e4626, .5, 0, { map: teakTex }),
  teakLight: S(0xc1915f, .6, 0, { map: teakTex }),
  brass: S(0xd4a851, .28, 1),
  brassDull: S(0xb38d45, .45, .85),
  groove: S(0x2a1d12, .9),
  ivory: S(0xece2cf, .9), linen: S(0xf7f3ea, .92),
  mustard: S(0xc9922f, .85), indigo: S(0x2e4566, .85), terracotta: S(0xb45a3c, .85),
  rust: S(0x9c4a2f, .85), blush: S(0xd6a597, .88), teal: S(0x2f6f6a, .85), olive: S(0x737d4c, .85), sand: S(0xd8c7a6, .9),
  cream: S(0xece4d4, .55), sageCab: S(0x8c9d84, .55),
  granite: S(0x1c1c1e, .22), marble: S(0xf3f0ea, .25), threshold: S(0xd8cfc0, .4),
  steel: S(0xc8cbcf, .3, .9), steelDark: S(0x6c7075, .35, .8), black: S(0x161616, .45), blackGlass: S(0x0c0c0e, .1, .3),
  screen: S(0x08090b, .15, .3), ceramic: S(0xfbfbf8, .12), white: S(0xf3f3f0, .5),
  glass: new THREE.MeshStandardMaterial({ color: 0xd2e8ec, transparent: true, opacity: .2, roughness: .05, depthWrite: false, side: THREE.DoubleSide }),
  mirror: S(0xcfd9de, .06, .55),
  leaf: S(0x4e7a3c, .8), leaf2: S(0x3a6230, .8), leaf3: S(0x6b8f45, .8),
  pot: S(0xa65a3a, .85), soil: S(0x3b2a1e, 1),
  ceiling: S(0xfbf8f2, 1, 0, { emissive: 0xf6efe4, emissiveIntensity: .62 }),
  shade: S(0xf5e8cc, .9, 0, { emissive: 0xffd9a0, emissiveIntensity: .45, side: THREE.DoubleSide }),
  bulb: new THREE.MeshBasicMaterial({ color: 0xfff1d0 }),
  flame: new THREE.MeshBasicMaterial({ color: 0xffb347 }),
  lightPanel: new THREE.MeshBasicMaterial({ color: 0xfff7e8 }),
  halo: S(0xffd27a, .4, .3, { emissive: 0xffb84d, emissiveIntensity: .55 }),
  cane: S(0xffffff, .8, 0, { map: caneTex }),
  jaali: S(0xffffff, .6, 0, { map: jaaliTex, alphaTest: .5, side: THREE.DoubleSide }),
  rug: S(0xffffff, .95, 0, { map: rugTex }), rug2: S(0xffffff, .95, 0, { map: rug2Tex }), rug3: S(0xffffff, .95, 0, { map: rug3Tex }),
  kolam: S(0xffffff, .9, 0, { map: kolamTex }),
  art1: S(0xffffff, .7, 0, { map: artTexture('#7d1f1a', '#d4a851', '#f2e3c2') }),
  art2: S(0xffffff, .7, 0, { map: artTexture('#1f3550', '#d4a851', '#c9512e') }),
  art3: S(0xffffff, .7, 0, { map: artTexture('#2f5b4f', '#e7d3a3', '#b8452c') }),
  marigold: S(0xf2a21c, .8), marigold2: S(0xd9541a, .8), coconut: S(0x6b4a2b, .9),
  water: S(0x3d7690, .1),
  fabricDark: S(0x3a3a40, .9),
  bathWall: S(0xffffff, .35, 0, { map: bathWallTex }),
  backsplash: S(0xffffff, .3, 0, { map: athKitchenTex }),
};
const floorMats = {
  wood: [S(0xffffff, .55, 0, { map: woodFloorTex }), 4],
  marble: [S(0xffffff, .25, 0, { map: marbleTex }), 4],
  ath: [S(0xffffff, .6, 0, { map: athTex }), 2],
  ktile: [S(0xffffff, .6, 0, { map: ktileTex }), 4],
  terrazzo: [S(0xffffff, .45, 0, { map: terrazzoTex }), 3],
};
const bookMats = [0x7d1f1a, 0x2e4566, 0xc9922f, 0x2f6f6a, 0xe8dcc4, 0x5a3d2b, 0x9c4a2f].map(c => S(c, .8));


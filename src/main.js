
/* ============================================================
   EXTRA BUILDERS (each builds into an item group; front = +z, back on the wall)
   ============================================================ */
M.brassOpen = new THREE.MeshStandardMaterial({ color: 0xd4a851, roughness: .3, metalness: 1, side: THREE.DoubleSide });
function rugB(g, w, d, mat) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); m.rotation.x = -Math.PI / 2; m.position.y = .02; m.receiveShadow = true; g.add(m); }
function artB(g, it) { box(it.w + .2, it.h + .2, .08, M.teakDark, 0, it.y - .1, .04, g); const p = new THREE.Mesh(new THREE.PlaneGeometry(it.w, it.h), M[it.c] || M.art1); p.position.set(0, it.y + it.h / 2, .085); g.add(p); markCut(g); }
function mirrorB(g, it) { box(it.w + .25, it.h + .25, .08, M.brassDull, 0, it.y - .12, .04, g); box(it.w, it.h, .03, M.mirror, 0, it.y, .09, g); markCut(g); }
function glassB(g, w, hh = 6.8) { box(w, hh, .04, M.glass, 0, .1, 0, g).castShadow = false; box(w, .06, .07, M.brass, 0, hh + .1, 0, g); markCut(g); }
function showerB(g) { cyl(.38, .38, .04, M.steel, 0, 6.85, 0, g, 24); box(.06, .06, .9, M.steel, 0, 6.9, -.45, g); markCut(g); }
function lightB(g, r = .35) { const m = cyl(r, r, .05, M.lightPanel, 0, H - .05, 0, g, 28); m.castShadow = false; m.receiveShadow = false; markCeil(g); }
function fanB(g) {
  cyl(.04, .04, 1.0, M.white, 0, H - 1, 0, g, 8); cyl(.38, .38, .32, M.brassDull, 0, H - 1.3, 0, g, 24);
  const bl = new THREE.Group(); bl.position.y = H - 1.18; bl.userData.fan = true; g.add(bl);
  for (let i = 0; i < 3; i++) { const p = new THREE.Group(); p.rotation.y = i * 2.094; bl.add(p); const b = box(2.0, .03, .42, M.teakLight, 1.3, 0, 0, p); b.rotation.x = .08; }
  g.traverse(o => { if (o.isMesh) o.castShadow = false; }); markCeil(g);
}
function pendantB(g, y = 6.9) {
  cyl(.015, .015, H - y - .6, M.black, 0, y + .6, 0, g, 6);
  cyl(.13, .5, .65, M.brassOpen, 0, y, 0, g, 24, true);
  sph(.12, M.bulb, 0, y + .1, 0, g, 10);
  g.traverse(o => { if (o.isMesh) o.castShadow = false; });
  const pl = new THREE.PointLight(0xffd29a, 2.2, 10, 2); pl.position.set(0, y - .3, 0); g.add(pl); markCeil(g);
}
function flowerPotB(g) { cyl(.28, .22, .45, M.terracotta, 0, 0, 0, g); for (let i = 0; i < 5; i++) sph(.12, i % 2 ? M.marigold : M.marigold2, Math.cos(i * 1.3) * .14, .55 + rnd() * .1, Math.sin(i * 1.3) * .14, g, 8); for (let i = 0; i < 4; i++) { const l = sph(.1, M.leaf, Math.cos(i * 1.6) * .2, .45, Math.sin(i * 1.6) * .2, g, 8); l.scale.set(1.6, .4, .8); } }
function microwaveB(g) { box(1.6, .9, 1.2, M.black, 0, 2.97, -.2, g); box(1.1, .6, .02, M.screen, -.15, 3.1, .41, g); }
function tilesB(g, it) { mk(worldUV(new THREE.BoxGeometry(it.w, it.h, .03), it.w, it.h, .03, 1), M.backsplash, g, 0, it.y + it.h / 2, .015); }
function barsB(g, w) { for (const z of [-.6, 0, .6]) { const m = cyl(.03, .03, w, M.steel, 0, 8.2, z, g, 6); m.rotation.z = Math.PI / 2; m.position.y = 8.2; } markCeil(g); }
function ovenTower(g, w = 2.25, hh = 9.5, d = 2) {
  const f = d / 2;
  box(w, .3, d - .2, M.groove, 0, 0, -.1, g); box(w, hh - .3, d, M.cream, 0, .3, 0, g);
  box(w - .2, 1.9, .05, M.blackGlass, 0, 2.2, f + .01, g); box(w - .5, .06, .08, M.steel, 0, 3.85, f + .05, g); box(w - .6, .9, .02, M.screen, 0, 2.5, f + .04, g);
  box(w - .2, 1.3, .05, M.blackGlass, 0, 4.35, f + .01, g); box(w * .55, .8, .02, M.screen, -.2, 4.6, f + .04, g); box(.25, .9, .02, M.steelDark, w / 2 - .3, 4.55, f + .04, g);
  for (const y of [2.1, 5.8, hh - 1.6]) box(w - .02, .03, .02, M.groove, 0, y, f + .005, g);
  box(.5, .05, .06, M.brass, 0, 1.85, f + .03, g); box(.05, .9, .06, M.brass, w / 2 - .2, 6.4, f + .03, g);
}
function fridge2(g, w = 2.95, d = 2.4, style) {
  const f = d / 2;
  box(w - .05, 5.9, d - .1, M.steel, 0, 0, -.05, g);
  if (style === 'single') { box(.06, 2.6, .1, M.steelDark, w / 2 - .2, 2.2, f - .02, g); }
  else if (style === 'top') { // Indian-style double door: freezer on top, fridge below
    box(w - .1, .03, .03, M.steelDark, 0, 4.1, f - .08, g);
    box(.06, 1.0, .1, M.steelDark, w / 2 - .2, 4.4, f - .02, g); box(.06, 2.0, .1, M.steelDark, w / 2 - .2, 1.7, f - .02, g);
  } else {
    box(.02, 5.6, .03, M.steelDark, 0, .2, f - .08, g);
    box(.06, 2.2, .1, M.steelDark, -.12, 2.4, f - .02, g); box(.06, 2.2, .1, M.steelDark, .12, 2.4, f - .02, g);
    box(.5, .7, .02, M.screen, -w / 4, 3.6, f - .09, g);
  }
  box(w + .1, 3.4, d, M.cream, 0, 6.1, 0, g); box(.03, 3.2, .02, M.groove, 0, 6.2, f + .005, g);           // cabinet above
  sph(.045, M.brass, -.2, 6.35, f + .03, g, 8); sph(.045, M.brass, .2, 6.35, f + .03, g, 8);
  box(.1, 9.5, d + .05, M.cream, -w / 2 - .1, 0, 0, g);                                                    // side panel facing the dining area
}
function bucketB(g) { cyl(.45, .38, 1.0, M.teal, 0, 0, 0, g, 16); }
function tapB(g) { box(.12, .12, .08, M.steel, 0, 2.6, 0, g); box(.05, .05, .25, M.steel, 0, 2.62, .15, g); cyl(.2, .2, .01, M.steelDark, -.4, .01, .6, g, 16); }

/* ============================================================
   ITEM TYPES
   ============================================================ */
const FAB = ['ivory', 'linen', 'sand', 'mustard', 'terracotta', 'rust', 'blush', 'teal', 'indigo', 'olive'];
const WARD = ['cream', 'teakLight', 'teak', 'sageCab', 'white'];
const RUGS = ['rug', 'rug2', 'rug3', 'kolam'];
const ARTS = ['art1', 'art2', 'art3'];
const CNAME = { ivory: 'Ivory', linen: 'Linen', sand: 'Sand', mustard: 'Mustard', terracotta: 'Terracotta', rust: 'Rust', blush: 'Blush', teal: 'Teal', indigo: 'Indigo', olive: 'Olive', cream: 'Cream', teakLight: 'Light teak', teak: 'Teak', sageCab: 'Sage', white: 'White', rug: 'Indigo border', rug2: 'Rust runner', rug3: 'Jute', kolam: 'Kolam', art1: 'Arch, red', art2: 'Arch, blue', art3: 'Arch, green' };
const TYPES = {
  pooja: { n: 'Pooja unit', col: 1, b: g => pooja(g) },
  sofa: { n: 'Sofa', col: 1, dims: { w: 7, d: 3.1 }, colors: { c: FAB }, b: (g, i) => sofa(g, i.w, i.d, M[i.c] || M.ivory) },
  coffee: { n: 'Coffee table', col: 1, b: g => coffeeTable(g) },
  pouffe: { n: 'Pouffe', colors: { c: FAB }, b: (g, i) => pouffe(g, M[i.c] || M.mustard) },
  armchair: { n: 'Armchair', col: 1, colors: { c: FAB, c2: FAB }, b: (g, i) => armchair(g, M[i.c] || M.ivory, M[i.c2] || M.teal) },
  floorlamp: { n: 'Floor lamp', b: g => floorLamp(g) },
  tv: { n: 'TV unit + slat wall', col: 1, dims: { w: 7 }, b: (g, i) => tvUnit(g, i.w) },
  jaali: { n: 'Jaali screen', col: 1, dims: { w: 4.2, h: 7.6 }, b: (g, i) => jaaliScreen(g, i.w, i.h) },
  dining: { n: 'Dining table', col: 1, dims: { w: 6, d: 3 }, b: (g, i) => diningTable(g, i.w, i.d) },
  chair: { n: 'Chair', col: 1, colors: { c: FAB }, b: (g, i) => chair(g, M[i.c] || M.indigo) },
  sideboard: { n: 'Sideboard / crockery unit', col: 1, dims: { w: 4.5, h: 2.8, d: 1.5 }, b: (g, i) => sideboard(g, i.w, i.h, i.d) },
  bed: { n: 'Bed', col: 1, dims: { w: 5, d: 6.5 }, colors: { c: FAB, c2: FAB }, b: (g, i) => bed(g, i.w, i.d, M[i.c] || M.teal, M[i.c2] || M.mustard, M[i.c3] || M.sand) },
  sidetable: { n: 'Bedside table', col: 1, b: g => sideTable(g) },
  wardrobe: { n: 'Wardrobe', col: 1, dims: { w: 6, h: 8, d: 1.8 }, colors: { c: WARD }, b: (g, i) => wardrobe(g, i.w, i.h, i.d, M[i.c] || M.cream) },
  desk: { n: 'Study desk', col: 1, dims: { w: 4, d: 2 }, b: (g, i) => desk(g, i.w, i.d) },
  shelves: { n: 'Wall shelves', dims: { w: 3 }, b: (g, i) => shelves(g, i.w) },
  dresser: { n: 'Dresser + mirror', col: 1, dims: { w: 3, d: 1.4 }, b: (g, i) => dresser(g, i.w, i.d) },
  roundtable: { n: 'Round table', col: 1, dims: { w: 1.1, h: 2 }, b: (g, i) => roundTable(g, i.w / 2, i.h) },
  swing: { n: 'Oonjal swing', col: 1, b: g => swing(g) },
  shoebench: { n: 'Shoe cabinet', col: 1, dims: { w: 3.5 }, b: (g, i) => shoeBench(g, i.w) },
  counter: { n: 'Kitchen counter', col: 1, dims: { w: 6 }, b: (g, i) => baseRun(g, i.w, i.o || {}) },
  upper: { n: 'Upper cabinet', dims: { w: 2, h: 2.4 }, b: (g, i) => upper(g, i.w, 1.1, i.h || 2.4) },
  chimney: { n: 'Chimney', b: g => chimney(g) },
  fridge: { n: 'Fridge', col: 1, b: g => fridge(g) },
  fridge2: { n: 'Double-door fridge + housing', col: 1, dims: { w: 2.95, d: 2.4 }, b: (g, i) => fridge2(g, i.w, i.d, i.style) },
  oventower: { n: 'Oven + microwave tower', col: 1, dims: { w: 2.25 }, b: (g, i) => ovenTower(g, i.w) },
  microwave: { n: 'Microwave', b: g => microwaveB(g) },
  tiles: { n: 'Tile panel', dims: { w: 3, h: 1.9, y: 2.97 }, b: (g, i) => tilesB(g, i) },
  washer: { n: 'Washing machine', col: 1, b: g => washer(g) },
  usink: { n: 'Utility sink', col: 1, b: g => utilitySink(g) },
  rack: { n: 'Storage rack', col: 1, dims: { w: 2.2, d: 1, h: 6 }, b: (g, i) => shelfRack(g, i.w, i.d, i.h) },
  bars: { n: 'Drying rods', dims: { w: 4 }, b: (g, i) => barsB(g, i.w) },
  bucket: { n: 'Bucket', b: g => bucketB(g) },
  tap: { n: 'Wall tap', b: g => tapB(g) },
  wc: { n: 'WC', col: 1, b: g => wc(g) },
  vanity: { n: 'Vanity + mirror', col: 1, dims: { w: 2.6 }, b: (g, i) => vanity(g, i.w) },
  glass: { n: 'Glass shower partition', col: 1, dims: { w: 3 }, b: (g, i) => glassB(g, i.w) },
  shower: { n: 'Shower head', b: g => showerB(g) },
  plant: { n: 'Plant, small', col: 1, dims: { s: 1 }, b: (g, i) => plantSmall(g, 0, 0, 0, i.s || 1) },
  plantbig: { n: 'Plant, tall', col: 1, dims: { h: 5.5 }, b: (g, i) => plantBig(g, i.h) },
  flowerpot: { n: 'Flower pot', b: g => flowerPotB(g) },
  urli: { n: 'Brass urli', dims: { s: .4, y: 2.97 }, b: (g, i) => urli(g, 0, i.y, 0, i.s) },
  rug: { n: 'Rug', dims: { w: 5, d: 7 }, colors: { c: RUGS }, b: (g, i) => rugB(g, i.w, i.d, M[i.c] || M.rug3) },
  art: { n: 'Wall art', dims: { w: 3, h: 2, y: 4.5 }, colors: { c: ARTS }, b: (g, i) => artB(g, i) },
  mirror: { n: 'Wall mirror', dims: { w: 2, h: 3, y: 3.5 }, b: (g, i) => mirrorB(g, i) },
  fan: { n: 'Ceiling fan', b: g => fanB(g) },
  light: { n: 'Ceiling light', dims: { s: .35 }, b: (g, i) => lightB(g, i.s) },
  pendant: { n: 'Pendant light', dims: { y: 6.9 }, b: (g, i) => pendantB(g, i.y) },
};
function dimLabel(t, k) {
  if (k === 'd' && t === 'bed') return 'Length';
  if (k === 's') return t === 'plant' ? 'Size (×)' : 'Radius';
  if (k === 'y') return t === 'pendant' ? 'Hangs down to' : 'Height off floor';
  return { w: 'Width', d: 'Depth', h: 'Height' }[k] || k;
}
function colorLabel(t, k) {
  if (t === 'bed') return k === 'c' ? 'Bedcover' : 'Throw';
  if (t === 'rug') return 'Pattern';
  if (t === 'art') return 'Artwork';
  if (t === 'wardrobe') return 'Finish';
  return k === 'c' ? 'Fabric' : 'Cushion';
}


/* ============================================================
   THEME: wall palettes, feature walls, floor schemes (standard Bangalore tile sizes)
   ============================================================ */
function grout(g, w, h, a = .55, col = '150,135,115') { g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h); }
const gvtIvoryTex = ctex(512, 1024, (g, w, h) => {
  g.fillStyle = '#ede7dc'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) { g.strokeStyle = `rgba(160,148,130,${.05 + rnd() * .12})`; g.lineWidth = .8 + rnd() * 2.5; g.beginPath(); const x = rnd() * w; g.moveTo(x, -10); g.bezierCurveTo(x + rnd() * 220 - 110, h * .33, x + rnd() * 220 - 110, h * .66, x + rnd() * 160 - 80, h + 10); g.stroke(); }
  grout(g, w, h);
});
const travTex = ctex(512, 1024, (g, w, h) => {
  g.fillStyle = '#d9c8ab'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) { g.fillStyle = `rgba(${rnd() < .5 ? '165,140,105' : '242,230,208'},${rnd() * .13})`; g.fillRect(0, y, w, 2 + rnd() * 4); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(120,95,65,${.1 + rnd() * .25})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 1 + rnd() * 5, .6 + rnd() * 1.5, 0, 0, 7); g.fill(); }
  grout(g, w, h, .5, '140,120,95');
});
const greigeTex = ctex(512, 512, (g, w, h) => {
  g.fillStyle = '#d2cbc1'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '120,112,102' : '245,240,232'},${rnd() * .18})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
  grout(g, w, h, .5, '140,132,122');
});
function plankTex(base) {
  return ctex(512, 1024, (g, w, h) => {
    const cols = 4, cw = w / cols;
    for (let c = 0; c < cols; c++) {
      let y = -rnd() * h * .6;
      while (y < h) {
        const len = h * (.45 + rnd() * .35), v = Math.round(rnd() * 24 - 12);
        g.fillStyle = `rgb(${base[0] + v},${base[1] + v},${base[2] + Math.round(v * .7)})`; g.fillRect(c * cw, y, cw, len);
        for (let i = 0; i < 10; i++) { g.strokeStyle = `rgba(60,35,15,${.05 + rnd() * .08})`; g.lineWidth = .6 + rnd() * 1.2; const x = c * cw + rnd() * cw; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + rnd() * 6 - 3, y + len * .3, x + rnd() * 6 - 3, y + len * .6, x + rnd() * 4 - 2, y + len); g.stroke(); }
        g.fillStyle = 'rgba(50,30,12,.5)'; g.fillRect(c * cw, y, cw, 1.5); y += len;
      }
      g.fillStyle = 'rgba(50,30,12,.45)'; g.fillRect(c * cw, 0, 1.5, h);
    }
  });
}
const oakTex = plankTex([186, 140, 92]), walnutTex = plankTex([122, 82, 52]);
const terraTex = ctex(256, 256, (g, w, h) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const v = Math.round(rnd() * 20 - 10); g.fillStyle = `rgb(${178 + v},${98 + v},${62 + v})`; g.fillRect(i * w / 2, j * h / 2, w / 2, h / 2); } g.fillStyle = '#e6d9c4'; g.fillRect(0, 0, w, 3); g.fillRect(0, h / 2, w, 3); g.fillRect(0, 0, 3, h); g.fillRect(w / 2, 0, 3, h); });
const bathFloorTex = ctex(512, 512, (g, w, h) => {
  g.fillStyle = '#d9d4ca'; g.fillRect(0, 0, w, h);
  const cols = ['#a89f90', '#6f6a62', '#c9b9a0', '#8e5b45', '#fbfaf7'];
  for (let i = 0; i < 1500; i++) { g.fillStyle = cols[Math.floor(rnd() * cols.length)]; const z = 1.5 + rnd() * 4; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, z, z * .6, rnd() * 3, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(150,145,138,.7)'; for (let k = 0; k < 3; k++) { g.fillRect(k * w / 3, 0, 2, h); g.fillRect(0, k * h / 3, w, 2); }
});
const kolamLineTex = ctex(512, 512, (g, w, h) => {
  g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,250,240,.85)'; g.fillStyle = 'rgba(255,250,240,.9)'; g.lineWidth = 3;
  const n = 6, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = i * s + s / 2, y = j * s + s / 2; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); if ((i + j) % 2 === 0) { g.beginPath(); g.arc(x, y, s * .45, 0, 7); g.stroke(); } else { g.beginPath(); g.moveTo(x - s * .5, y); g.quadraticCurveTo(x, y - s * .5, x + s * .5, y); g.quadraticCurveTo(x, y + s * .5, x - s * .5, y); g.stroke(); } }
});
const stoneTex = ctex(512, 512, (g, w, h) => {
  const rows = 4, rh = h / rows;
  for (let r = 0; r < rows; r++) { const off = r % 2 ? w / 4 : 0; for (let k = -1; k < 3; k++) { const v = Math.round(rnd() * 22 - 11); g.fillStyle = `rgb(${214 + v},${196 + v},${164 + v})`; g.fillRect(off + k * w / 2, r * rh, w / 2, rh); for (let q = 0; q < 120; q++) { g.fillStyle = `rgba(140,115,80,${rnd() * .12})`; g.fillRect(off + k * w / 2 + rnd() * w / 2, r * rh + rnd() * rh, 3, 1); } } }
  g.fillStyle = 'rgba(120,100,75,.55)'; for (let r = 0; r <= rows; r++) g.fillRect(0, r * rh - 2, w, 4);
  for (let r = 0; r < rows; r++) { const off = r % 2 ? w / 4 : 0; for (let k = 0; k < 3; k++) g.fillRect(off + k * w / 2 - 2, r * rh, 4, rh); }
});
M.accent = S(0xd8c4a0, .95, 0, { map: limeTex });
M.stone = S(0xffffff, .9, 0, { map: stoneTex });
M.kolamLines = new THREE.MeshStandardMaterial({ map: kolamLineTex, transparent: true, roughness: .9, depthWrite: false });
M.dado = S(0xffffff, .35, 0, { map: athTex });
const fmat = (t, r) => S(0xffffff, r, 0, { map: t });
const FM = { gvt: fmat(gvtIvoryTex, .3), trav: fmat(travTex, .5), greige: fmat(greigeTex, .45), oak: fmat(oakTex, .55), walnut: fmat(walnutTex, .5), kt: fmat(ktileTex, .6), bath: fmat(bathFloorTex, .5), ath: fmat(athTex, .6), terra: fmat(terraTex, .7) };
const SCHEMES = {
  F1: { name: 'Ivory marble-look', note: 'Living, dining, foyer: 800×1600 mm ivory marble-look vitrified tiles, matte. Bedrooms: 200×1200 mm oak wood-look vitrified planks. Kitchen: 600×600 mm matte anti-skid. Bathrooms: 300×300 mm anti-skid. Balcony: Athangudi.',
    main: [FM.gvt, 2.62, 5.25], wood: [FM.oak, 2.62, 3.94], ktile: [FM.kt, 4], terrazzo: [FM.bath, 3], ath: [FM.ath, 2] },
  F2: { name: 'Warm stone', note: 'Living, dining, foyer and kitchen: 600×1200 mm beige travertine-look matte tiles. Bedrooms: 200×1200 mm walnut wood-look planks. Bathrooms: 300×300 mm anti-skid. Balcony: 300×300 mm terracotta.',
    main: [FM.trav, 1.97, 3.94], wood: [FM.walnut, 2.62, 3.94], ktile: [FM.trav, 1.97, 3.94], terrazzo: [FM.bath, 3], ath: [FM.terra, 2] },
  F3: { name: 'One floor throughout', note: 'Every room except bathrooms: 800×800 mm light greige matte vitrified tile. One seamless floor, cheapest to lay and easiest to keep clean. Bathrooms: 300×300 mm anti-skid. Balcony: Athangudi.',
    main: [FM.greige, 2.62], wood: [FM.greige, 2.62], ktile: [FM.greige, 2.62], terrazzo: [FM.bath, 3], ath: [FM.ath, 2] },
};
const PALETTES = {
  A: { name: 'Ivory & sand', note: 'Soft ivory limewash everywhere, feature walls in warm sand. Calm and safe; colour comes from fabrics and art.', wall: 0xf2eadc, accent: 0xd6c09a },
  B: { name: 'Ivory & terracotta', note: 'Ivory limewash with terracotta feature walls, Chettinad style. Earthy and distinctly South Indian.', wall: 0xf3ebdf, accent: 0xb5643f },
  C: { name: 'Warm white & sage', note: 'Warm white walls with sage-green feature walls that tie in with the kitchen cabinets. Fresh and modern.', wall: 0xf5f1e8, accent: 0x8b9a7c },
};
const themeOf = () => ({ wall: 'A', floor: 'F1', ...(model.theme || {}) });
function floorFor(role) { const sch = SCHEMES[themeOf().floor] || SCHEMES.F1; const e = sch[role === 'marble' ? 'main' : role] || sch.main; return [e[0], e[1], e[2] || e[1]]; }
function applyTheme() { const p = PALETTES[themeOf().wall] || PALETTES.A; M.wall.color.setHex(p.wall); M.accent.color.setHex(p.accent); }
// one feature wall per room, same accent colour everywhere, a different treatment per room
const FEATURES = [
  { room: 'living', side: 'z0', a0: 0, a1: 3.2, kind: 'stone' },              // pooja corner backdrop — NE corner, top (balcony-end) wall
];
function buildFeatures() {
  for (const f of FEATURES) {
    const r = model.rooms.find(q => q.id === f.room); if (!r) continue;
    const alongX = f.side[0] === 'z', lo = alongX ? r.x0 : r.z0, hi = alongX ? r.x1 : r.z1;
    const a0 = Math.max(lo, f.a0), a1 = Math.min(hi, f.a1); if (a1 - a0 < .3) continue;
    const pane = (off, th, y0, y1) => { const c = r[f.side], sgn = f.side.endsWith('0') ? 1 : -1, p0 = c + sgn * off, p1 = c + sgn * (off + th); const [q0, q1] = [Math.min(p0, p1), Math.max(p0, p1)]; return alongX ? { x0: a0, x1: a1, z0: q0, z1: q1, y0, y1 } : { x0: q0, x1: q1, z0: a0, z1: a1, y0, y1 }; };
    if (f.kind === 'accent') addWallPiece(pane(0, .02, 0, H), M.accent, 6);
    if (f.kind === 'stone') addWallPiece(pane(0, .04, 0, H), M.stone, 4);
    if (f.kind === 'kolam') { addWallPiece(pane(0, .02, 0, H), M.accent, 6); addWallPiece(pane(.02, .005, 3, 8.5), M.kolamLines, 3); }
    if (f.kind === 'dado') { addWallPiece(pane(0, .03, 0, f.h), M.dado, 1); addWallPiece(pane(0, .07, f.h, f.h + .1), M.teak, 6); }
    if (f.trim) addWallPiece(pane(0, .07, 7, 7.12), M.teak, 6);
  }
}


/* ---------- per-wall finishes: every wall face has a code (e.g. MB-2) and its own finish ---------- */
const ROOM_CODE = { living: 'LV', foyer: 'FY', kitchen: 'KT', utility: 'PL', ctoilet: 'CB', passage: 'PS', dress: 'DR', bed2: 'B2', master: 'MB', mtoilet: 'MT', guest: 'GB', gtoilet: 'GT' };
const SIDE_NAME = { z0: 'Top wall', x1: 'Right wall', z1: 'Bottom wall', x0: 'Left wall' };
const WALL_HINTS = { 'LV-6': 'Sofa wall', 'LV-3': 'TV wall', 'LV-4': 'Dining wall', 'LV-2': 'Balcony wall (right)', 'LV-1': 'Balcony wall (left)', 'FY-3': 'Entry wall', 'MB-1': 'Headboard wall', 'B2-2': 'Headboard wall', 'GB-4': 'Headboard wall', 'KT-2': 'Sink wall', 'KT-3': 'Hob wall', 'PL-1': 'Washer & oven wall' };
const FINISHES = [['base', 'House wall colour'], ['accent', 'Accent colour'], ['paint', 'Paint (any colour)'], ['limewash', 'Limewash (any colour)'], ['panel', 'Teak panelling + colour above'], ['slats', 'Teak slats'], ['stone', 'Sandstone cladding'], ['kolam', 'Kolam stencil'], ['dado', 'Athangudi tile band'], ['tile', 'Bathroom wall tiles']];
const SWATCHES = [['Ivory', '#f2eadc'], ['Warm white', '#f6f2ea'], ['Sand', '#d6c09a'], ['Beige', '#cbb59a'], ['Greige', '#b9b1a5'], ['Light grey', '#cfd0cd'], ['Sage', '#8b9a7c'], ['Olive', '#737d4c'], ['Teal', '#2f6f6a'], ['Powder blue', '#a9c1cf'], ['Indigo', '#2e4566'], ['Terracotta', '#b5643f'], ['Rust', '#9c4a2f'], ['Mustard', '#c9922f'], ['Blush', '#d6a597'], ['Charcoal', '#3a3a3a']];
let WALLS = [];
const sideLine = (r, side) => side === 'x0' ? r.x0 - T / 2 : side === 'x1' ? r.x1 + T / 2 : side === 'z0' ? r.z0 - T / 2 : r.z1 + T / 2;
function computeWalls() {
  const out = [];
  for (const r of model.rooms) {
    if (r.noWalls) continue;
    const code = ROOM_CODE[r.id] || r.id.slice(0, 2).toUpperCase(); let n = 0;
    for (const side of ['z0', 'x1', 'z1', 'x0']) {
      const alongX = side[0] === 'z', lo = alongX ? r.x0 : r.z0, hi = alongX ? r.x1 : r.z1, c = sideLine(r, side);
      const cuts = model.openings.filter(o => o.kind !== 'window' && (alongX ? !isThinX(o) && Math.abs((o.z0 + o.z1) / 2 - c) < .03 : isThinX(o) && Math.abs((o.x0 + o.x1) / 2 - c) < .03))
        .map(o => alongX ? [o.x0, o.x1] : [o.z0, o.z1]).filter(([a, b]) => b > lo && a < hi).sort((p, q) => p[0] - q[0]);
      let segs = [], cur = lo;
      for (const [a, b] of cuts) { if (a > cur) segs.push([cur, a]); cur = Math.max(cur, b); }
      if (cur < hi) segs.push([cur, hi]);
      segs = segs.filter(([a, b]) => b - a >= 1.2);
      if (side === 'z1' || side === 'x0') segs.reverse(); // numbered clockwise
      segs.forEach(([a0, a1], k) => { n++; const id = `${code}-${n}`; out.push({ id, room: r, side, a0, a1, name: WALL_HINTS[id] || SIDE_NAME[side] + (segs.length > 1 ? `, part ${k + 1}` : '') }); });
    }
  }
  return out;
}
const finishOf = w => (model.walls || {})[w.id] || (w.room.clad ? { f: 'tile' } : { f: 'base' });
const matCache = {};
const paintMat = (hex, lime) => { const k = hex + (lime ? 'L' : 'P'); return matCache[k] || (matCache[k] = lime ? S(hex, .95, 0, { map: limeTex }) : S(hex, .85)); };
function buildFinishes() {
  WALLS = computeWalls();
  for (const w of WALLS) {
    const f = finishOf(w); if (f.f === 'base' && !f.trim) continue;
    const r = w.room, alongX = w.side[0] === 'z', c = r[w.side], sgn = w.side.endsWith('0') ? 1 : -1;
    const pane = (off, th, y0, y1, a0 = w.a0, a1 = w.a1) => { const p0 = c + sgn * off, p1 = c + sgn * (off + th), q0 = Math.min(p0, p1), q1 = Math.max(p0, p1); return alongX ? { x0: a0, x1: a1, z0: q0, z1: q1, y0, y1 } : { x0: q0, x1: q1, z0: a0, z1: a1, y0, y1 }; };
    const put = (p, mat, uv) => { let ps = [{ ...p, mat: 'wall' }]; for (const o of model.openings) ps = cut(ps, o, .15); ps.forEach(q => addWallPiece(q, mat, uv)); };
    const col = f.c || '#d6c09a';
    switch (f.f) {
      case 'accent': put(pane(.01, .012, 0, H), M.accent, 6); break;
      case 'paint': put(pane(.01, .012, 0, H), paintMat(col, false), 6); break;
      case 'limewash': put(pane(.01, .012, 0, H), paintMat(col, true), 6); break;
      case 'stone': put(pane(.01, .04, 0, H), M.stone, 4); break;
      case 'kolam': put(pane(.01, .012, 0, H), f.c ? paintMat(col, true) : M.accent, 6); put(pane(.025, .004, 3, 8.5), M.kolamLines, 3); break;
      case 'tile': put(pane(.01, .03, 0, 7.5), M.bathWall, 4); break;
      case 'dado': put(pane(.01, .03, 0, 3.2), M.dado, 1); put(pane(.01, .07, 3.2, 3.3), M.teak, 6); break;
      case 'panel': put(pane(.01, .06, 0, 3.6), M.teakLight, 6); for (let a = w.a0 + 1; a < w.a1 - .5; a += 1) put(pane(.07, .01, .2, 3.4, a - .015, a + .015), M.groove, 6); put(pane(.01, .07, 3.6, 3.72), M.teak, 6); if (f.c) put(pane(.01, .012, 3.72, H), paintMat(col, true), 6); break;
      case 'slats': put(pane(.01, .03, 0, H), M.teakDark, 6); for (let a = w.a0 + .17; a < w.a1 - .1; a += .33) put(pane(.04, .08, 0, H, a - .07, a + .07), M.teak, 6); break;
    }
    if (f.trim) put(pane(.01, .07, 7, 7.12), M.teak, 6);
  }
}

/* ============================================================
   DEFAULT LAYOUT (Claude's version). Units: feet. x = right on the plan, z = down.
   ============================================================ */
const ITEMS = [
  // Living & dining
  { t: 'pooja', x: 1.7, z: 1.0, r: 0 }, { t: 'rug', x: 1.7, z: 3.4, w: 2.6, d: 2, c: 'kolam' },
  { t: 'sofa', x: 1.6, z: 8, r: 90, w: 7, d: 3.1, c: 'ivory' }, { t: 'coffee', x: 5.7, z: 8, r: 90 },
  { t: 'rug', x: 7, z: 8, w: 7, d: 7.4, c: 'rug' }, { t: 'pouffe', x: 8.7, z: 6, c: 'mustard' }, { t: 'pouffe', x: 8.7, z: 10, c: 'teal' },
  { t: 'armchair', x: 9.9, z: 3.3, r: -31.5, c: 'ivory', c2: 'teal' }, { t: 'tv', x: 13.3, z: 8, r: -90, w: 7 },
  { t: 'floorlamp', x: .8, z: 12.1 }, { t: 'plantbig', x: 12.9, z: 1.1, h: 5.6 },
  { t: 'dining', x: 7, z: 17.1, w: 6, d: 3 },
  { t: 'chair', x: 5, z: 15, c: 'indigo' }, { t: 'chair', x: 7, z: 15, c: 'indigo' }, { t: 'chair', x: 9, z: 15, c: 'indigo' },
  { t: 'chair', x: 5, z: 19.2, r: 180, c: 'indigo' }, { t: 'chair', x: 7, z: 19.2, r: 180, c: 'indigo' }, { t: 'chair', x: 9, z: 19.2, r: 180, c: 'indigo' },
  { t: 'sideboard', x: 13.25, z: 19.2, r: -90, w: 4.5, h: 2.8, d: 1.5 },
  { t: 'art', x: 13.98, z: 19.2, r: -90, w: 3.2, h: 2.4, y: 4, c: 'art1' }, { t: 'art', x: .02, z: 14.8, r: 90, w: 2.2, h: 2.8, y: 4.2, c: 'art2' },
  { t: 'pendant', x: 5.5, z: 17.1, y: 6.9 }, { t: 'pendant', x: 7, z: 17.1, y: 6.9 }, { t: 'pendant', x: 8.5, z: 17.1, y: 6.9 },
  { t: 'fan', x: 6.5, z: 8 },
  { t: 'light', x: 3, z: 3.5, s: .35 }, { t: 'light', x: 10.5, z: 3.5, s: .35 }, { t: 'light', x: 3.5, z: 11.5, s: .35 }, { t: 'light', x: 10.5, z: 11.5, s: .35 }, { t: 'light', x: 11.5, z: 20.8, s: .35 },
  // Balcony
  { t: 'swing', x: 5.4, z: -3.6 }, { t: 'rug', x: 5.4, z: -3.6, w: 5.6, d: 3, c: 'kolam' },
  { t: 'armchair', x: 9.8, z: -3.6, r: -70, c: 'ivory', c2: 'mustard' }, { t: 'roundtable', x: 11.3, z: -1.5, w: 1.1, h: 1.7 },
  { t: 'plantbig', x: 11.3, z: -5.5, h: 4.6 }, { t: 'plant', x: 2.1, z: -5.6, s: 1.1 }, { t: 'plant', x: 2, z: -1.3, s: 1 },
  { t: 'flowerpot', x: 3.2, z: -6.5, gy: 3.42 }, { t: 'flowerpot', x: 5, z: -6.5, gy: 3.42 }, { t: 'flowerpot', x: 6.8, z: -6.5, gy: 3.42 }, { t: 'flowerpot', x: 8.6, z: -6.5, gy: 3.42 },
  { t: 'light', x: 6.6, z: -3.4, s: .3 },
  // Foyer
  { t: 'shoebench', x: .65, z: 24.6, r: 90, w: 3.5 }, { t: 'mirror', x: .03, z: 24.6, r: 90, w: 2.2, h: 2.8, y: 4.3 },
  { t: 'rug', x: 3.1, z: 26.9, w: 3, d: 1.3, c: 'kolam' }, { t: 'plant', x: 4.4, z: 23, s: .9 }, { t: 'light', x: 2.5, z: 25, s: .35 },
  // Kitchen
  { t: 'counter', x: 6.5, z: 25.75, r: 90, w: 6.7, o: { hob: 0, jars: 2.2 } },
  { t: 'counter', x: 8.5, z: 23.4, w: 2 },
  { t: 'counter', x: 11, z: 30.25, r: 180, w: 11, o: { sink: -4.3, jars: 3, D: 2.3 } },
  { t: 'upper', x: 6.05, z: 23.5, r: 90, w: 1.8, h: 4.6 }, { t: 'upper', x: 6.05, z: 28.25, r: 90, w: 2.3, h: 4.6 },
  { t: 'upper', x: 11, z: 30.85, r: 180, w: 11, h: 4.6 },
  { t: 'chimney', x: 6.3, z: 25.75, r: 90 }, { t: 'fridge2', x: 15.3, z: 23.6, w: 2.3, d: 2.4, style: 'single' },
  { t: 'urli', x: 9, z: 30.4, r: 180, y: 2.97, s: .4 },
  { t: 'tiles', x: 5.5, z: 26.3, r: 90, w: 6.2, h: 1.93, y: 2.97 }, { t: 'tiles', x: 11, z: 31.4, r: 180, w: 11, h: 1.93, y: 2.97 },
  { t: 'tiles', x: 19.25, z: 31.1, r: 180, w: 4.5, h: 1.93, y: 2.97 },
  { t: 'light', x: 11, z: 26.6, s: .45 },
  // Utility
  { t: 'wardrobe', x: 18.125, z: 23.4, w: 2.25, h: 9.5, d: 2, c: 'cream' },      // washing machine behind the lower door
  { t: 'oventower', x: 20.375, z: 23.4, w: 2.25 },                                 // built-in oven + microwave
  { t: 'counter', x: 19, z: 30.1, r: 180, w: 5, o: { dw: -1.4 } },                 // dishwasher by the corner tap
  { t: 'upper', x: 19.25, z: 30.55, r: 180, w: 4.5, h: 4.6 },
  { t: 'light', x: 19.25, z: 26.5, s: .35 },
  // Passage + dress
  { t: 'rug', x: 16.5, z: 14.2, w: 3, d: 3.6, c: 'rug3' }, { t: 'rug', x: 22.2, z: 14.2, r: 90, w: 2.4, d: 5.6, c: 'rug2' },
  { t: 'mirror', x: 22.6, z: 12.02, w: 1.8, h: 5, y: .7 }, { t: 'light', x: 16.5, z: 14.2, s: .3 }, { t: 'light', x: 22.2, z: 14.2, s: .3 },
  // Common bathroom
  { t: 'vanity', x: 15.9, z: 21.05, r: 180, w: 2.6 }, { t: 'wc', x: 18.6, z: 20.87, r: 180 },
  { t: 'glass', x: 19.82, z: 20.4, r: 90, w: 3 }, { t: 'shower', x: 22, z: 20.4, r: -90 }, { t: 'light', x: 18.5, z: 19.4, s: .3 },
  // Bedroom 2
  { t: 'bed', x: 21.95, z: 4.8, r: -90, w: 5, d: 6.5, c: 'blush', c2: 'rust' },
  { t: 'sidetable', x: 24.85, z: 1.4, r: -90 }, { t: 'sidetable', x: 24.85, z: 8.2, r: -90 },
  { t: 'wardrobe', x: 15.4, z: 1.75, r: 90, w: 3.5, h: 8, d: 1.8, c: 'cream' }, { t: 'dresser', x: 15.2, z: 5.5, r: 90, w: 3.8, d: 1.4 },
  { t: 'wardrobe', x: 21.4, z: 10.6, r: 180, w: 7.8, h: 8, d: 1.8, c: 'cream' },
  { t: 'rug', x: 21, z: 4.8, w: 7, d: 5.6, c: 'rug3' }, { t: 'fan', x: 20.2, z: 5 },
  // Master bedroom
  { t: 'bed', x: 35.5, z: 8.05, w: 6, d: 6.7, c: 'indigo', c2: 'mustard', c3: 'ivory' },
  { t: 'sidetable', x: 31.55, z: 5.15 }, { t: 'sidetable', x: 39.45, z: 5.15 },
  { t: 'wardrobe', x: 26.9, z: 8.2, r: 90, w: 7.2, h: 8, d: 1.8, c: 'teakLight' }, { t: 'dresser', x: 33.4, z: 15.7, r: 180, w: 4, d: 1.4 },
  { t: 'armchair', x: 39.8, z: 11.7, r: -72.8, c: 'ivory', c2: 'rust' }, { t: 'armchair', x: 39.8, z: 15, r: -107.2, c: 'ivory', c2: 'teal' },
  { t: 'roundtable', x: 40.45, z: 13.3, w: .9, h: 1.9 }, { t: 'rug', x: 35.5, z: 10.2, w: 9, d: 5.5, c: 'rug3' },
  { t: 'art', x: 35.5, z: 4.42, w: 4.2, h: 1.9, y: 5.2, c: 'art2' }, { t: 'fan', x: 34.5, z: 12 },
  // Master bathroom
  { t: 'vanity', x: 40.15, z: 20.4, r: -90, w: 2.6 }, { t: 'wc', x: 36.7, z: 21.87, r: 180 },
  { t: 'glass', x: 34.82, z: 20.95, r: 90, w: 3.9 }, { t: 'shower', x: 32.5, z: 20.9, r: 90 }, { t: 'light', x: 37, z: 19.9, s: .3 },
  // Guest bedroom
  { t: 'bed', x: -8.5, z: 24.05, r: 180, w: 5, d: 6.5, c: 'teal', c2: 'mustard' },
  { t: 'sidetable', x: -11.95, z: 26.85, r: 180 }, { t: 'sidetable', x: -5.05, z: 26.85, r: 180 },
  { t: 'wardrobe', x: -1.4, z: 23.7, r: -90, w: 7.8, h: 8, d: 1.8, c: 'cream' },
  { t: 'desk', x: -8.85, z: 17.6, w: 4, d: 2 }, { t: 'chair', x: -8.85, z: 19.3, r: 180, c: 'mustard' },
  { t: 'shelves', x: -13.1, z: 19.6, r: 90, w: 2.8 }, { t: 'plant', x: -12.9, z: 17.3, s: .9 },
  { t: 'rug', x: -4.1, z: 23.8, w: 2.4, d: 5, c: 'rug2' }, { t: 'art', x: -8.5, z: 27.58, r: 180, w: 3, h: 1.8, y: 5, c: 'art3' }, { t: 'fan', x: -7.2, z: 22.5 },
  // Guest bathroom
  { t: 'glass', x: -4.25, z: 10.82, w: 2.5 }, { t: 'shower', x: -4.2, z: 8.6 }, { t: 'wc', x: -1.53, z: 12.5, r: -90 },
  { t: 'vanity', x: -1.35, z: 14.95, r: -90, w: 2.1 }, { t: 'light', x: -3, z: 12.6, s: .3 },
];
const DEFAULT = {
  rev: 27,
  theme: { wall: 'A', floor: 'F1' },
  walls: { 'LV-6': { f: 'accent' }, 'LV-4': { f: 'kolam' }, 'FY-3': { f: 'dado' }, 'MB-1': { f: 'accent', trim: true }, 'B2-2': { f: 'accent', trim: true }, 'GB-4': { f: 'accent', trim: true } },
  rooms: [
    { id: 'living', name: 'Living & Dining', x0: 0, x1: 14, z0: 0, z1: 21.9, floor: 'marble' },
    { id: 'balcony', name: 'Balcony', x0: 1.25, x1: 12, z0: -6.25, z1: -.5, floor: 'ath', noWalls: true },
    { id: 'foyer', name: 'Foyer', x0: 0, x1: 5, z0: 22.4, z1: 27.6, floor: 'marble' },
    { id: 'kitchen', name: 'Kitchen', x0: 5.5, x1: 16.5, z0: 22.4, z1: 31.4, floor: 'ktile' },
    { id: 'utility', name: 'Pantry & laundry', x0: 17, x1: 21.5, z0: 22.4, z1: 31.1, floor: 'ktile' },
    { id: 'ctoilet', name: 'Common Bathroom', x0: 14.5, x1: 22.5, z0: 16.9, z1: 21.9, floor: 'terrazzo', clad: true },
    { id: 'passage', name: 'Passage', x0: 14.5, x1: 18.5, z0: 12, z1: 16.4, floor: 'marble' },
    { id: 'dress', name: 'Dress area', x0: 19, x1: 25.5, z0: 12, z1: 16.4, floor: 'wood' },
    { id: 'bed2', name: 'Bedroom 2', x0: 14.5, x1: 25.5, z0: 0, z1: 11.5, floor: 'wood' },
    { id: 'master', name: 'Master Bedroom', x0: 26, x1: 41, z0: 4.4, z1: 16.4, floor: 'wood' },
    { id: 'mtoilet', name: 'Master Bathroom', x0: 32, x1: 41, z0: 16.9, z1: 22.9, floor: 'terrazzo', clad: true },
    { id: 'guest', name: 'Guest Bedroom', x0: -13.5, x1: -.5, z0: 16.6, z1: 27.6, floor: 'wood' },
    { id: 'gtoilet', name: 'Guest Bathroom', x0: -5.5, x1: -.5, z0: 8.1, z1: 16.1, floor: 'terrazzo', clad: true },
  ],
  openings: [
    { x0: 3, x1: 11, z0: -.5, z1: 0, b: 0, t: 8, kind: 'slider', curtain: 1, cl: 0 }, // one-way draw: stacks right only, clear of the pooja corner on the left
    { x0: 0, x1: 5, z0: 21.9, z1: 22.4, b: 0, t: 9, kind: 'open' },
    { x0: 6, x1: 9.5, z0: 21.9, z1: 22.4, b: 3.5, t: 8, kind: 'half', ledge: 1.25 }, // pass-through: 3'6" wall, ledge on the dining side, glass up to the beam
    { x0: 9.5, x1: 14, z0: 21.9, z1: 22.4, b: 0, t: 8, kind: 'open' },                     // kitchen entrance under the beam
    { x0: 14, x1: 14.5, z0: 12, z1: 16.4, b: 0, t: 8, kind: 'arch' },
    { x0: 25.5, x1: 26, z0: 12, z1: 16.4, b: 0, t: 9, kind: 'open' }, // dress->master: fully open (the dividing wall removed), dress flows straight into the master
    { x0: 1.4, x1: 4.9, z0: 27.6, z1: 28.1, b: 0, t: 7.5, kind: 'door', hinge: 'x1', into: -1, main: true },
    { x0: -.5, x1: 0, z0: 16.9, z1: 19.6, b: 0, t: 7, kind: 'door', hinge: 'z0', into: -1 },
    { x0: -5.3, x1: -2.8, z0: 16.1, z1: 16.6, b: 0, t: 7, kind: 'door', hinge: 'x0', into: -1 },
    { x0: 16.5, x1: 17, z0: 22.4, z1: 31.1, b: 0, t: 10, kind: 'open', floor: 'ktile' },        // kitchen + utility merged into one
    { x0: 14.6, x1: 17.4, z0: 11.5, z1: 12, b: 0, t: 7, kind: 'door', hinge: 'x0', into: -1 },
    { x0: 14.6, x1: 17.1, z0: 16.4, z1: 16.9, b: 0, t: 7, kind: 'door', hinge: 'x0', into: 1 },
    { x0: 18.5, x1: 19, z0: 12.25, z1: 15.25, b: 0, t: 7, kind: 'door', hinge: 'z0', into: 1 }, // dress entry (from passage): 350mm stub at the bottom (z15.25-16.4), thin jamb at top (z12-12.25), hinge z0 (opens to the top), swings into dress
    { x0: 36.5, x1: 38.9, z0: 16.4, z1: 16.9, b: 0, t: 7, kind: 'door', hinge: 'x1', into: 1 },
    { x0: 18, x1: 24, z0: -.5, z1: 0, b: 2.5, t: 7, kind: 'window', curtain: 1 },
    { x0: 27.7, x1: 32.6, z0: 3.9, z1: 4.4, b: 2.5, t: 7, kind: 'window', curtain: 1, cl: 0 },
    { x0: 41, x1: 41.5, z0: 13, z1: 15.9, b: 2.5, t: 7, kind: 'window', curtain: -1 },
    { x0: -11.4, x1: -6.3, z0: 16.1, z1: 16.6, b: 2.5, t: 7, kind: 'window', curtain: 1 },
    { x0: 21.5, x1: 22, z0: 25.8, z1: 28.8, b: 3.5, t: 7, kind: 'window' },
    { x0: -6, x1: -5.5, z0: 8.8, z1: 10.4, b: 6, t: 7.5, kind: 'window' },
    { x0: 41, x1: 41.5, z0: 21.9, z1: 22.7, b: 6, t: 7.5, kind: 'window' },
  ],
  solids: [{ x0: 23, x1: 31.5, z0: 16.9, z1: 23.4 }, { x0: -6, x1: -.5, z0: 5.1, z1: 7.6 }, { x0: 16.5, x1: 17, z0: 22.4, z1: 22.9, wall: true }],
  items: ITEMS.map((it, i) => ({ id: 'i' + (i + 1), r: 0, ...it })),
};
let model = JSON.parse(JSON.stringify(DEFAULT));

/* ============================================================
   STRUCTURE (walls, floors, ceilings, doors, windows) — rebuilt from model
   ============================================================ */
const struct = new THREE.Group(); scene.add(struct);
const itemsGroup = new THREE.Group(); scene.add(itemsGroup);
const itemObjs = new Map();
let wallPieces = [], structColliders = [], colliders = [], floors = [], fans = [];
const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), S(0x9fa58c, 1)); ground.rotation.x = -Math.PI / 2; ground.position.y = -38; scene.add(ground);

function cut(list, o, expand = 0) {
  let ox0 = o.x0, ox1 = o.x1, oz0 = o.z0, oz1 = o.z1;
  if (expand) { if (ox1 - ox0 < oz1 - oz0) { ox0 -= expand; ox1 += expand; } else { oz0 -= expand; oz1 += expand; } }
  const out = [];
  for (const p of list) {
    const ax0 = Math.max(p.x0, ox0), ax1 = Math.min(p.x1, ox1), az0 = Math.max(p.z0, oz0), az1 = Math.min(p.z1, oz1), ay0 = Math.max(p.y0, o.b), ay1 = Math.min(p.y1, o.t);
    if (ax1 - ax0 < 1e-3 || az1 - az0 < 1e-3 || ay1 - ay0 < 1e-3 || p.mat === 'duct' || p.mat === 'pier') { out.push(p); continue; }
    if (p.x1 - p.x0 >= p.z1 - p.z0) {
      if (ax0 > p.x0 + 1e-3) out.push({ ...p, x1: ax0 });
      if (ax1 < p.x1 - 1e-3) out.push({ ...p, x0: ax1 });
      if (ay0 > p.y0 + 1e-3) out.push({ ...p, x0: ax0, x1: ax1, y1: ay0 });
      if (ay1 < p.y1 - 1e-3) out.push({ ...p, x0: ax0, x1: ax1, y0: ay1 });
    } else {
      if (az0 > p.z0 + 1e-3) out.push({ ...p, z1: az0 });
      if (az1 < p.z1 - 1e-3) out.push({ ...p, z0: az1 });
      if (ay0 > p.y0 + 1e-3) out.push({ ...p, z0: az0, z1: az1, y1: ay0 });
      if (ay1 < p.y1 - 1e-3) out.push({ ...p, z0: az0, z1: az1, y0: ay1 });
    }
  }
  return out;
}
function addWallPiece(p, mat, uvScale = 6) {
  const w = p.x1 - p.x0, hh = p.y1 - p.y0, d = p.z1 - p.z0;
  const m = mk(worldUV(new THREE.BoxGeometry(w, hh, d), w, hh, d, uvScale), mat, null, (p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2, (p.z0 + p.z1) / 2);
  m.userData.wall = true; m.userData.y0 = p.y0; m.userData.y1 = p.y1;
  return m;
}
function floorPlane(x0, x1, z0, z1, mat, s, y = 0, s2) {
  const w = x1 - x0, d = z1 - z0, geo = new THREE.PlaneGeometry(w, d);
  const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / s, uv.getY(i) * d / (s2 || s));
  const m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; m.userData.floor = true; CUR.add(m); return m;
}
function glassPanelLocal(g, x0, x1, z, hh) {
  const w = x1 - x0, cx = (x0 + x1) / 2, f = .14;
  box(w, hh, .04, M.glass, cx, 0, z, g).castShadow = false;
  box(w, f, .12, M.teakDark, cx, 0, z, g); box(w, f, .12, M.teakDark, cx, hh - f, z, g);
  box(f, hh, .12, M.teakDark, x0 + f / 2, 0, z, g); box(f, hh, .12, M.teakDark, x1 - f / 2, 0, z, g);
}
const isThinX = o => (o.x1 - o.x0) < (o.z1 - o.z0);

function buildStructure() {
  clearGroup(struct); CUR = struct; applyTheme();
  const rooms = model.rooms;
  let pieces = [];
  for (const r of rooms) {
    if (r.noWalls) continue;
    pieces.push({ x0: r.x0 - T, x1: r.x1 + T, z0: r.z0 - T, z1: r.z0 }, { x0: r.x0 - T, x1: r.x1 + T, z0: r.z1, z1: r.z1 + T },
      { x0: r.x0 - T, x1: r.x0, z0: r.z0, z1: r.z1 }, { x0: r.x1, x1: r.x1 + T, z0: r.z0, z1: r.z1 });
  }
  const bal = rooms.find(r => r.noWalls);
  if (bal) pieces.push({ x0: bal.x0 - T, x1: bal.x0, z0: bal.z0 - T, z1: bal.z1 }, { x0: bal.x1, x1: bal.x1 + T, z0: bal.z0 - T, z1: bal.z1 });
  pieces = pieces.map(p => ({ ...p, y0: 0, y1: H, mat: 'wall' }));
  model.solids.forEach((s, i) => pieces.push({ x0: s.x0, x1: s.x1, z0: s.z0, z1: s.z1, y0: 0, y1: H, mat: s.wall ? 'pier' : 'duct', si: i }));
  for (const o of model.openings) pieces = cut(pieces, o);
  const seen = new Set();
  pieces = pieces.filter(p => { if (p.x1 - p.x0 < .01 || p.z1 - p.z0 < .01 || p.y1 - p.y0 < .01) return false; const k = [p.x0, p.x1, p.z0, p.z1, p.y0, p.y1].map(v => v.toFixed(2)).join(','); if (seen.has(k)) return false; seen.add(k); return true; });
  wallPieces = pieces; structColliders = [];
  for (const p of pieces) {
    const m = addWallPiece(p, p.mat === 'duct' ? M.duct : M.wall);
    m.userData.sel = p.mat === 'duct' || p.mat === 'pier' ? { k: 'solid', i: p.si } : { k: 'wall', p };
    if (p.y0 < 5 && p.y1 > .5) structColliders.push({ x0: p.x0, x1: p.x1, z0: p.z0, z1: p.z1 });
  }
  if (bal) {
    const p = { x0: bal.x0 - T, x1: bal.x1 + T, z0: bal.z0 - T, z1: bal.z0, y0: 0, y1: 3.3 };
    addWallPiece(p, M.wall).userData.sel = { k: 'wall', p }; structColliders.push(p);
    box(p.x1 - p.x0 - .4, .12, .62, M.teakDark, (p.x0 + p.x1) / 2, 3.3, (p.z0 + p.z1) / 2);
  }
  for (const r of rooms) {
    const [mat, s, s2] = floorFor(r.floor);
    floorPlane(r.x0, r.x1, r.z0, r.z1, mat, s, 0, s2).userData.sel = { k: 'room', id: r.id };
    box(r.x1 - r.x0 + 2 * T, .98, r.z1 - r.z0 + 2 * T, M.slab, (r.x0 + r.x1) / 2, -1, (r.z0 + r.z1) / 2).receiveShadow = false;
    const c = new THREE.Mesh(new THREE.PlaneGeometry(r.x1 - r.x0, r.z1 - r.z0), M.ceiling);
    c.rotation.x = Math.PI / 2; c.position.set((r.x0 + r.x1) / 2, H, (r.z0 + r.z1) / 2); c.castShadow = true; struct.add(c); markCeil(c);
  }
  buildFeatures(); buildFinishes();
  model.openings.forEach((o, i) => buildOpening(o, i));
  CUR = scene;
}

function buildOpening(o, i) {
  const og = new THREE.Group(); og.userData.sel = { k: 'open', i }; og.userData.open = true; struct.add(og); CUR = og;
  const thinX = isThinX(o), len = thinX ? o.z1 - o.z0 : o.x1 - o.x0, cx = (o.x0 + o.x1) / 2, cz = (o.z0 + o.z1) / 2;
  const g = G(cx, cz, thinX ? Math.PI / 2 : 0); // local x along the opening, local z through the wall
  if (o.t >= H - .05) { const c = new THREE.Mesh(new THREE.PlaneGeometry(o.x1 - o.x0, o.z1 - o.z0), M.ceiling); c.rotation.x = Math.PI / 2; c.position.set(cx, H, cz); c.castShadow = true; og.add(c); markCeil(c); }
  if (o.kind === 'window') {
    const hh = o.t - o.b;
    box(len, hh, .03, M.glass, 0, o.b, 0, g).castShadow = false;
    box(len, .14, .32, M.teakDark, 0, o.b, 0, g); box(len, .14, .32, M.teakDark, 0, o.t - .14, 0, g);
    box(.14, hh, .32, M.teakDark, -len / 2 + .07, o.b, 0, g); box(.14, hh, .32, M.teakDark, len / 2 - .07, o.b, 0, g);
    if (len > 3) box(.1, hh, .22, M.teakDark, 0, o.b, 0, g);
    if (hh > 2) box(len, .08, .22, M.teakDark, 0, o.b + hh * .72, 0, g);
    box(len + .3, .08, T + .3, M.marble, 0, o.b - .08, 0, g);
    markCut(g);
    if (o.curtain) curtains(o);
    CUR = struct; return og;
  }
  if (o.kind === 'half') {
    for (const p of wallPieces) if (Math.abs(p.y1 - o.b) < 1e-3 && p.x0 >= o.x0 - 1e-3 && p.x1 <= o.x1 + 1e-3 && p.z0 >= o.z0 - 1e-3 && p.z1 <= o.z1 + 1e-3) {
      if (o.ledge) { // ledge sticks out on the side away from the kitchen (−z for a horizontal wall, −x for a vertical one)
        const ex = o.ledge - (thinX ? p.x1 - p.x0 : p.z1 - p.z0);
        if (thinX) box(o.ledge, .14, p.z1 - p.z0 + .1, M.teak, (p.x0 - ex + p.x1) / 2, o.b, (p.z0 + p.z1) / 2);
        else box(p.x1 - p.x0 + .1, .14, o.ledge, M.teak, (p.x0 + p.x1) / 2, o.b, (p.z0 - ex + p.z1) / 2);
      } else box(p.x1 - p.x0 + .1, .08, p.z1 - p.z0, M.granite, (p.x0 + p.x1) / 2, o.b, (p.z0 + p.z1) / 2);
    }
    if (o.glass) { const gg = new THREE.Group(); g.add(gg); glassPanelLocal(gg, -len / 2, len / 2, 0, o.t - o.b - .14); gg.position.y = o.b + .14; markCut(gg); }
    CUR = struct; return og;
  }
  { const [fm, fs, fs2] = o.floor ? floorFor(o.floor) : [M.threshold, 4, 4]; floorPlane(o.x0, o.x1, o.z0, o.z1, fm, fs, o.floor ? 0 : .006, fs2); }
  if (o.kind !== 'open') {
    const fm = o.main ? M.teakDark : M.teak;
    for (const s of [-1, 1]) {
      const zf = s * (T / 2 + .04);
      box(.32, o.t, .08, fm, -len / 2 - .16, 0, zf, g); box(.32, o.t, .08, fm, len / 2 + .16, 0, zf, g); box(len + .64, .32, .08, fm, 0, o.t, zf, g);
    }
    markCut(g);
  }
  if (o.kind === 'door') {
    const L = len, hh = o.t - .06, th = .14, into = o.into || 1;
    let lx, lz, rot, free;
    if (thinX) { const xs = into > 0 ? o.x1 : o.x0; lx = xs + into * L / 2; lz = o.hinge === 'z1' ? o.z1 - .1 : o.z0 + .1; rot = 0; free = into; }
    else { const zs = into > 0 ? o.z1 : o.z0; lz = zs + into * L / 2; lx = o.hinge === 'x1' ? o.x1 - .1 : o.x0 + .1; rot = Math.PI / 2; free = -into; }
    const lg = G(lx, lz, rot);
    box(L, hh, th, o.main ? M.teakDark : M.teakLight, 0, .03, 0, lg);
    for (const s of [-1, 1]) {
      const zf = s * (th / 2 + .01);
      box(L - .7, hh * .38, .02, M.teak, 0, .5, zf, lg); box(L - .7, hh * .38, .02, M.teak, 0, hh * .52, zf, lg);
      cyl(.05, .05, .5, M.brass, free * (L / 2 - .3), 3.1, zf + s * .03, lg, 12);
      if (o.main) for (let a = 0; a < 4; a++) for (let b = 0; b < 6; b++) sph(.05, M.brass, -L / 2 + .55 + a * (L - 1.1) / 3, .9 + b * 1.05, zf + s * .02, lg, 8);
    }
    markCut(lg);
  }
  if (o.kind === 'slider') {
    const pg = new THREE.Group(); g.add(pg);
    glassPanelLocal(pg, -len / 2 + .05, .05, -.11, o.t - .1); glassPanelLocal(pg, -len / 2 + .35, .35, .07, o.t - .1);
    box(len, .1, .4, M.teakDark, 0, 0, 0, g); markCut(pg);
    if (o.curtain) curtains(o);
  }
  if (o.main) {
    const into = o.into || 1;
    const tg = G(thinX ? (into < 0 ? o.x0 - .02 : o.x1 + .02) : cx, thinX ? cz : (into < 0 ? o.z0 - .02 : o.z1 + .02), thinX ? Math.PI / 2 : 0);
    const n = Math.max(6, Math.round(len / .25));
    for (let k = 0; k < n; k++) { const x = -len / 2 + .15 + k * (len - .3) / (n - 1); const l = sph(.12, k % 2 ? M.leaf : M.leaf2, x, o.t - .35, 0, tg, 8); l.scale.set(.55, 1.9, .25); }
    for (let k = 0; k <= n; k++) sph(.07, k % 2 ? M.marigold : M.marigold2, -len / 2 + .05 + k * (len - .1) / n, o.t + .12, .02, tg, 8);
    markCut(tg);
    if (!thinX) {
      const zA = into < 0 ? o.z1 : o.z0 - 3.4;
      box(len + 3, .98, 3.4, M.slab, cx, -1, zA + 1.7); floorPlane(o.x0 - 1.5, o.x1 + 1.5, zA, zA + 3.4, M.threshold, 4, -.01);
      structColliders.push(into < 0 ? { x0: o.x0, x1: o.x1, z0: o.z1 - .15, z1: o.z1 } : { x0: o.x0, x1: o.x1, z0: o.z0, z1: o.z0 + .15 });
    } else {
      const xA = into < 0 ? o.x1 : o.x0 - 3.4;
      box(3.4, .98, len + 3, M.slab, xA + 1.7, -1, cz); floorPlane(xA, xA + 3.4, o.z0 - 1.5, o.z1 + 1.5, M.threshold, 4, -.01);
      structColliders.push(into < 0 ? { x0: o.x1 - .15, x1: o.x1, z0: o.z0, z1: o.z1 } : { x0: o.x0, x1: o.x0 + .15, z0: o.z0, z1: o.z1 });
    }
  }
  CUR = struct; return og;
}

/* ---------- items ---------- */
function disposeObj(o) { o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); }
function buildItem(it) {
  const old = itemObjs.get(it.id); if (old) { itemsGroup.remove(old); disposeObj(old); itemObjs.delete(it.id); }
  const def = TYPES[it.t]; if (!def) return;
  const g = new THREE.Group(); g.position.set(it.x, it.gy || 0, it.z); g.rotation.y = (it.r || 0) * D2R;
  const prev = CUR; CUR = g;
  try { def.b(g, it); } catch (e) { console.warn('Could not build', it, e); }
  CUR = prev;
  g.userData.sel = { k: 'item', id: it.id };
  itemsGroup.add(g); itemObjs.set(it.id, g);
}
function buildAllItems() { for (const g of itemObjs.values()) { itemsGroup.remove(g); disposeObj(g); } itemObjs.clear(); model.items.forEach(buildItem); }

const tmpBox = new THREE.Box3();
function rebuildColliders() {
  colliders = structColliders.slice();
  itemsGroup.updateMatrixWorld(true);
  for (const it of model.items) {
    const def = TYPES[it.t]; if (!def || !def.col) continue;
    const g = itemObjs.get(it.id); if (!g) continue;
    tmpBox.setFromObject(g); if (tmpBox.isEmpty()) continue;
    colliders.push({ x0: tmpBox.min.x + .05, x1: tmpBox.max.x - .05, z0: tmpBox.min.z + .05, z1: tmpBox.max.z - .05 });
  }
}
function refresh() {
  floors = []; fans = []; rebuildWallLabels(); updateWallHi();
  scene.traverse(o => { if (o.userData.floor) floors.push(o); if (o.userData.fan) fans.push(o); });
  rebuildColliders(); rebuildLabels(); applyVisibility(); updateSelHelper();
}
function rebuildAll() { buildStructure(); buildAllItems(); refresh(); }

/* ---------- visibility (walk / dollhouse / edit, cut walls) ---------- */
const cutBox = document.getElementById('cut'), cutWrap = document.getElementById('cutWrap');
const CUTH = 4.2;
let mode = 'walk';
function applyVisibility() {
  const doll = mode !== 'walk', cutOn = doll && cutBox.checked;
  scene.traverse(o => {
    const u = o.userData;
    if (u.wall) {
      if (cutOn && u.y0 >= CUTH) o.visible = false;
      else { o.visible = true; const top = cutOn ? Math.min(u.y1, CUTH) : u.y1; o.scale.y = (top - u.y0) / (u.y1 - u.y0); o.position.y = u.y0 + (top - u.y0) / 2; }
    }
    if (u.cut) o.visible = !cutOn;
    if (u.ceil) o.visible = !doll;
  });
  renderer.shadowMap.needsUpdate = true;
}

/* ---------- formatting & parsing lengths ---------- */
function fmt(ft) {
  const neg = ft < -1e-6; let inch = Math.round(Math.abs(ft) * 24) / 2;
  let f = Math.floor(inch / 12), i = inch - f * 12;
  return (neg ? '−' : '') + f + "'" + (i % 1 ? i.toFixed(1) : i.toFixed(0)) + '"';
}
function parseLen(str) {
  const s = String(str).trim().toLowerCase().replace(/[−–]/g, '-').replace(/,/g, '.').replace(/’|′/g, "'").replace(/”|″/g, '"');
  let m;
  if (!s) return null;
  if ((m = s.match(/^(-?[\d.]+)\s*cm$/))) return +m[1] / 30.48;
  if ((m = s.match(/^(-?[\d.]+)\s*mm$/))) return +m[1] / 304.8;
  if ((m = s.match(/^(-?[\d.]+)\s*m$/))) return +m[1] * 3.28084;
  if ((m = s.match(/^(-?[\d.]+)\s*(?:'|ft|feet)\s*(?:([\d.]+)\s*(?:"|in|inch|inches|'')?)?$/))) { const f = +m[1], i = m[2] ? +m[2] : 0; return f < 0 ? f - i / 12 : f + i / 12; }
  if ((m = s.match(/^(-?[\d.]+)\s*(?:"|in|inch|inches|'')$/))) return +m[1] / 12;
  if ((m = s.match(/^(-?\d+)\s*[- ]\s*([\d.]+)$/))) return +m[1] + (+m[1] < 0 ? -1 : 1) * +m[2] / 12;
  if (/^-?[\d.]+$/.test(s)) return +s;
  return null;
}
const r2 = v => Math.round(v * 24) / 24; // half-inch rounding

/* ============================================================
   WALK CONTROLS
   ============================================================ */
const player = { x: 2.7, z: 26.9, yaw: .05, pitch: -.05 };
const spawns = [
  { id: 'foyer', label: 'Entrance (foyer)', x: 2.7, z: 26.9, yaw: .05 },
  { id: 'living', label: 'Living room', x: 11.2, z: 13.2, yaw: .35 },
  { id: 'pooja', label: 'Pooja corner', x: 7.2, z: 2.5, yaw: Math.PI / 2 },
  { id: 'dining', label: 'Dining', x: 2.4, z: 20.6, yaw: -1.2 },
  { id: 'balcony', label: 'Balcony', x: 8.4, z: -1.4, yaw: .95 },
  { id: 'kitchen', label: 'Kitchen', x: 10.0, z: 25.6, yaw: Math.PI + .4 },
  { id: 'utility', label: 'Pantry & laundry', x: 18.2, z: 27.2, yaw: -1.9, pitch: -.15 },
  { id: 'passage', label: 'Passage', x: 15.4, z: 14.2, yaw: -Math.PI / 2 },
  { id: 'dress', label: 'Dress area', x: 20.2, z: 14.2, yaw: -Math.PI / 2 },
  { id: 'bed2', label: 'Bedroom 2', x: 16.8, z: 8.6, yaw: -.8 },
  { id: 'ctoilet', label: 'Common bathroom', x: 17.8, z: 18.6, yaw: -2.5 },
  { id: 'master', label: 'Master bedroom', x: 29.5, z: 13.6, yaw: -.85 },
  { id: 'mtoilet', label: 'Master bathroom', x: 37.6, z: 18.6, yaw: 1.75, pitch: -.1 },
  { id: 'guest', label: 'Guest bedroom', x: -3.2, z: 18.6, yaw: 2.36 },
  { id: 'gtoilet', label: 'Guest bathroom', x: -3.6, z: 14.8, yaw: 0 },
];
const jump = document.getElementById('jump');
spawns.forEach((s, i) => { const o = document.createElement('option'); o.value = i; o.textContent = s.label; jump.appendChild(o); });

function blocked(x, z, ignore) { for (const c of colliders) { if (ignore && ignore.has(c)) continue; if (x > c.x0 - PR && x < c.x1 + PR && z > c.z0 - PR && z < c.z1 + PR) return true; } return false; }
function overlapping(x, z) { const s = new Set(); for (const c of colliders) if (x > c.x0 - PR && x < c.x1 + PR && z > c.z0 - PR && z < c.z1 + PR) s.add(c); return s; }
function tryMove(dx, dz) {
  const ign = overlapping(player.x, player.z), ox = player.x, oz = player.z;
  if (!blocked(player.x + dx, player.z, ign)) player.x += dx;
  if (!blocked(player.x, player.z + dz, ign)) player.z += dz;
  return Math.hypot(player.x - ox, player.z - oz);
}
const inRoom = (x, z) => model.rooms.some(r => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1);
function freeSpot(x, z) {
  if (!blocked(x, z) && inRoom(x, z)) return [x, z];
  for (let rr = .5; rr < 6; rr += .5) for (let a = 0; a < 6.28; a += .35) { const nx = x + Math.cos(a) * rr, nz = z + Math.sin(a) * rr; if (!blocked(nx, nz) && inRoom(nx, nz)) return [nx, nz]; }
  return [x, z];
}

const keys = new Set();
let glide = null;
const marker = new THREE.Mesh(new THREE.RingGeometry(.35, .5, 32), new THREE.MeshBasicMaterial({ color: 0xd2a94f, transparent: true, opacity: .9, depthWrite: false }));
marker.rotation.x = -Math.PI / 2; marker.visible = false; scene.add(marker);
window.addEventListener('keydown', e => {
  if (mode !== 'walk' || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase(); if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault(); keys.add(k); glide = null;
});
window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
window.addEventListener('blur', () => keys.clear());

const joyEl = document.getElementById('joy');
let look = null, joy = null; const joyVec = { x: 0, y: 0 };
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function visibleChain(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }
function castAt(cx, cy) { ndc.set(cx / innerWidth * 2 - 1, -cy / innerHeight * 2 + 1); ray.setFromCamera(ndc, camera); }
function pickFloor(cx, cy) {
  castAt(cx, cy);
  const hits = ray.intersectObjects([struct, itemsGroup], true);
  for (const h of hits) { if (!visibleChain(h.object) || h.object.material === M.glass) continue; return h.object.userData.floor ? h.point : null; }
  return null;
}
canvas.addEventListener('pointerdown', e => {
  if (mode !== 'walk') return;
  canvas.setPointerCapture(e.pointerId);
  if (e.pointerType === 'touch' && e.clientX < innerWidth * .4 && !joy) { joy = { id: e.pointerId, x: e.clientX, y: e.clientY }; joyEl.style.display = 'block'; joyEl.style.left = e.clientX + 'px'; joyEl.style.top = e.clientY + 'px'; glide = null; return; }
  if (!look) { look = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() }; canvas.classList.add('dragging'); }
});
canvas.addEventListener('pointermove', e => {
  if (mode !== 'walk') return;
  if (joy && e.pointerId === joy.id) { let dx = e.clientX - joy.x, dy = e.clientY - joy.y; const l = Math.hypot(dx, dy), m = 50; if (l > m) { dx *= m / l; dy *= m / l; } joyVec.x = dx / m; joyVec.y = dy / m; joyEl.firstElementChild.style.transform = `translate(${dx}px,${dy}px)`; return; }
  if (look && e.pointerId === look.id) { const s = e.pointerType === 'touch' ? .006 : .0045; player.yaw -= (e.clientX - look.x) * s; player.pitch = Math.max(-1.35, Math.min(1.35, player.pitch - (e.clientY - look.y) * s)); look.x = e.clientX; look.y = e.clientY; }
});
function endPointer(e) {
  if (mode !== 'walk') return;
  if (joy && e.pointerId === joy.id) { joy = null; joyVec.x = joyVec.y = 0; joyEl.style.display = 'none'; joyEl.firstElementChild.style.transform = ''; }
  if (look && e.pointerId === look.id) {
    const moved = Math.hypot(e.clientX - look.sx, e.clientY - look.sy), dt = performance.now() - look.t;
    if (e.type === 'pointerup' && moved < 6 && dt < 400) { const p = pickFloor(e.clientX, e.clientY); if (p) { glide = { x: p.x, z: p.z }; marker.position.set(p.x, .04, p.z); marker.visible = true; } }
    look = null; canvas.classList.remove('dragging');
  }
}
canvas.addEventListener('pointerup', endPointer); canvas.addEventListener('pointercancel', endPointer);

/* ============================================================
   EDIT MODE
   ============================================================ */
function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
  }
  kids.flat().forEach(c => { if (c !== null && c !== undefined && c !== false) e.append(c); });
  return e;
}
const btn = (label, fn, o = {}) => h('button', { class: 'btn ' + (o.class || ''), type: 'button', onclick: fn, disabled: !!o.disabled, title: o.title });
function mkBtn(label, fn, o) { const b = btn(label, fn, o); b.textContent = label; return b; }
let fieldSeq = 0;
function lenField(label, val, onSet) {
  const id = 'f' + (++fieldSeq);
  const inp = h('input', { type: 'text', id, value: fmt(val), inputmode: 'decimal', autocomplete: 'off', spellcheck: 'false' });
  inp.addEventListener('change', () => { const raw = inp.value, v = parseLen(raw); if (v === null || !isFinite(v)) { inp.value = fmt(val); toast(`Couldn't read "${raw}". Try 5'8", 5 8, 170cm or 5.5.`); return; } if (Math.abs(r2(v) - val) > 1e-4) onSet(r2(v)); else inp.value = fmt(val); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') inp.blur(); if (e.key === 'Escape') { inp.value = fmt(val); inp.blur(); } });
  return h('div', { class: 'fld' }, h('label', { for: id, text: label }), inp);
}
function numField(label, val, onSet, suffix = '') {
  const id = 'f' + (++fieldSeq);
  const inp = h('input', { type: 'text', id, value: (+val.toFixed(2)) + suffix, inputmode: 'decimal', autocomplete: 'off' });
  inp.addEventListener('change', () => { const v = parseFloat(inp.value); if (!isFinite(v)) { inp.value = (+val.toFixed(2)) + suffix; return; } onSet(v); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') inp.blur(); });
  return h('div', { class: 'fld' }, h('label', { for: id, text: label }), inp);
}
function selField(label, val, opts, onSet) {
  const id = 'f' + (++fieldSeq);
  const s = h('select', { id }, opts.map(([v, t]) => { const o = h('option', { value: v, text: t }); if (v === val) o.selected = true; return o; }));
  s.addEventListener('change', () => onSet(s.value));
  return h('div', { class: 'fld' }, h('label', { for: id, text: label }), s);
}
function textField(label, val, onSet) {
  const id = 'f' + (++fieldSeq);
  const inp = h('input', { type: 'text', id, value: val, autocomplete: 'off' });
  inp.addEventListener('change', () => { const v = inp.value.trim(); if (v && v !== val) onSet(v.slice(0, 40)); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') inp.blur(); });
  return h('div', { class: 'fld' }, h('label', { for: id, text: label }), inp);
}
const roField = (label, text) => h('div', { class: 'fld' }, h('span', { text: label }), h('span', { class: 'ro', text }));

const editPanel = document.getElementById('editPanel'), tipEl = document.getElementById('tip'), toastEl = document.getElementById('toast'), banner = document.getElementById('banner');
const saveStateEl = h('span', { id: 'saveState', 'data-s': 'pending', text: 'Connecting…' });
function toast(msg) { toastEl.textContent = msg; toastEl.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.style.display = 'none', 3200); }
function showTip(e, text) { tipEl.textContent = text; tipEl.style.display = 'block'; tipEl.style.left = (e.clientX + 16) + 'px'; tipEl.style.top = (e.clientY + 16) + 'px'; }
const hideTip = () => { tipEl.style.display = 'none'; };

let sel = null, drag = null, pend = null, resetArmed = false;
const undoStack = [], redoStack = [];
const itemById = id => model.items.find(i => i.id === id);
const roomById = id => model.rooms.find(r => r.id === id);
function pushUndo(snap) { undoStack.push(snap); if (undoStack.length > 100) undoStack.shift(); redoStack.length = 0; }
function change(fn, scope) {
  const snap = JSON.stringify(model);
  let ok;
  try { ok = fn(); } catch (e) { console.warn(e); ok = false; }
  if (ok === false) { model = JSON.parse(snap); if (!change.quiet) toast("That change would make a room too small, so I didn't apply it."); rebuildAll(); renderPanel(); return false; }
  pushUndo(snap); afterChange(scope); return true;
}
function afterChange(scope) {
  if (scope && scope.item) { buildItem(scope.item); rebuildColliders(); applyVisibility(); }
  else rebuildAll();
  validateSel(); scheduleSave(); renderPanel(); updateSelHelper();
}
function validateSel() {
  if (!sel) return;
  if (sel.k === 'item' && !itemById(sel.id)) sel = null;
  else if (sel.k === 'open' && !model.openings[sel.i]) sel = null;
  else if (sel.k === 'room' && !roomById(sel.id)) sel = null;
}
function undo() { if (!undoStack.length) return; redoStack.push(JSON.stringify(model)); model = JSON.parse(undoStack.pop()); if (sel && sel.k !== 'item' && sel.k !== 'room') sel = null; rebuildAll(); validateSel(); scheduleSave(); renderPanel(); updateSelHelper(); }
function redo() { if (!redoStack.length) return; undoStack.push(JSON.stringify(model)); model = JSON.parse(redoStack.pop()); if (sel && sel.k !== 'item' && sel.k !== 'room') sel = null; rebuildAll(); validateSel(); scheduleSave(); renderPanel(); updateSelHelper(); }
function select(s) { sel = s; resetArmed = false; renderPanel(); updateSelHelper(); }

/* --- walls as lines shared by several rooms --- */
function lineEdges(axis, c, a0, a1) {
  const tol = .03, cands = [];
  for (const r of model.rooms) {
    if (axis === 'x') {
      if (Math.abs(r.x1 + T / 2 - c) < tol) cands.push({ o: r, key: 'x1', s0: r.z0 - T, s1: r.z1 + T, room: true });
      if (Math.abs(r.x0 - T / 2 - c) < tol) cands.push({ o: r, key: 'x0', s0: r.z0 - T, s1: r.z1 + T, room: true });
    } else {
      if (Math.abs(r.z1 + T / 2 - c) < tol) cands.push({ o: r, key: 'z1', s0: r.x0 - T, s1: r.x1 + T, room: true });
      if (Math.abs(r.z0 - T / 2 - c) < tol) cands.push({ o: r, key: 'z0', s0: r.x0 - T, s1: r.x1 + T, room: true });
    }
  }
  for (const s of model.solids) {
    if (axis === 'x') { if (Math.abs(s.x0 - (c + T / 2)) < tol) cands.push({ o: s, key: 'x0', s0: s.z0, s1: s.z1 }); if (Math.abs(s.x1 - (c - T / 2)) < tol) cands.push({ o: s, key: 'x1', s0: s.z0, s1: s.z1 }); }
    else { if (Math.abs(s.z0 - (c + T / 2)) < tol) cands.push({ o: s, key: 'z0', s0: s.x0, s1: s.x1 }); if (Math.abs(s.z1 - (c - T / 2)) < tol) cands.push({ o: s, key: 'z1', s0: s.x0, s1: s.x1 }); }
  }
  let u0 = a0, u1 = a1, changed = true; const used = new Set();
  while (changed) { changed = false; for (const cd of cands) { if (used.has(cd)) continue; if (cd.s1 >= u0 - tol && cd.s0 <= u1 + tol) { used.add(cd); u0 = Math.min(u0, cd.s0); u1 = Math.max(u1, cd.s1); changed = true; } } }
  const ops = [];
  model.openings.forEach((o, i) => {
    const tx = isThinX(o);
    if (axis === 'x' && tx && Math.abs((o.x0 + o.x1) / 2 - c) < tol && o.z1 >= u0 && o.z0 <= u1) ops.push(i);
    if (axis === 'z' && !tx && Math.abs((o.z0 + o.z1) / 2 - c) < tol && o.x1 >= u0 && o.x0 <= u1) ops.push(i);
  });
  return { edges: [...used], ops, span: [u0, u1] };
}
function wallLine(p, point) {
  const opts = [];
  for (const axis of ['x', 'z']) {
    const c = axis === 'x' ? (p.x0 + p.x1) / 2 : (p.z0 + p.z1) / 2;
    const a0 = axis === 'x' ? p.z0 : p.x0, a1 = axis === 'x' ? p.z1 : p.x1;
    const L = lineEdges(axis, c, a0, a1);
    opts.push({ axis, c, a0, a1, L, thin: axis === 'x' ? p.x1 - p.x0 : p.z1 - p.z0 });
  }
  opts.sort((A, B) => (B.L.edges.length > 0) - (A.L.edges.length > 0) || A.thin - B.thin);
  const o = opts[0];
  return { k: 'wall', axis: o.axis, c: o.c, a0: o.L.span[0], a1: o.L.span[1], pt: point ? (o.axis === 'x' ? point.z : point.x) : (o.a0 + o.a1) / 2 };
}
function applyLineMove(s, d) {
  const L = lineEdges(s.axis, s.c, s.a0, s.a1);
  if (!L.edges.length) return false;
  for (const e of L.edges) e.o[e.key] = r2(e.o[e.key] + d);
  for (const i of L.ops) { const o = model.openings[i]; if (s.axis === 'x') { o.x0 = r2(o.x0 + d); o.x1 = r2(o.x1 + d); } else { o.z0 = r2(o.z0 + d); o.z1 = r2(o.z1 + d); } }
  if (!model.rooms.every(r => r.x1 - r.x0 >= 1.5 && r.z1 - r.z0 >= 1.5) || !model.solids.every(q => q.x1 - q.x0 >= .3 && q.z1 - q.z0 >= .3)) return false;
  s.c = r2(s.c + d);
  return true;
}
function wallSides(s) {
  const L = lineEdges(s.axis, s.c, s.a0, s.a1), before = [], after = [];
  for (const e of L.edges) if (e.room) (e.key === 'x1' || e.key === 'z1' ? before : after).push(e.o);
  return { before, after };
}
const roomSize = (r, axis) => axis === 'x' ? r.x1 - r.x0 : r.z1 - r.z0;
function lineMeshes(s) {
  const out = [];
  struct.children.forEach(m => {
    const sl = m.userData.sel; if (!m.userData.wall || !sl || sl.k !== 'wall') return;
    const p = sl.p, c = s.axis === 'x' ? (p.x0 + p.x1) / 2 : (p.z0 + p.z1) / 2, a0 = s.axis === 'x' ? p.z0 : p.x0, a1 = s.axis === 'x' ? p.z1 : p.x1;
    if (Math.abs(c - s.c) < .03 && a1 >= s.a0 - .01 && a0 <= s.a1 + .01) { m.userData.base = m.position[s.axis]; out.push(m); }
  });
  return out;
}

/* --- openings --- */
function hostRoom(o) {
  const tx = isThinX(o), c = tx ? (o.x0 + o.x1) / 2 : (o.z0 + o.z1) / 2, m = tx ? (o.z0 + o.z1) / 2 : (o.x0 + o.x1) / 2, tol = .03;
  const side = r => tx ? (Math.abs(r.x0 - T / 2 - c) < tol ? 1 : Math.abs(r.x1 + T / 2 - c) < tol ? -1 : 0) : (Math.abs(r.z0 - T / 2 - c) < tol ? 1 : Math.abs(r.z1 + T / 2 - c) < tol ? -1 : 0);
  const cands = model.rooms.filter(r => side(r) && (tx ? m >= r.z0 - .01 && m <= r.z1 + .01 : m >= r.x0 - .01 && m <= r.x1 + .01));
  return cands.find(r => side(r) === (o.into || 1)) || cands[0] || null;
}
function openingGaps(o, d = 0) {
  const r = hostRoom(o), tx = isThinX(o); const a0 = (tx ? o.z0 : o.x0) + d, a1 = (tx ? o.z1 : o.x1) + d;
  if (!r) return { r: null, tx, len: a1 - a0 };
  const s0 = tx ? r.z0 : r.x0, s1 = tx ? r.z1 : r.x1;
  return { r, tx, g0: a0 - s0, g1: s1 - a1, len: a1 - a0 };
}
function shiftOpening(o, d) { if (isThinX(o)) { o.z0 = r2(o.z0 + d); o.z1 = r2(o.z1 + d); } else { o.x0 = r2(o.x0 + d); o.x1 = r2(o.x1 + d); } }
function setOpeningWidth(o, w) { w = Math.max(1, w); if (isThinX(o)) o.z1 = r2(o.z0 + w); else o.x1 = r2(o.x0 + w); }
const flipHinge = hg => ({ x0: 'x1', x1: 'x0', z0: 'z1', z1: 'z0' })[hg] || hg;
function openGroup(i) { return struct.children.find(c => c.userData.open && c.userData.sel.i === i); }

/* --- items --- */
function itemGaps(id, gx, gz) {
  const g = itemObjs.get(id); if (!g) return null;
  g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g);
  const r = model.rooms.find(rm => (gx ?? g.position.x) >= rm.x0 - .01 && (gx ?? g.position.x) <= rm.x1 + .01 && (gz ?? g.position.z) >= rm.z0 - .01 && (gz ?? g.position.z) <= rm.z1 + .01);
  if (!r) return { r: null, b };
  return { r, b, left: b.min.x - r.x0, right: r.x1 - b.max.x, top: b.min.z - r.z0, bottom: r.z1 - b.max.z };
}
const normDeg = a => { a = ((a % 360) + 540) % 360 - 180; return Math.round(a * 10) / 10; };
let idSeq = 0;
function newId() { if (!idSeq) idSeq = model.items.reduce((m, i) => Math.max(m, parseInt(String(i.id).replace(/\D/g, '')) || 0), 0); return 'i' + (++idSeq); }
function viewRoom() { castAt(innerWidth * .6, innerHeight / 2); const p = new THREE.Vector3(); if (!ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), p)) return null; return model.rooms.find(r => p.x > r.x0 && p.x < r.x1 && p.z > r.z0 && p.z < r.z1) || null; }
function addItem(t) {
  const def = TYPES[t]; let x = 7, z = 8;
  const base = sel && sel.k === 'item' ? itemById(sel.id) : null;
  const room = sel && sel.k === 'room' ? roomById(sel.id) : (base ? null : viewRoom());
  if (base) { x = base.x + 1.5; z = base.z + 1.5; } else if (room) { x = (room.x0 + room.x1) / 2; z = (room.z0 + room.z1) / 2; }
  const it = { id: newId(), t, x: r2(x), z: r2(z), r: 0, ...(def.dims || {}) };
  for (const k of Object.keys(def.colors || {})) it[k] = def.colors[k][0];
  change(() => { model.items.push(it); }, { item: it });
  select({ k: 'item', id: it.id });
  toast(`Added ${def.n.toLowerCase()}. Drag it into place.`);
}
function deleteSel() {
  if (!sel) return;
  if (sel.k === 'item') { const id = sel.id; sel = null; change(() => { model.items = model.items.filter(i => i.id !== id); }); }
  else if (sel.k === 'open') { const i = sel.i; sel = null; change(() => { model.openings.splice(i, 1); }); }
  else toast("Walls and rooms can't be deleted here, but you can move them.");
}
function nudge(dx, dz) {
  if (!sel) return;
  if (sel.k === 'item') { const it = itemById(sel.id); change(() => { it.x = r2(it.x + dx); it.z = r2(it.z + dz); }, { item: it }); }
  else if (sel.k === 'open') { const o = model.openings[sel.i]; const d = isThinX(o) ? dz : dx; if (d) change(() => shiftOpening(o, d)); }
  else if (sel.k === 'wall') { const d = sel.axis === 'x' ? dx : dz; if (d) { const s = sel; change(() => applyLineMove(s, d)); } }
}
function addOpeningAt(s, kind) {
  const w = kind === 'door' ? 2.5 : 3, m = r2(s.pt);
  const o = s.axis === 'x' ? { x0: r2(s.c - T / 2), x1: r2(s.c + T / 2), z0: r2(m - w / 2), z1: r2(m + w / 2) } : { x0: r2(m - w / 2), x1: r2(m + w / 2), z0: r2(s.c - T / 2), z1: r2(s.c + T / 2) };
  Object.assign(o, kind === 'door' ? { b: 0, t: 7, kind: 'door', hinge: s.axis === 'x' ? 'z0' : 'x0', into: 1 } : { b: 2.5, t: 7, kind: 'window' });
  change(() => { model.openings.push(o); });
  select({ k: 'open', i: model.openings.length - 1 });
}
function setKind(o, kind) {
  delete o.hinge; delete o.into; delete o.curtain; delete o.cl;
  if (kind === 'door') Object.assign(o, { kind, b: 0, t: 7, hinge: isThinX(o) ? 'z0' : 'x0', into: 1 });
  else if (kind === 'window') Object.assign(o, { kind, b: 2.5, t: 7 });
  else if (kind === 'arch') Object.assign(o, { kind, b: 0, t: 7.5 });
  else Object.assign(o, { kind: 'open', b: 0, t: 8 });
}

/* --- selection highlight --- */
const selBox = new THREE.Box3Helper(new THREE.Box3(), 0xd2a94f); selBox.material.depthTest = false; selBox.material.transparent = true; selBox.renderOrder = 10; selBox.visible = false; scene.add(selBox);
const selFill = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xd2a94f, transparent: true, opacity: .22, depthTest: false, depthWrite: false })); selFill.renderOrder = 9; selFill.visible = false; scene.add(selFill);
function updateSelHelper() {
  const b = selBox.box; b.makeEmpty();
  if (sel && mode === 'edit') {
    if (sel.k === 'item') { const g = itemObjs.get(sel.id); if (g) { g.updateMatrixWorld(true); b.setFromObject(g); } }
    else if (sel.k === 'open') { const og = openGroup(sel.i); if (og) { og.updateMatrixWorld(true); b.setFromObject(og); b.max.y = Math.min(b.max.y, cutBox.checked ? CUTH + .2 : H); b.min.y = Math.max(0, b.min.y); } if (b.isEmpty()) { const o = model.openings[sel.i]; b.set(new THREE.Vector3(o.x0, 0, o.z0), new THREE.Vector3(o.x1, 1, o.z1)); } }
    else if (sel.k === 'wall') { const d = drag && drag.s === sel ? drag.d || 0 : 0, c = sel.c + d, top = cutBox.checked ? CUTH + .15 : H; if (sel.axis === 'x') b.set(new THREE.Vector3(c - T / 2 - .05, 0, sel.a0), new THREE.Vector3(c + T / 2 + .05, top, sel.a1)); else b.set(new THREE.Vector3(sel.a0, 0, c - T / 2 - .05), new THREE.Vector3(sel.a1, top, c + T / 2 + .05)); }
    else if (sel.k === 'room') { const r = roomById(sel.id); if (r) b.set(new THREE.Vector3(r.x0, 0, r.z0), new THREE.Vector3(r.x1, .25, r.z1)); }
    else if (sel.k === 'solid') { const q = model.solids[sel.i]; if (q) b.set(new THREE.Vector3(q.x0, 0, q.z0), new THREE.Vector3(q.x1, CUTH, q.z1)); }
  }
  selBox.visible = !b.isEmpty();
  selFill.visible = selBox.visible;
  if (selFill.visible) { b.getCenter(selFill.position); b.getSize(selFill.scale); selFill.scale.x = Math.max(selFill.scale.x, .05); selFill.scale.y = Math.max(selFill.scale.y, .05); selFill.scale.z = Math.max(selFill.scale.z, .05); }
}

/* --- picking & dragging --- */
function selOf(o) { while (o) { if (o.userData && o.userData.sel) return o.userData.sel; o = o.parent; } return null; }
function pickSel(cx, cy) {
  castAt(cx, cy);
  const hits = ray.intersectObjects([struct, itemsGroup], true);
  for (const hh of hits) { if (!visibleChain(hh.object)) continue; const s = selOf(hh.object); if (s) return { s, point: hh.point }; }
  return null;
}
function groundAt(cx, cy) { castAt(cx, cy); const p = new THREE.Vector3(); return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), p) ? p : null; }
const snapv = (v, e) => { const s = e && e.shiftKey ? .5 : 1 / 12; return Math.round(v / s) * s; };
function itemTip(id, gx, gz) {
  const q = itemGaps(id, gx, gz); if (!q || !q.r) return 'Outside the rooms';
  return `${q.r.name}\n← ${fmt(q.left)}    → ${fmt(q.right)}\n↑ ${fmt(q.top)}    ↓ ${fmt(q.bottom)}`;
}
function openTip(o, d) { const q = openingGaps(o, d); if (!q.r) return `Width ${fmt(q.len)}`; return (q.tx ? `↑ ${fmt(q.g0)}    ↓ ${fmt(q.g1)}` : `← ${fmt(q.g0)}    → ${fmt(q.g1)}`) + `\nWidth ${fmt(q.len)}`; }
function wallTip(s, d) {
  const { before, after } = wallSides(s);
  const lines = [...before.map(r => `${r.name}: ${fmt(roomSize(r, s.axis) + d)}`), ...after.map(r => `${r.name}: ${fmt(roomSize(r, s.axis) - d)}`)];
  return (d >= 0 ? '+' : '') + fmt(d) + '\n' + lines.join('\n');
}
canvas.addEventListener('pointerdown', e => {
  if (mode !== 'edit' || e.button !== 0) return;
  const hit = pickSel(e.clientX, e.clientY), gp = groundAt(e.clientX, e.clientY);
  pend = { x: e.clientX, y: e.clientY, hit };
  if (!hit || !gp || hit.s.k === 'room' || hit.s.k === 'solid') return; // empty space or floor: orbit, select on release
  e.stopImmediatePropagation(); e.preventDefault();
  canvas.setPointerCapture(e.pointerId);
  const s = hit.s.k === 'wall' ? wallLine(hit.s.p, hit.point) : hit.s;
  select(s);
  drag = { id: e.pointerId, s, start: gp, snap: JSON.stringify(model), moved: false, d: 0 };
  if (s.k === 'item') { const g = itemObjs.get(s.id); drag.g = g; drag.ox = g.position.x; drag.oz = g.position.z; drag.nx = drag.ox; drag.nz = drag.oz; }
  if (s.k === 'open') drag.og = openGroup(s.i);
  if (s.k === 'wall') drag.meshes = lineMeshes(s);
}, { capture: true });
canvas.addEventListener('pointermove', e => {
  if (mode !== 'edit' || !drag || e.pointerId !== drag.id) return;
  if (!drag.moved && Math.hypot(e.clientX - pend.x, e.clientY - pend.y) < 4) return;
  const gp = groundAt(e.clientX, e.clientY); if (!gp) return;
  drag.moved = true; canvas.classList.add('dragging');
  const dx = gp.x - drag.start.x, dz = gp.z - drag.start.z, s = drag.s;
  if (s.k === 'item') { drag.nx = r2(snapv(drag.ox + dx, e)); drag.nz = r2(snapv(drag.oz + dz, e)); drag.g.position.x = drag.nx; drag.g.position.z = drag.nz; showTip(e, itemTip(s.id, drag.nx, drag.nz)); }
  else if (s.k === 'open') { const o = model.openings[s.i], tx = isThinX(o); drag.d = snapv(tx ? dz : dx, e); if (drag.og) drag.og.position.set(tx ? 0 : drag.d, 0, tx ? drag.d : 0); showTip(e, openTip(o, drag.d)); }
  else if (s.k === 'wall') { drag.d = snapv(s.axis === 'x' ? dx : dz, e); drag.meshes.forEach(m => { m.position[s.axis] = m.userData.base + drag.d; }); showTip(e, wallTip(s, drag.d)); }
  updateSelHelper();
});
canvas.addEventListener('pointerup', e => {
  if (mode !== 'edit') return;
  canvas.classList.remove('dragging');
  if (drag && e.pointerId === drag.id) {
    const s = drag.s, d = drag; drag = null; hideTip();
    if (d.moved) {
      if (s.k === 'item') { const it = itemById(s.id); if (Math.abs(it.x - d.nx) > 1e-6 || Math.abs(it.z - d.nz) > 1e-6) { pushUndo(d.snap); it.x = d.nx; it.z = d.nz; afterChange({ item: it }); } }
      else if (s.k === 'open') { if (d.d) { pushUndo(d.snap); shiftOpening(model.openings[s.i], d.d); afterChange(); } else rebuildAll(); }
      else if (s.k === 'wall') { if (d.d) { const ok = applyLineMove(s, d.d); if (ok) { pushUndo(d.snap); afterChange(); } else { model = JSON.parse(d.snap); rebuildAll(); toast("That would make a room too small."); } } else rebuildAll(); }
    }
    updateSelHelper(); pend = null; return;
  }
  if (pend && Math.hypot(e.clientX - pend.x, e.clientY - pend.y) < 5) {
    const hs = pend.hit ? pend.hit.s : null;
    select(hs ? (hs.k === 'wall' ? wallLine(hs.p, pend.hit.point) : hs) : null);
  }
  pend = null;
});
window.addEventListener('keydown', e => {
  if (mode !== 'edit' || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const mod = e.ctrlKey || e.metaKey, k = e.key;
  if (mod && k.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (mod && k.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
  if (k === 'Escape') { select(null); return; }
  if (!sel) return;
  const st = e.shiftKey ? .5 : 1 / 12; let dx = 0, dz = 0;
  if (k === 'ArrowLeft') dx = -st; else if (k === 'ArrowRight') dx = st; else if (k === 'ArrowUp') dz = -st; else if (k === 'ArrowDown') dz = st;
  if (dx || dz) { e.preventDefault(); nudge(dx, dz); return; }
  if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); deleteSel(); return; }
  if (k.toLowerCase() === 'r' && sel.k === 'item') { const it = itemById(sel.id); change(() => { it.r = normDeg((it.r || 0) + (e.shiftKey ? -90 : 90)); }, { item: it }); }
});

/* --- edit panel --- */
const FLOORS = [['marble', 'Main floor'], ['wood', 'Bedroom floor'], ['ktile', 'Kitchen floor'], ['terrazzo', 'Bathroom floor'], ['ath', 'Balcony floor']];
function renderPanel() {
  if (mode !== 'edit') return;
  fieldSeq = 0; editPanel.textContent = '';
  editPanel.append(h('div', { class: 'ep-top' }, h('h2', { class: 'ep-h', text: 'Edit layout' }), saveStateEl));
  editPanel.append(h('div', { class: 'ep-row', style: 'margin-top:8px' },
    mkBtn('Undo', undo, { disabled: !undoStack.length, title: 'Ctrl/⌘ + Z' }), mkBtn('Redo', redo, { disabled: !redoStack.length }),
    mkBtn('Top view', topView), mkBtn(resetArmed ? 'Click again to reset' : 'Reset all', () => { if (!resetArmed) { resetArmed = true; renderPanel(); setTimeout(() => { if (resetArmed) { resetArmed = false; renderPanel(); } }, 4000); return; } resetArmed = false; sel = null; change(() => { model = JSON.parse(JSON.stringify(DEFAULT)); }); toast("Back to Claude's last version. Undo brings your edits back."); }, { class: 'danger', title: "Go back to Claude's last published layout" })));
  const sec = h('div', { class: 'ep-sec' }); editPanel.append(sec);
  if (!sel) {
    sec.append(h('div', { class: 'ep-label', text: 'Nothing selected' }),
      h('div', { class: 'ep-hint' }, 'Click a piece of furniture, a wall, a door or window, or a floor to select it. ', h('b', { text: 'Drag' }), ' to move it.'),
      h('div', { class: 'ep-hint' }, h('b', { text: 'Arrow keys' }), ' nudge 1" (Shift: 6"). ', h('b', { text: 'R' }), ' rotates. ', h('b', { text: 'Delete' }), ' removes.'),
      h('div', { class: 'ep-hint' }, 'Type sizes as 5\'8", 5 8, 170cm or 5.5 (feet).'));
  } else if (sel.k === 'item') renderItem(sec);
  else if (sel.k === 'open') renderOpening(sec);
  else if (sel.k === 'wall') renderWall(sec);
  else if (sel.k === 'room') renderRoom(sec);
  else if (sel.k === 'solid') sec.append(h('div', { class: 'ep-label', text: 'Selected' }), h('div', { class: 'ep-sel', text: 'Duct (service shaft)' }), h('div', { class: 'ep-hint', text: 'It follows the walls around it. Move those walls to resize it.' }));
  // add furniture
  const add = h('div', { class: 'ep-sec' });
  const addSel = h('select', { id: 'addType', 'aria-label': 'Item to add' }, Object.entries(TYPES).map(([k, d]) => h('option', { value: k, text: d.n })));
  add.append(h('div', { class: 'ep-label', text: 'Add something' }), h('div', { class: 'ep-row' }, addSel, mkBtn('Add', () => addItem(addSel.value), { class: 'primary' })));
  add.append(h('div', { class: 'ep-hint', text: 'Wall art, mirrors, shelves and curtains only show with "Cut walls" turned off.' }));
  editPanel.append(add);
}
function renderItem(sec) {
  const it = itemById(sel.id), def = TYPES[it.t];
  sec.append(h('div', { class: 'ep-label', text: 'Selected' }), h('div', { class: 'ep-sel', text: def.n }));
  const q = itemGaps(it.id);
  if (q && q.r) {
    sec.append(h('div', { class: 'ep-hint', text: `In ${q.r.name}. Gap from each wall:` }));
    sec.append(lenField('Left wall', q.left, v => change(() => { it.x = r2(it.x + v - q.left); }, { item: it })));
    sec.append(lenField('Right wall', q.right, v => change(() => { it.x = r2(it.x - (v - q.right)); }, { item: it })));
    sec.append(lenField('Top wall', q.top, v => change(() => { it.z = r2(it.z + v - q.top); }, { item: it })));
    sec.append(lenField('Bottom wall', q.bottom, v => change(() => { it.z = r2(it.z - (v - q.bottom)); }, { item: it })));
  }
  const dims = Object.keys(def.dims || {});
  if (dims.length) {
    const ds = h('div', { class: 'ep-sec' }); sec.append(ds); ds.append(h('div', { class: 'ep-label', text: 'Size' }));
    for (const k of dims) {
      const val = it[k] ?? def.dims[k];
      if (k === 's' && it.t === 'plant') ds.append(numField(dimLabel(it.t, k), val, v => change(() => { it.s = Math.max(.3, Math.min(3, v)); }, { item: it }), '×'));
      else ds.append(lenField(dimLabel(it.t, k), val, v => change(() => { it[k] = Math.max(k === 'y' ? 0 : .1, v); }, { item: it })));
    }
  }
  const rs = h('div', { class: 'ep-sec' }); sec.append(rs);
  rs.append(h('div', { class: 'ep-label', text: 'Turn' }), h('div', { class: 'ep-row' },
    mkBtn('⟲ 90°', () => change(() => { it.r = normDeg((it.r || 0) + 90); }, { item: it }), { title: 'Turn anticlockwise (R)' }),
    mkBtn('⟳ 90°', () => change(() => { it.r = normDeg((it.r || 0) - 90); }, { item: it }), { title: 'Turn clockwise (Shift+R)' })));
  rs.append(numField('Angle', it.r || 0, v => change(() => { it.r = normDeg(v); }, { item: it }), '°'));
  const cols = Object.keys(def.colors || {});
  if (cols.length) {
    const cs = h('div', { class: 'ep-sec' }); sec.append(cs); cs.append(h('div', { class: 'ep-label', text: 'Look' }));
    for (const k of cols) cs.append(selField(colorLabel(it.t, k), it[k] || def.colors[k][0], def.colors[k].map(c => [c, CNAME[c] || c]), v => change(() => { it[k] = v; }, { item: it })));
  }
  sec.append(h('div', { class: 'ep-row', style: 'margin-top:4px' },
    mkBtn('Duplicate', () => { const c = JSON.parse(JSON.stringify(it)); c.id = newId(); c.x = r2(c.x + 1); c.z = r2(c.z + 1); change(() => { model.items.push(c); }, { item: c }); select({ k: 'item', id: c.id }); }),
    mkBtn('Delete', deleteSel, { class: 'danger' })));
}
function renderOpening(sec) {
  const o = model.openings[sel.i];
  const KN = { door: 'Door', window: 'Window', open: 'Open passage', arch: 'Archway', slider: 'Sliding glass door', half: 'Half-wall opening' };
  sec.append(h('div', { class: 'ep-label', text: 'Selected' }), h('div', { class: 'ep-sel', text: o.main ? 'Main door' : KN[o.kind] || 'Opening' }));
  const q = openingGaps(o);
  sec.append(lenField('Width', q.len, v => change(() => setOpeningWidth(o, v))));
  if (q.r) {
    sec.append(h('div', { class: 'ep-hint', text: `Measured inside ${q.r.name}:` }));
    sec.append(lenField(q.tx ? 'Gap to top wall' : 'Gap to left wall', q.g0, v => change(() => shiftOpening(o, v - q.g0))));
    sec.append(lenField(q.tx ? 'Gap to bottom wall' : 'Gap to right wall', q.g1, v => change(() => shiftOpening(o, q.g1 - v))));
  }
  if (o.kind === 'window' || o.kind === 'half') {
    sec.append(lenField(o.kind === 'half' ? 'Half-wall height' : 'Sill height', o.b, v => change(() => { o.b = Math.max(0, Math.min(o.t - .5, v)); })));
    sec.append(lenField('Top of opening', o.t, v => change(() => { o.t = Math.max(o.b + .5, Math.min(H - .2, v)); })));
  } else sec.append(lenField('Height', o.t, v => change(() => { o.t = Math.max(5, Math.min(H - .2, v)); })));
  if (o.kind === 'door') sec.append(h('div', { class: 'ep-row' }, mkBtn('Flip hinge side', () => change(() => { o.hinge = flipHinge(o.hinge); })), mkBtn('Flip opening side', () => change(() => { o.into = -(o.into || 1); }))));
  if (!o.main && ['door', 'window', 'open', 'arch'].includes(o.kind)) sec.append(selField('Type', o.kind, [['door', 'Door'], ['window', 'Window'], ['arch', 'Archway'], ['open', 'Open passage']], v => change(() => setKind(o, v))));
  sec.append(h('div', { class: 'ep-row', style: 'margin-top:4px' }, mkBtn('Delete', deleteSel, { class: 'danger' })));
}
function renderWall(sec) {
  const s = sel, { before, after } = wallSides(s);
  const along = s.axis === 'x' ? 'width' : 'depth';
  sec.append(h('div', { class: 'ep-label', text: 'Selected' }), h('div', { class: 'ep-sel', text: s.axis === 'x' ? 'Wall (runs top to bottom)' : 'Wall (runs left to right)' }));
  sec.append(h('div', { class: 'ep-hint', text: 'Drag it, nudge it, or type a room size. Rooms on both sides adjust.' }));
  const [m, p] = s.axis === 'x' ? ['←', '→'] : ['↑', '↓'];
  const mv = d => () => change(() => applyLineMove(s, d));
  sec.append(h('div', { class: 'ep-row' }, mkBtn(m + ' 6"', mv(-.5)), mkBtn(m + ' 1"', mv(-1 / 12)), mkBtn(p + ' 1"', mv(1 / 12)), mkBtn(p + ' 6"', mv(.5))));
  for (const r of before) { const cur = roomSize(r, s.axis); sec.append(lenField(`${r.name} ${along}`, cur, v => change(() => applyLineMove(s, v - cur)))); }
  for (const r of after) { const cur = roomSize(r, s.axis); sec.append(lenField(`${r.name} ${along}`, cur, v => change(() => applyLineMove(s, cur - v)))); }
  sec.append(h('div', { class: 'ep-row', style: 'margin-top:4px' }, mkBtn('Add door here', () => addOpeningAt(s, 'door')), mkBtn('Add window here', () => addOpeningAt(s, 'window'))));
}
function renderRoom(sec) {
  const r = roomById(sel.id);
  const w = r.x1 - r.x0, d = r.z1 - r.z0;
  sec.append(h('div', { class: 'ep-label', text: 'Selected room' }), h('div', { class: 'ep-sel', text: r.name }));
  sec.append(roField('Floor area', Math.round(w * d) + ' sq ft'));
  sec.append(lenField('Width (moves right wall)', w, v => change(() => applyLineMove({ axis: 'x', c: r.x1 + T / 2, a0: r.z0, a1: r.z1 }, v - w))));
  sec.append(lenField('Depth (moves bottom wall)', d, v => change(() => applyLineMove({ axis: 'z', c: r.z1 + T / 2, a0: r.x0, a1: r.x1 }, v - d))));
  sec.append(selField('Floor', r.floor, FLOORS, v => change(() => { r.floor = v; })));
  sec.append(textField('Name', r.name, v => change(() => { r.name = v; })));
}
function topView() {
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; model.rooms.forEach(r => { x0 = Math.min(x0, r.x0); x1 = Math.max(x1, r.x1); z0 = Math.min(z0, r.z0); z1 = Math.max(z1, r.z1); });
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, aspect = innerWidth / innerHeight;
  camera.fov = 40; camera.updateProjectionMatrix();
  const need = Math.max(z1 - z0 + 6, (x1 - x0 + 6) / aspect), dist = need / 2 / Math.tan(20 * D2R);
  const shift = innerWidth > 700 ? (x1 - x0) * .12 : 0; // leave room for the panel on the left
  camera.position.set(cx - shift, dist, cz + .01); orbit.target.set(cx - shift, 0, cz); orbit.update();
}

/* ---------- saving (page store Claude can read) ---------- */
let dbDoc = null, saveTimer = null, saving = false, again = false, storeMode = 'none';
const setSave = (s, text) => { saveStateEl.dataset.s = s; saveStateEl.textContent = text; };
const validModel = m => m && Array.isArray(m.rooms) && Array.isArray(m.openings) && Array.isArray(m.items) && Array.isArray(m.solids) && m.rooms.length > 0;
function loadSaved(d) {
  if (!d || !validModel(d.model)) return;
  if (d.basedOn === DEFAULT.rev) { model = d.model; idSeq = 0; rebuildAll(); renderPanel(); return; }
  banner.textContent = '';
  banner.append(h('span', { text: 'Claude updated this model after your last edits. Which version do you want?' }),
    mkBtn('Keep my edits', () => { model = d.model; idSeq = 0; rebuildAll(); banner.classList.remove('on'); scheduleSave(); renderPanel(); }, { class: 'primary' }),
    mkBtn("Use Claude's new version", () => { banner.classList.remove('on'); scheduleSave(); }));
  banner.classList.add('on');
}
async function initStore() {
  let db = null;
  try { if (window.claude && typeof window.claude.use === 'function') db = await window.claude.use('db'); } catch (e) { db = null; }
  if (db) {
    storeMode = 'db'; dbDoc = db.doc('layout/current');
    setSave('pending', 'Loading your edits…');
    const t = setTimeout(() => setSave('error', "Can't reach saved edits yet"), 10000);
    try { const snap = await dbDoc.get(); clearTimeout(t); if (snap.exists) loadSaved(snap.data()); setSave('saved', 'Edits save automatically'); }
    catch (e) { clearTimeout(t); setSave('error', 'Saved edits unavailable right now'); }
  } else {
    storeMode = 'local';
    try { const raw = localStorage.getItem('purva-layout-v1'); if (raw) loadSaved(JSON.parse(raw)); } catch (e) { }
    setSave('local', 'Saving on this device only');
  }
}
function scheduleSave() { if (storeMode === 'none') return; setSave('pending', 'Saving…'); clearTimeout(saveTimer); saveTimer = setTimeout(doSave, 800); }
async function doSave() {
  if (saving) { again = true; return; }
  saving = true;
  const body = { basedOn: DEFAULT.rev, updatedAt: new Date().toISOString(), model: JSON.parse(JSON.stringify(model)) };
  try {
    if (storeMode === 'db') { await dbDoc.set(body); setSave('saved', 'All edits saved'); }
    else { localStorage.setItem('purva-layout-v1', JSON.stringify(body)); setSave('local', 'Saved on this device only'); }
  } catch (e) {
    if (e && e.code === 'invalid_argument') setSave('error', "You can look, but can't save edits");
    else { setSave('error', "Couldn't save. Retrying…"); setTimeout(scheduleSave, 3000); }
  }
  saving = false; if (again) { again = false; doSave(); }
}

/* ---------- colours & floors panel ---------- */
const lookBtn = document.getElementById('lookBtn'), lookPanel = document.getElementById('lookPanel');
function renderLook() {
  const th = themeOf(); lookPanel.textContent = '';
  const group = (title, opts, cur, key) => {
    const sec = h('div', { class: 'ep-sec', style: 'border:0;margin:0;padding:0' }, h('div', { class: 'ep-label', text: title }));
    const row = h('div', { class: 'opts' });
    Object.entries(opts).forEach(([k, o]) => { const b = mkBtn(o.name, () => { if (themeOf()[key] === k) return; change(() => { model.theme = { ...themeOf(), [key]: k }; }); renderLook(); }); b.setAttribute('aria-pressed', k === cur); row.append(b); });
    sec.append(row, h('div', { class: 'ep-hint', text: opts[cur].note })); return sec;
  };
  lookPanel.append(h('div', { class: 'ep-top' }, h('h2', { class: 'ep-h', text: 'Colours & floors' }), mkBtn('Close', () => toggleLook(false), { class: 'sm' })));
  lookPanel.append(group('House colours (base walls + accent colour)', PALETTES, th.wall, 'wall'));
  lookPanel.append(wallSection());
  lookPanel.append(group('Floors (standard sizes stocked by Bangalore tile shops)', SCHEMES, th.floor, 'floor'));
}
function toggleLook(on) { lookPanel.hidden = !on; lookBtn.setAttribute('aria-expanded', on); if (on) renderLook(); updateWallHi(); }
/* single-wall picker */
const wlabelsEl = document.getElementById('wlabels');
let wallLabelItems = [], showWallLabels = false, lookRoom = 'living', lookWall = null;
function rebuildWallLabels() {
  wlabelsEl.textContent = '';
  wallLabelItems = WALLS.map(w => {
    const alongX = w.side[0] === 'z', sgn = w.side.endsWith('0') ? 1 : -1, c = w.room[w.side] + sgn * .4, m = (w.a0 + w.a1) / 2;
    const d = h('div', { class: 'wl', text: w.id }); wlabelsEl.append(d);
    return { d, w, v: alongX ? new THREE.Vector3(m, 5, c) : new THREE.Vector3(c, 5, m) };
  });
}
const wallHi = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xd2a94f, transparent: true, opacity: .35, depthTest: false, depthWrite: false }));
wallHi.renderOrder = 9; wallHi.visible = false; scene.add(wallHi);
function updateWallHi() {
  const w = WALLS.find(q => q.id === lookWall);
  if (!w || lookPanel.hidden) { wallHi.visible = false; return; }
  const alongX = w.side[0] === 'z', sgn = w.side.endsWith('0') ? 1 : -1, c = w.room[w.side] + sgn * .06, top = mode === 'walk' ? H : CUTH;
  if (alongX) { wallHi.position.set((w.a0 + w.a1) / 2, top / 2, c); wallHi.scale.set(w.a1 - w.a0, top, .12); }
  else { wallHi.position.set(c, top / 2, (w.a0 + w.a1) / 2); wallHi.scale.set(.12, top, w.a1 - w.a0); }
  wallHi.visible = true; clearTimeout(updateWallHi.t); updateWallHi.t = setTimeout(() => { wallHi.visible = false; }, 2500);
}
function setFinish(id, f) { change(() => { model.walls = { ...(model.walls || {}), [id]: f }; }); renderLook(); }
function wallSection() {
  const sec = h('div', { class: 'ep-sec', style: 'border:0;margin:0;padding:0' }, h('div', { class: 'ep-label', text: 'Single walls' }));
  const cb = h('input', { type: 'checkbox', id: 'wlToggle' }); cb.checked = showWallLabels;
  cb.onchange = () => { showWallLabels = cb.checked; wlabelsEl.style.display = showWallLabels ? 'block' : 'none'; };
  sec.append(h('label', { class: 'chk', style: 'padding:0', for: 'wlToggle' }, cb, ' Show wall codes in the model (e.g. MB-2)'));
  const rooms = model.rooms.filter(r => !r.noWalls);
  if (!rooms.find(r => r.id === lookRoom)) lookRoom = rooms[0].id;
  sec.append(selField('Room', lookRoom, rooms.map(r => [r.id, r.name]), v => { lookRoom = v; lookWall = null; renderLook(); }));
  const ws = WALLS.filter(w => w.room.id === lookRoom);
  if (!ws.find(w => w.id === lookWall)) lookWall = ws[0] && ws[0].id;
  if (!lookWall) return sec;
  sec.append(selField('Wall', lookWall, ws.map(w => [w.id, `${w.id} · ${w.name} (${fmt(w.a1 - w.a0)})`]), v => { lookWall = v; renderLook(); updateWallHi(); }));
  const w = ws.find(q => q.id === lookWall), f = finishOf(w);
  sec.append(selField('Finish', f.f, FINISHES, v => setFinish(w.id, { f: v, ...(f.c ? { c: f.c } : {}), ...(f.trim ? { trim: true } : {}) })));
  if (['paint', 'limewash', 'panel', 'kolam'].includes(f.f)) {
    const row = h('div', { class: 'opts' });
    SWATCHES.forEach(([n, hex]) => { const b = h('button', { class: 'sw', type: 'button', title: n, 'aria-label': n, style: `background:${hex}`, 'aria-pressed': (f.c || '').toLowerCase() === hex }); b.onclick = () => setFinish(w.id, { ...f, c: hex }); row.append(b); });
    const pick = h('input', { type: 'color', value: f.c || '#d6c09a', 'aria-label': 'Any colour', title: 'Any colour' }); pick.onchange = () => setFinish(w.id, { ...f, c: pick.value }); row.append(pick);
    sec.append(h('div', { class: 'ep-hint', text: 'Colour' }), row);
  }
  if (['base', 'accent', 'paint', 'limewash'].includes(f.f)) { const t = h('input', { type: 'checkbox', id: 'trimToggle' }); t.checked = !!f.trim; t.onchange = () => setFinish(w.id, { ...f, trim: t.checked }); sec.append(h('label', { class: 'chk', style: 'padding:0', for: 'trimToggle' }, t, ' Teak strip at 7 ft')); }
  sec.append(h('div', { class: 'ep-row' }, mkBtn('Show me this wall', () => { if (lookPanel.hidden) return; updateWallHi(); }), mkBtn('Reset wall', () => { change(() => { const m = { ...(model.walls || {}) }; delete m[w.id]; model.walls = m; }); renderLook(); })));
  return sec;
}
lookBtn.onclick = () => toggleLook(lookPanel.hidden);

/* ============================================================
   DOLLHOUSE / MODES
   ============================================================ */
const orbit = new OrbitControls(camera, canvas);
orbit.enabled = false; orbit.enableDamping = true; orbit.target.set(14, 0, 12); orbit.minDistance = 8; orbit.maxDistance = 140; orbit.maxPolarAngle = 1.45;
const labelsEl = document.getElementById('labels');
let labelItems = [];
function rebuildLabels() {
  labelsEl.textContent = '';
  labelItems = model.rooms.map(r => {
    const d = h('div', { class: 'lbl' }, h('span', { text: r.name }), h('small', { text: `${fmt(r.x1 - r.x0)} × ${fmt(r.z1 - r.z0)}` }));
    labelsEl.append(d); return { d, v: new THREE.Vector3((r.x0 + r.x1) / 2, 4.6, (r.z0 + r.z1) / 2) };
  });
}
function setMode(m, spawn) {
  const prev = mode; mode = m;
  document.getElementById('mWalk').setAttribute('aria-pressed', m === 'walk');
  document.getElementById('mDoll').setAttribute('aria-pressed', m === 'doll');
  document.getElementById('mEdit').setAttribute('aria-pressed', m === 'edit');
  document.body.classList.toggle('editing', m === 'edit');
  cutWrap.hidden = m === 'walk';
  orbit.enabled = m !== 'walk'; marker.visible = false; glide = null; drag = null; hideTip(); keys.clear();
  if (m === 'walk') { camera.fov = 72; if (spawn) { const [x, z] = freeSpot(spawn.x, spawn.z); Object.assign(player, { x, z, yaw: spawn.yaw ?? player.yaw, pitch: spawn.pitch ?? -.05 }); } }
  else if (m === 'doll') { camera.fov = 45; if (prev === 'walk') { camera.position.set(14, 52, 50); orbit.target.set(14, 0, 12); } }
  else if (m === 'edit') { if (prev !== 'edit') topView(); }
  camera.updateProjectionMatrix(); if (m !== 'walk') orbit.update();
  labelsEl.style.display = m === 'walk' ? 'none' : 'block';
  labelsEl.querySelectorAll('small').forEach(s => s.style.display = m === 'edit' ? 'block' : 'none');
  applyVisibility(); updateHelp(); renderPanel(); updateSelHelper();
}
document.getElementById('mWalk').onclick = () => setMode('walk');
document.getElementById('mDoll').onclick = () => setMode('doll');
document.getElementById('mEdit').onclick = () => setMode('edit');
cutBox.onchange = () => { applyVisibility(); updateSelHelper(); };
jump.onchange = () => { const s = spawns[+jump.value]; if (s) setMode('walk', s); jump.value = ''; canvas.focus(); };
canvas.addEventListener('dblclick', e => { if (mode !== 'doll') return; const p = pickFloor(e.clientX, e.clientY); if (p) setMode('walk', { x: p.x, z: p.z, yaw: 0 }); });
const isTouch = matchMedia('(pointer: coarse)').matches;
function updateHelp() {
  const el = document.getElementById('helpText'); el.textContent = '';
  const parts = mode === 'doll'
    ? [['Drag', ' to orbit · '], ['Scroll', ' or pinch to zoom · '], ['Right-drag', ' to pan · '], ['Double-click', ' a floor to walk in from there.']]
    : isTouch ? [['Left thumb', ' to walk · '], ['Drag', ' to look · '], ['Tap the floor', ' to go there.']]
      : [['Drag', ' to look around · '], ['W A S D', ' or '], ['arrow keys', ' to walk · '], ['Shift', ' to go faster · '], ['Click the floor', ' to walk there · Click the map to jump.']];
  parts.forEach(([b, t]) => el.append(h('b', { text: b }), t));
}

/* ---------- minimap ---------- */
const mini = document.getElementById('mini'), mctx = mini.getContext('2d');
const MB = { x0: -15, x1: 43.5, z0: -7.5, z1: 32.5 };
const mScale = () => Math.min(mini.width / (MB.x1 - MB.x0), mini.height / (MB.z1 - MB.z0));
const roomFill = { balcony: '#d9b99a', kitchen: '#e2d7c2', utility: '#d9d2c4', ctoilet: '#c9d4cf', mtoilet: '#c9d4cf', gtoilet: '#c9d4cf', bed2: '#e6c9a8', master: '#e6c9a8', guest: '#e6c9a8', dress: '#e6c9a8' };
const NORTH = 130 * D2R; // east ≈ 40° left of looking out of the balcony
function drawMini() {
  const s = mScale(), W = mini.width, Hh = mini.height, ox = (W - (MB.x1 - MB.x0) * s) / 2, oz = (Hh - (MB.z1 - MB.z0) * s) / 2;
  const X = x => ox + (x - MB.x0) * s, Z = z => oz + (z - MB.z0) * s;
  mctx.fillStyle = '#2a2019'; mctx.fillRect(0, 0, W, Hh);
  for (const r of model.rooms) { mctx.fillStyle = roomFill[r.id] || '#efe5d2'; mctx.fillRect(X(r.x0), Z(r.z0), (r.x1 - r.x0) * s, (r.z1 - r.z0) * s); }
  for (const p of wallPieces) { if (p.y0 > 0) continue; mctx.fillStyle = p.mat === 'duct' ? '#6d665f' : (p.y1 < 5 ? '#8fb3c4' : '#1b130d'); mctx.fillRect(X(p.x0), Z(p.z0), (p.x1 - p.x0) * s, (p.z1 - p.z0) * s); }
  if (mode === 'walk') {
    const px = X(player.x), pz = Z(player.z), a = Math.atan2(-Math.cos(player.yaw), -Math.sin(player.yaw));
    mctx.fillStyle = 'rgba(210,169,79,.35)'; mctx.beginPath(); mctx.moveTo(px, pz); mctx.arc(px, pz, 40, a - .55, a + .55); mctx.closePath(); mctx.fill();
    mctx.fillStyle = '#d2a94f'; mctx.strokeStyle = '#1b130d'; mctx.lineWidth = 2; mctx.beginPath(); mctx.arc(px, pz, 7, 0, 7); mctx.fill(); mctx.stroke();
  }
  const cx = W - 26, cy = 26, nx = -Math.sin(NORTH), nz = -Math.cos(NORTH);
  mctx.strokeStyle = mctx.fillStyle = '#f4ede1'; mctx.lineWidth = 2.5;
  mctx.beginPath(); mctx.moveTo(cx - nx * 14, cy - nz * 14); mctx.lineTo(cx + nx * 14, cy + nz * 14); mctx.stroke();
  mctx.beginPath(); mctx.arc(cx + nx * 14, cy + nz * 14, 4, 0, 7); mctx.fill();
  mctx.font = '600 20px Figtree, sans-serif'; mctx.textAlign = 'center'; mctx.textBaseline = 'middle'; mctx.fillText('N', cx + nx * 14 + (nx < 0 ? -12 : 12), cy + nz * 14 + (nz < 0 ? -10 : 10));
}
mini.addEventListener('click', e => {
  const rc = mini.getBoundingClientRect(), s = mScale(), W = mini.width, Hh = mini.height;
  const ox = (W - (MB.x1 - MB.x0) * s) / 2, oz = (Hh - (MB.z1 - MB.z0) * s) / 2;
  const x = ((e.clientX - rc.left) * W / rc.width - ox) / s + MB.x0, z = ((e.clientY - rc.top) * Hh / rc.height - oz) / s + MB.z0;
  if (!inRoom(x, z)) return;
  setMode('walk', { x, z, yaw: player.yaw, pitch: player.pitch });
});
const roomchip = document.getElementById('roomchip');
const currentRoom = () => model.rooms.find(r => player.x > r.x0 - .26 && player.x < r.x1 + .26 && player.z > r.z0 - .26 && player.z < r.z1 + .26) || null;

/* ---------- resize & loop ---------- */
function resize() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
const clock = new THREE.Clock();
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastChip = '';
const tmpV = new THREE.Vector3();
function tick() {
  const dt = Math.min(clock.getDelta(), .05);
  if (!reduceMotion) fans.forEach(f => f.rotation.y += dt * 2.2);
  if (mode === 'walk') {
    let f = 0, s = 0, turn = 0;
    if (keys.has('w') || keys.has('arrowup')) f += 1;
    if (keys.has('s') || keys.has('arrowdown')) f -= 1;
    if (keys.has('a')) s -= 1; if (keys.has('d')) s += 1;
    if (keys.has('arrowleft') || keys.has('q')) turn += 1; if (keys.has('arrowright') || keys.has('e')) turn -= 1;
    if (joy) { f += -joyVec.y; s += joyVec.x; }
    player.yaw += turn * dt * 1.8;
    const speed = (keys.has('shift') ? 9 : 5) * dt;
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw), rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
    if (f || s) { const l = Math.max(1, Math.hypot(f, s)); tryMove((fx * f + rx * s) / l * speed, (fz * f + rz * s) / l * speed); glide = null; marker.visible = false; }
    else if (glide) {
      const dx = glide.x - player.x, dz = glide.z - player.z, d = Math.hypot(dx, dz);
      if (d < .2) { glide = null; marker.visible = false; }
      else { const st = Math.min(d, 7 * dt); if (tryMove(dx / d * st, dz / d * st) < st * .2) { glide = null; marker.visible = false; } }
    }
    camera.position.set(player.x, EYE, player.z); camera.rotation.set(player.pitch, player.yaw, 0);
    const r = currentRoom(), chip = r ? `${r.name} · ${fmt(r.x1 - r.x0)} × ${fmt(r.z1 - r.z0)}` : 'Doorway';
    if (chip !== lastChip) { roomchip.textContent = chip; lastChip = chip; }
  } else {
    orbit.update();
    for (const li of labelItems) { tmpV.copy(li.v).project(camera); const vis = tmpV.z < 1 && Math.abs(tmpV.x) < 1.1 && Math.abs(tmpV.y) < 1.1; li.d.style.display = vis ? 'block' : 'none'; if (vis) { li.d.style.left = (tmpV.x + 1) / 2 * innerWidth + 'px'; li.d.style.top = (1 - tmpV.y) / 2 * innerHeight + 'px'; } }
    const chip = mode === 'edit' ? 'Editing' : 'Dollhouse view';
    if (chip !== lastChip) { roomchip.textContent = chip; lastChip = chip; }
  }
  if (showWallLabels) {
    const cr = mode === 'walk' ? currentRoom() : null;
    for (const li of wallLabelItems) {
      let vis = mode !== 'walk' || (cr && li.w.room.id === cr.id);
      if (vis) { tmpV.copy(li.v); if (mode !== 'walk') tmpV.y = 3; tmpV.project(camera); vis = tmpV.z < 1 && Math.abs(tmpV.x) < 1.05 && Math.abs(tmpV.y) < 1.05; }
      li.d.style.display = vis ? 'block' : 'none';
      if (vis) { li.d.style.left = (tmpV.x + 1) / 2 * innerWidth + 'px'; li.d.style.top = (1 - tmpV.y) / 2 * innerHeight + 'px'; }
    }
  }
  if (marker.visible) marker.material.opacity = .55 + Math.sin(performance.now() / 180) * .35;
  renderer.render(scene, camera);
  drawMini();
  requestAnimationFrame(tick);
}

/* ---------- start ---------- */
rebuildAll();
setMode('walk', spawns[0]);
window.__purvaOK = true;
window.__purva = { get WALLS() { return WALLS.map(w => ({ id: w.id, room: w.room.id, side: w.side, a0: w.a0, a1: w.a1, name: w.name })); }, setMode, spawns, player, tryMove, get colliders() { return colliders; }, get model() { return model; }, select, change, applyLineMove, wallLine, rebuildAll, itemObjs, camera, orbit, undo, get sel() { return sel; }, parseLen, fmt, wallSides, lineEdges };
document.getElementById('loading').hidden = true;
requestAnimationFrame(tick);
initStore();
</script>
</body>
</html>

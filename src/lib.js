function lampBrass(g, x, y, z, s = 1) {
  cyl(.22 * s, .28 * s, .08 * s, M.brass, x, y, z, g); cyl(.04 * s, .05 * s, .9 * s, M.brass, x, y + .08 * s, z, g);
  cyl(.2 * s, .06 * s, .1 * s, M.brass, x, y + .98 * s, z, g); const c = cyl(0, .05 * s, .18 * s, M.brass, x, y + 1.08 * s, z, g, 8);
  for (let i = 0; i < 3; i++) { const a = i * 2.09; const f = cyl(0, .025 * s, .07 * s, M.flame, x + Math.cos(a) * .16 * s, y + 1.08 * s, z + Math.sin(a) * .16 * s, g, 6); f.castShadow = false; }
}
function urli(g, x, y, z, r = .5) {
  const b = mk(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xd4a851, roughness: .3, metalness: 1, side: THREE.DoubleSide }), g, x, y + r * .45, z); b.scale.y = .45;
  cyl(r * .9, r * .9, .01, M.water, x, y + r * .38, z, g);
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + .3; sph(r * .12, i % 2 ? M.marigold : M.marigold2, x + Math.cos(a) * r * .5, y + r * .42, z + Math.sin(a) * r * .5, g, 8); }
}
function plantSmall(g, x = 0, z = 0, y = 0, s = 1) {
  cyl(.45 * s, .35 * s, .9 * s, M.pot, x, y, z, g); cyl(.4 * s, .4 * s, .02, M.soil, x, y + .88 * s, z, g);
  for (let i = 0; i < 9; i++) { const a = i * .7, l = sph(.2 * s, i % 3 ? M.leaf : M.leaf3, x + Math.cos(a) * .25 * s, y + (1.4 + rnd() * .5) * s, z + Math.sin(a) * .25 * s, g, 8); l.scale.set(.55, 2.6, .25); l.rotation.set(Math.sin(a) * .6, 0, -Math.cos(a) * .6); }
}
function plantBig(g, h = 5.5) {
  cyl(.7, .55, 1.4, M.pot, 0, 0, 0, g); cyl(.64, .64, .02, M.soil, 0, 1.38, 0, g);
  cyl(.06, .08, h - 2, M.teakDark, 0, 1.4, 0, g);
  for (let i = 0; i < 8; i++) { const a = i * .8; const m = mk(new THREE.IcosahedronGeometry(.5 + rnd() * .3, 0), i % 2 ? M.leaf : M.leaf2, g, Math.cos(a) * (.3 + rnd() * .4), h - 1.6 + rnd() * 1.4, Math.sin(a) * (.3 + rnd() * .4)); m.scale.y = 1.25; }
}
function books(g, x, y, z, n = 6, along = 'x') {
  let o = 0; for (let i = 0; i < n; i++) { const t = .1 + rnd() * .1, hh = .65 + rnd() * .3; const b = box(along === 'x' ? t : .55, hh, along === 'x' ? .55 : t, bookMats[i % bookMats.length], along === 'x' ? x + o : x, y, along === 'x' ? z : z + o, g); o += t + .01; }
}
function sofa(g, len = 7, d = 3.1, body = M.ivory) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.22, .35, .22, M.teakDark, sx * (len / 2 - .3), 0, sz * (d / 2 - .3), g);
  box(len, .85, d, body, 0, .35, 0, g);
  box(len, 1.65, .6, body, 0, 1.2, -d / 2 + .3, g);
  for (const s of [-1, 1]) box(.5, 1.0, d, body, s * (len / 2 - .25), 1.2, 0, g);
  const n = 3, w = (len - 1) / n;
  for (let i = 0; i < n; i++) { const x = -len / 2 + .5 + w * (i + .5); box(w - .05, .42, d - .8, M.linen, x, 1.2, .3, g); const b = box(w - .1, 1.15, .45, M.linen, x, 1.55, -d / 2 + .85, g); b.rotation.x = -.12; }
  const p1 = box(1.15, 1.0, .32, M.mustard, -len / 2 + 1.2, 1.65, -d / 2 + 1.25, g); p1.rotation.set(-.2, 0, .15);
  const p2 = box(1.15, 1.0, .32, M.indigo, len / 2 - 1.2, 1.65, -d / 2 + 1.25, g); p2.rotation.set(-.2, 0, -.15);
  const p3 = box(1.0, .9, .3, M.rust, len / 2 - 2.0, 1.6, -d / 2 + 1.3, g); p3.rotation.set(-.2, 0, .1);
  const throwB = box(1.6, .05, d - .4, M.terracotta, -len / 2 + 1.3, 1.62, .25, g);
}
function coffeeTable(g) {
  box(4, .16, 2.2, M.teak, 0, 1.2, 0, g);
  for (const s of [-1, 1]) box(3.6, .012, .07, M.brass, 0, 1.36, s * .7, g);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.18, 1.2, .18, M.teakDark, sx * 1.75, 0, sz * .9, g);
  box(3.6, .08, 1.8, M.cane, 0, .35, 0, g);
  urli(g, .6, 1.36, 0, .42); books(g, -1.4, 1.36, -.2, 3, 'z');
}
function pouffe(g, mat = M.mustard) { cyl(.8, .8, 1.3, mat, 0, .05, 0, g, 28); cyl(.82, .82, .05, M.brassDull, 0, 0, 0, g, 28); }
function armchair(g, cushion = M.ivory, accent = M.teal) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.15, 1.05, .15, M.teak, sx * .9, 0, sz * .85, g);
  box(2.0, .2, 2.0, M.teak, 0, 1.0, 0, g); box(1.8, .06, 1.8, M.cane, 0, 1.2, 0, g);
  box(1.7, .3, 1.6, cushion, 0, 1.24, .12, g);
  const b = box(1.85, 1.9, .12, M.cane, 0, 1.3, -.92, g); b.rotation.x = -.18;
  for (const s of [-1, 1]) { box(.2, .1, 1.9, M.teak, s * .95, 2.05, 0, g); box(.12, .85, .12, M.teak, s * .95, 1.2, .8, g); }
  const p = box(1.0, .8, .26, accent, 0, 1.55, -.55, g); p.rotation.x = -.2;
}
function floorLamp(g) { cyl(.4, .45, .08, M.brass, 0, 0, 0, g); cyl(.04, .04, 5, M.brass, 0, .08, 0, g); cyl(.55, .7, .9, M.shade, 0, 4.7, 0, g, 24, true); sph(.12, M.bulb, 0, 5.0, 0, g, 10).castShadow = false; }
function tableLamp(g, x, y, z) { cyl(.18, .2, .1, M.brass, x, y, z, g); cyl(.035, .035, .9, M.brass, x, y + .1, z, g); cyl(.32, .42, .55, M.shade, x, y + .85, z, g, 20, true); sph(.08, M.bulb, x, y + 1.05, z, g, 8).castShadow = false; }
function tvUnit(g, len = 7) {
  box(len, 1.25, 1.3, M.teak, 0, .35, 0, g); box(len - .4, .35, 1.1, M.teakDark, 0, 0, -.05, g);
  const n = 3, w = len / n; for (let i = 0; i < n; i++) { const x = -len / 2 + w * (i + .5); box(w - .35, .85, .02, M.cane, x, .55, .66, g); box(.5, .04, .05, M.brass, x, 1.3, .68, g); }
  urli(g, len / 2 - 1, 1.6, 0, .4); plantSmall(g, -len / 2 + .7, 0, 1.6, .7); books(g, -.6, 1.6, .1, 4);
  const sl = new THREE.Group(); g.add(sl);
  box(len + .6, 9.3, .05, M.teakDark, 0, 0, -.72, sl);
  for (let x = -(len + .6) / 2 + .16; x < (len + .6) / 2; x += .33) box(.14, 9.3, .1, M.teak, x, 0, -.64, sl);
  box(4.4, 2.5, .12, M.screen, 0, 3.4, -.52, sl); box(4.5, 2.6, .08, M.black, 0, 3.35, -.6, sl);
  const strip = box(len + .6, .05, .05, M.lightPanel, 0, 9.25, -.55, sl); strip.castShadow = false;
  markCut(sl);
}
function jaaliScreen(g, w, h) {
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w - .3, h - .5), M.jaali.clone()); p.material.map = jaaliTex.clone(); p.material.map.repeat.set((w - .3) / 1.2, (h - .5) / 1.2); p.material.map.needsUpdate = true;
  p.position.set(0, (h - .5) / 2 + .35, 0); p.castShadow = true; g.add(p);
  box(w, .2, .25, M.teakDark, 0, 0, 0, g); box(w, .15, .25, M.teakDark, 0, h - .15, 0, g);
  for (const s of [-1, 1]) box(.15, h, .25, M.teakDark, s * (w / 2 - .075), 0, 0, g);
  for (let i = 1; i < 3; i++) box(.08, h - .35, .12, M.teakDark, -w / 2 + i * w / 3, .2, 0, g);
}
// Pooja: a full-height built-in corner mandir (NE corner, deity faces +z into the room).
// Reeded-glass shutter doors that glow, a backlit temple-motif lightbox, a niche grid of
// idols/bells inside, base storage drawers, and a built-in bench to sit for worship.
function pooja(g) {
  const W = 2.9, D = 1.35, H = 8.5, BZ = -D / 2;
  // translucent amber glass that glows but lets the shrine show through
  const reeded = new THREE.MeshStandardMaterial({ color: 0xd8a860, transparent: true, opacity: .22, roughness: .2, metalness: .1, side: THREE.DoubleSide, depthWrite: false, emissive: 0xffbf73, emissiveIntensity: .18 });
  const warmBack = new THREE.MeshStandardMaterial({ color: 0x4a2e15, roughness: .9, emissive: 0xffa83c, emissiveIntensity: .55 });

  // carcass: full-height teak box flush to the wall
  box(W + .2, H, D + .1, M.teakDark, 0, 0, 0, g);              // outer frame slab (back/sides read as cabinet)
  box(W, H - .1, D, M.teak, 0, .05, .04, g);                  // inner body face
  // hollow the usable volume visually with a darker recessed back
  box(W - .3, 4.0, .06, warmBack, 0, 2.7, BZ + .12, g);       // glowing back panel behind niches

  // ---- base: drawer bank (storage) ----
  box(W - .1, 2.2, D - .05, M.teak, 0, .1, .02, g);
  for (const dy of [.55, 1.45]) { box(W - .5, .72, .04, M.teakDark, 0, dy, D / 2 + .02, g); cyl(.05, .05, .12, M.brass, 0, dy + .36, D / 2 + .06, g, 10).rotation.z = Math.PI / 2; }
  box(W + .05, .12, D, M.granite, 0, 2.3, .02, g);            // worship counter top (at ~2.4)

  // ---- niche grid of small cubbies with idols + hanging bells ----
  const gx = [-1, 0, 1], gy = [2.95, 3.7, 4.45];
  for (const ix of gx) for (const iy of gy) {
    box(.74, .72, .02, M.teakDark, ix * .78, iy, BZ + .2, g);      // cubby back
    box(.78, .04, .34, M.teak, ix * .78, iy - .02, BZ + .34, g);   // shelf lip
    sph(.1, M.brass, ix * .78, iy + .3, BZ + .42, g, 10);         // small idol
    const by = iy + .55; cyl(.01, .01, .18, M.brass, ix * .78 + .28, by, BZ + .46, g, 6); cyl(.035, .09, .13, M.brass, ix * .78 + .28, by - .18, BZ + .46, g, 12, true); // bell
  }
  // mullions of the niche grid
  for (const ix of [-1.17, -.39, .39, 1.17]) box(.03, 2.3, .04, M.teakDark, ix, 3.7, BZ + .36, g);
  for (const iy of [2.58, 3.33, 4.08, 4.83]) box(2.4, .03, .04, M.teakDark, 0, iy, BZ + .36, g);

  // worship brass on the counter
  lampBrass(g, -W / 2 + .35, 2.42, .3); lampBrass(g, W / 2 - .35, 2.42, .3);
  cyl(.3, .3, .03, M.brass, 0, 2.43, .45, g); cyl(0, .03, .09, M.flame, 0, 2.52, .45, g, 6).castShadow = false;

  // ---- top lightbox: backlit temple motif (Namam/chakra-shankha), the 'temple' signal ----
  box(W + .15, 1.3, D + .05, M.teak, 0, 7.0, 0, g);           // lightbox housing
  mk(new THREE.PlaneGeometry(W - .2, 1.0), M.lightPanel, g, 0, 7.65, D / 2 + .01);  // glowing face
  // motif: central namam (U + red streak) flanked by chakra & shankha discs
  box(.1, .55, .02, M.brassDull, 0, 7.4, D / 2 + .03, g); box(.1, .55, .02, M.brassDull, -.14, 7.4, D / 2 + .03, g); box(.1, .55, .02, M.brassDull, .14, 7.4, D / 2 + .03, g);
  box(.05, .4, .02, M.rust, 0, 7.45, D / 2 + .04, g);
  for (const s of [-1, 1]) cyl(.22, .22, .02, M.brassDull, s * .85, 7.65, D / 2 + .03, g, 20);

  // ---- reeded-glass shutter doors (closed; glow passes through) ----
  for (const s of [-1, 1]) {
    box(W / 2 - .04, 4.5, .03, reeded, s * (W / 4), 2.45, D / 2 + .05, g);  // glass pane
    // vertical fluting: slim ribs across the pane for the reeded look
    for (let i = 0; i < 9; i++) { const rx = s * (W / 4) - (W / 4 - .07) + i * ((W / 2 - .14) / 8); cyl(.018, .018, 4.5, reeded, rx, 2.45, D / 2 + .07, g, 6); }
    box(W / 2 - .02, .06, .06, M.brass, s * (W / 4), 2.45, D / 2 + .07, g); box(W / 2 - .02, .06, .06, M.brass, s * (W / 4), 6.9, D / 2 + .07, g); // frame top/bottom
    box(.06, 4.5, .07, M.brass, s * (W / 2 - .07), 2.45, D / 2 + .07, g);   // outer stile
    box(.05, 4.5, .06, M.brass, s * .02, 2.45, D / 2 + .07, g);             // central meeting stile
    cyl(.02, .02, .5, M.brass, s * .1, 4.4, D / 2 + .1, g, 8);              // slim pull handle
  }

  // ---- built-in low bench to sit for worship (elders) ----
  // A slim teak bench just in front, seat ~1.25ft high; pulls out from under the counter line.
  box(W - .5, 1.25, 1.0, M.teak, 0, 0, D / 2 + .75, g);         // seat block
  box(W - .55, .07, .9, M.groove, 0, 1.25, D / 2 + .75, g);     // seat-top groove line
  for (const s of [-1, 1]) box(.13, 1.25, .13, M.teakDark, s * (W / 2 - .35), 0, D / 2 + 1.18, g); // front legs

  const pl = new THREE.PointLight(0xffc488, 6, 9, 2); pl.position.set(0, 4.0, BZ + .5); g.add(pl);   // interior shrine glow
  const pl2 = new THREE.PointLight(0xffd27a, 3, 5, 2); pl2.position.set(0, 7.6, .2); g.add(pl2);     // lightbox
}

// Option B — solid wood bifold shutters, stepped open shelves, worship counter,
// and a built-in low bench to sit for aarti (ref: the seated built-in).
function diningTable(g, L = 6, W = 3) {
  box(L, .18, W, M.teak, 0, 2.32, 0, g);
  for (const s of [-1, 1]) { box(.32, 2.32, W - .7, M.teakDark, s * (L / 2 - .8), 0, 0, g); box(.6, .12, W - .4, M.teakDark, s * (L / 2 - .8), 0, 0, g); }
  box(L - 1.6, .2, .3, M.teakDark, 0, .45, 0, g);
  box(L * .7, .012, .9, M.mustard, 0, 2.5, 0, g);
  urli(g, 0, 2.5, 0, .45); lampBrass(g, -1.5, 2.5, 0, .6); lampBrass(g, 1.5, 2.5, 0, .6);
}
function chair(g, cushion = M.indigo) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.13, 1.45, .13, M.teak, sx * .62, 0, sz * .62, g);
  box(1.45, .14, 1.45, M.teak, 0, 1.4, 0, g); box(1.3, .12, 1.3, cushion, 0, 1.54, .02, g);
  for (const s of [-1, 1]) box(.13, 1.75, .13, M.teak, s * .62, 1.54, -.66, g);
  box(1.2, .9, .05, M.cane, 0, 2.05, -.66, g); box(1.45, .12, .15, M.teak, 0, 3.15, -.66, g);
}
function sideboard(g, len, h, d) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.15, .4, .15, M.teakDark, sx * (len / 2 - .2), 0, sz * (d / 2 - .2), g);
  box(len, h - .4, d, M.teak, 0, .4, 0, g);
  const n = 3, w = len / n; for (let i = 0; i < n; i++) { const x = -len / 2 + w * (i + .5); box(w - .3, h - .85, .02, M.cane, x, .62, d / 2 + .006, g); sph(.05, M.brass, x + w / 2 - .3, 1.6, d / 2 + .04, g, 8); }
  urli(g, 0, h, 0, .45); lampBrass(g, -len / 2 + .5, h, 0, .9); plantSmall(g, len / 2 - .5, 0, h, .6);
}
function bed(g, W, L, duvet, accent, fabric = M.sand) {
  const fw = W + .3;
  box(fw - .3, .25, L - .3, M.teakDark, 0, 0, 0, g);
  box(fw, .75, L, M.teak, 0, .25, 0, g);
  box(W, .7, L - .2, M.linen, 0, 1.0, .1, g);
  box(W + .06, .12, L * .62, duvet, 0, 1.62, L / 2 - L * .31, g);
  box(W + .08, .16, .5, M.linen, 0, 1.64, -L / 2 + L * .38 + .25, g);
  box(W + .1, .14, 1.0, accent, 0, 1.72, L / 2 - .7, g);
  const pn = W > 5.5 ? 2 : 2; for (let i = 0; i < pn; i++) { const x = (i - (pn - 1) / 2) * (W / pn); const p = box(W / pn - .25, .42, 1.1, M.linen, x, 1.7, -L / 2 + .75, g); p.rotation.x = -.3; }
  const c = box(1.3, .95, .3, accent, 0, 1.75, -L / 2 + 1.45, g); c.rotation.x = -.35;
  box(fw + .4, 3.8, .3, M.teak, 0, 0, -L / 2 - .15, g);
  box(W, 2.0, .1, fabric, 0, 1.55, -L / 2 + .05, g);
  box(fw + .5, .1, .4, M.brassDull, 0, 3.8, -L / 2 - .15, g);
}
function sideTable(g, lamp = true) {
  box(1.4, 1.8, 1.3, M.teak, 0, 0, 0, g); box(1.3, .02, .02, M.groove, 0, 1.25, .66, g); sph(.05, M.brass, 0, 1.5, .68, g, 8);
  if (lamp) tableLamp(g, .1, 1.8, -.1);
}
function wardrobe(g, W, Ht = 8, D = 2, body = M.cream) {
  box(W, .3, D - .2, M.groove, 0, 0, -.1, g);
  box(W, Ht - .3, D, body, 0, .3, 0, g);
  const n = Math.max(2, Math.round(W / 1.8)), dw = W / n;
  for (let i = 1; i < n; i++) box(.03, Ht - .4, .02, M.groove, -W / 2 + i * dw, .35, D / 2 + .005, g);
  box(W - .02, .03, .02, M.groove, 0, Ht - 1.6, D / 2 + .005, g);
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + (i + .5) * dw;
    if (i % 2 === 0) box(dw - .5, 2.6, .02, M.cane, x, 3.6, D / 2 + .006, g);
    box(.05, 1.0, .06, M.brass, x + (i % 2 === 0 ? dw / 2 - .18 : -dw / 2 + .18), 2.9, D / 2 + .03, g);
  }
}
function desk(g, W, D) {
  box(W, .1, D, M.teak, 0, 2.4, 0, g); box(.1, 2.4, D, M.teak, -W / 2 + .05, 0, 0, g);
  box(1.3, 2.3, D - .1, M.cream, W / 2 - .7, 0, 0, g); for (let i = 0; i < 3; i++) { box(1.2, .02, .02, M.groove, W / 2 - .7, .75 + i * .6, D / 2 - .04, g); sph(.04, M.brass, W / 2 - .7, .5 + i * .6, D / 2, g, 8); }
  box(1.1, .04, .75, M.steel, -.4, 2.5, .15, g); const s = box(1.1, .72, .03, M.black, -.4, 2.52, -.25, g); s.rotation.x = -.18;
  tableLamp(g, -W / 2 + .45, 2.5, -.35); books(g, .4, 2.5, -.4, 5);
}
function shelves(g, W, n = 2) { for (let i = 0; i < n; i++) { box(W, .1, .8, M.teak, 0, 4.4 + i * 1.3, 0, g); books(g, -W / 2 + .3, 4.5 + i * 1.3, 0, 6 + i * 2); } markCut(g); }
function dresser(g, W, D) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.12, .35, .12, M.teakDark, sx * (W / 2 - .15), 0, sz * (D / 2 - .15), g);
  box(W, 2.3, D, M.teak, 0, .35, 0, g); for (let i = 1; i < 3; i++) box(W - .1, .02, .02, M.groove, 0, .35 + i * .77, D / 2 + .005, g);
  for (let i = 0; i < 3; i++) sph(.045, M.brass, 0, .72 + i * .77, D / 2 + .03, g, 8);
  const mg = new THREE.Group(); g.add(mg);
  box(W * .72 + .2, 3.2, .08, M.brassDull, 0, 3.1, -D / 2 + .06, mg); box(W * .72, 3.0, .03, M.mirror, 0, 3.2, -D / 2 + .12, mg);
  markCut(mg);
  for (let i = 0; i < 3; i++) cyl(.07, .07, .3 + i * .08, [M.blush, M.glass, M.brass][i], -.6 + i * .25, 2.65, .1, g, 10);
}
function roundTable(g, r = .9, h = 2.0) { cyl(r, r, .08, M.teak, 0, h - .08, 0, g, 32); cyl(.07, .09, h - .08, M.brass, 0, 0, 0, g, 12); cyl(.5, .55, .06, M.brass, 0, 0, 0, g, 24); cyl(.18, .14, .25, M.ceramic, .2, h, 0, g, 16); cyl(.08, .07, .2, M.ceramic, -.25, h, .2, g, 12); }
function swing(g) {
  box(4.6, .22, 1.9, M.teak, 0, 1.55, 0, g); box(4.3, .18, 1.6, M.mustard, 0, 1.77, 0, g);
  for (const s of [-1, 1]) { const b = cyl(.28, .28, 1.5, M.rust, s * 1.9, 1.95, 0, g, 16); b.rotation.x = Math.PI / 2; b.position.y = 2.23; }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const ch = cyl(.03, .03, H - 1.77, M.brass, sx * 2.1, 1.77, sz * .8, g, 6); sph(.07, M.brass, sx * 2.1, H - .08, sz * .8, g, 8); }
  for (let i = 0; i < 5; i++) sph(.05, M.brass, -2.2 + i * 1.1, 1.55, .97, g, 8);
}
function wc(g) {
  box(1.3, 1.25, .55, M.ceramic, 0, 1.1, -.75, g); box(.25, .03, .12, M.steel, 0, 2.35, -.75, g);
  const b = cyl(.6, .45, 1.15, M.ceramic, 0, 0, .05, g, 24); b.scale.z = 1.35;
  const s = cyl(.64, .64, .08, M.ceramic, 0, 1.15, .05, g, 24); s.scale.z = 1.35;
}
function vanity(g, W) {
  box(W, 1.1, 1.6, M.teak, 0, 1.7, 0, g); box(W + .05, .1, 1.7, M.marble, 0, 2.8, .02, g);
  const xs = W > 3 ? [-W / 4, W / 4] : [0];
  const mg = new THREE.Group(); g.add(mg);
  for (const x of xs) {
    cyl(.6, .45, .42, M.ceramic, x, 2.9, .1, g, 28);
    cyl(.04, .04, .6, M.brass, x, 2.9, -.6, g, 10); box(.06, .06, .45, M.brass, x, 3.45, -.4, g);
    const fr = mk(new THREE.TorusGeometry(.95, .06, 10, 40), M.brass, mg, x, 4.75, -.78);
    const mi = mk(new THREE.CylinderGeometry(.95, .95, .03, 40), M.mirror, mg, x, 4.75, -.8); mi.rotation.x = Math.PI / 2;
  }
  markCut(mg);
  box(.9, .3, .6, M.white, W / 2 - .6, 2.9, -.4, g);
}
function baseRun(g, len, opts = {}) {
  const D = opts.D || 2;
  box(len - .05, .3, D - .25, M.black, 0, 0, -.1, g);
  box(len, 2.55, D - .05, M.sageCab, 0, .3, -.02, g);
  const n = Math.max(1, Math.round(len / 1.6)), w = len / n;
  for (let i = 0; i < n; i++) { const x = -len / 2 + w * (i + .5); if (i > 0) box(.02, 2.45, .02, M.groove, -len / 2 + w * i, .35, D / 2 - .04, g);
    if (opts.drawers) for (let k = 0; k < 3; k++) { if (k) box(w - .1, .02, .02, M.groove, x, .3 + k * .85, D / 2 - .04, g); box(.55, .05, .06, M.brass, x, .3 + k * .85 + .65, D / 2 - .01, g); }
    else box(.55, .05, .06, M.brass, x, 2.55, D / 2 - .01, g); }
  if (opts.dw !== undefined) { box(1.95, 2.45, .04, M.steel, opts.dw, .35, D / 2 - .01, g); box(1.6, .06, .07, M.steelDark, opts.dw, 2.5, D / 2 + .03, g); }
  box(len + .05, .12, D + .05, M.granite, 0, 2.85, 0, g);
  if (opts.hob !== undefined) { const x = opts.hob; box(2.0, .03, 1.5, M.blackGlass, x, 2.97, .05, g); [[-.45, -.3], [.45, -.3], [-.45, .4], [.45, .4]].forEach(([a, b]) => mk(new THREE.TorusGeometry(.17, .03, 6, 20), M.steelDark, g, x + a, 3.02, b).rotation.x = Math.PI / 2); }
  if (opts.sink !== undefined) { const x = opts.sink; box(2.2, .02, 1.45, M.steel, x, 2.97, .05, g); box(1.9, .01, 1.15, M.steelDark, x, 2.99, .05, g); cyl(.05, .05, 1.0, M.steel, x, 2.97, -.65, g, 10); box(.07, .07, .6, M.steel, x, 3.92, -.4, g); }
  if (opts.jars) for (let i = 0; i < 3; i++) cyl(.17, .17, .45 + i * .08, [M.ceramic, M.brass, M.teakDark][i], opts.jars + i * .42, 2.97, -.6, g, 14);
}
function upper(g, len, D = 1.1, h = 2.4, y0 = 4.9) {
  const ug = new THREE.Group(); g.add(ug);
  box(len, h, D, M.cream, 0, y0, 0, ug);
  const n = Math.max(1, Math.round(len / 1.5)), w = len / n;
  for (let i = 0; i < n; i++) { if (i > 0) box(.02, h - .1, .02, M.groove, -len / 2 + w * i, y0 + .05, D / 2 + .005, ug); sph(.045, M.brass, -len / 2 + w * (i + .5) + w / 2 - .25, y0 + .3, D / 2 + .03, ug, 8); }
  if (h > 3) box(len - .02, .03, .02, M.groove, 0, y0 + 2.4, D / 2 + .005, ug);
  const led = box(len - .1, .03, .1, M.lightPanel, 0, y0 - .03, D / 2 - .2, ug); led.castShadow = false;
  markCut(ug);
}
function chimney(g) { const cg = new THREE.Group(); g.add(cg); box(2.6, .45, 1.7, M.steel, 0, 4.9, .1, cg); box(.9, H - 5.35, .7, M.steel, 0, 5.35, -.45, cg); markCut(cg); }
function fridge(g) { box(2.6, 6, 2.3, M.steel, 0, 0, 0, g); box(2.62, .025, .03, M.steelDark, 0, 4.0, 1.15, g); box(.06, 1.2, .08, M.steelDark, -1.05, 4.3, 1.2, g); box(.06, 1.8, .08, M.steelDark, -1.05, 1.9, 1.2, g); }
function washer(g) { box(2, 2.8, 2, M.white, 0, 0, 0, g); const r = mk(new THREE.TorusGeometry(.55, .08, 10, 32), M.steel, g, 0, 1.3, 1.02); const gl = mk(new THREE.CylinderGeometry(.55, .55, .02, 32), M.screen, g, 0, 1.3, 1.01); gl.rotation.x = Math.PI / 2; box(1.8, .3, .02, M.steelDark, 0, 2.35, 1.01, g); }
function utilitySink(g) { box(2.5, 2.6, 1.8, M.cream, 0, 0, 0, g); box(2.55, .1, 1.85, M.granite, 0, 2.6, 0, g); box(1.6, .02, 1.2, M.steel, 0, 2.7, .1, g); cyl(.05, .05, .9, M.steel, 0, 2.7, -.65, g, 10); box(.07, .07, .5, M.steel, 0, 3.55, -.42, g); box(2.4, .1, .9, M.teak, 0, 5.0, -.45, g); for (let i = 0; i < 4; i++) cyl(.15, .15, .55, [M.teal, M.white, M.mustard, M.rust][i], -.9 + i * .6, 5.1, -.45, g, 12); }
function shelfRack(g, w, d, h) { for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.06, h, .06, M.steelDark, sx * (w / 2 - .03), 0, sz * (d / 2 - .03), g); for (let i = 0; i < 5; i++) { box(w, .05, d, M.steel, 0, .3 + i * 1.35, 0, g); if (i < 4) for (let j = 0; j < 3; j++) box(.5 + rnd() * .2, .5 + rnd() * .4, .6, [M.white, M.terracotta, M.teal, M.sand][(i + j) % 4], -w / 2 + .45 + j * .8, .35 + i * 1.35, 0, g); } }
function curtains(o) {
  const thinX = (o.x1 - o.x0) < (o.z1 - o.z0), side = o.curtain;
  const a0 = thinX ? o.z0 : o.x0, a1 = thinX ? o.z1 : o.x1;
  const c = thinX ? (side > 0 ? o.x1 : o.x0) + side * .3 : (side > 0 ? o.z1 : o.z0) + side * .3;
  const cg = new THREE.Group(); CUR.add(cg); markCut(cg);
  const mat = new THREE.MeshStandardMaterial({ color: 0xefe3cc, roughness: .95, side: THREE.DoubleSide });
  const mkPanel = (from, to) => {
    const w = to - from, geo = new THREE.PlaneGeometry(w, 8.2, 24, 1), pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) / w * Math.PI * 7) * .09);
    geo.computeVertexNormals(); const m = new THREE.Mesh(geo, mat); m.castShadow = true;
    const mid = (from + to) / 2;
    if (thinX) { m.position.set(c, 4.5, mid); m.rotation.y = Math.PI / 2; } else m.position.set(mid, 4.5, c);
    cg.add(m);
  };
  const L = o.cl ?? 1.0; mkPanel(a0 - L, a0 + .25 + (1 - L)); mkPanel(a1 - .25, a1 + 1.0);
  const rod = mk(new THREE.CylinderGeometry(.035, .035, (a1 - a0) + 2.4, 8), M.brass, cg, thinX ? c : (a0 + a1) / 2, 8.7, thinX ? (a0 + a1) / 2 : c);
  if (thinX) rod.rotation.x = Math.PI / 2; else rod.rotation.z = Math.PI / 2;
}
function shoeBench(g, len) {
  box(len, 2.6, 1.3, M.teak, 0, .45, 0, g); box(len - .2, .45, 1.1, M.groove, 0, 0, -.05, g);
  const n = 2, w = len / n; for (let i = 0; i < n; i++) { const x = -len / 2 + w * (i + .5); box(w - .3, 2.1, .02, M.cane, x, .7, .66, g); box(.05, .6, .05, M.brass, x + (i ? -w / 2 + .2 : w / 2 - .2), 1.5, .68, g); }
  urli(g, -.6, 3.05, 0, .38); lampBrass(g, .9, 3.05, 0, .7);
}


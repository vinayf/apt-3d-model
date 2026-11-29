
/* ---------- geometry helpers ---------- */
function worldUV(geo, w, h, d, s) {
  const uv = geo.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; uv.setXY(k, uv.getX(k) * dims[f][0] / s, uv.getY(k) * dims[f][1] / s); }
  uv.needsUpdate = true; return geo;
}
let CUR = scene; // parent that helpers add to when none is given
function mk(geo, mat, p, x, y, z) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; (p || CUR).add(m); return m; }
function box(w, h, d, mat, x = 0, y = 0, z = 0, p) { return mk(new THREE.BoxGeometry(w, h, d), mat, p, x, y + h / 2, z); }
function cyl(rt, rb, h, mat, x = 0, y = 0, z = 0, p, seg = 24, open = false) { return mk(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), mat, p, x, y + h / 2, z); }
function sph(r, mat, x = 0, y = 0, z = 0, p, seg = 16) { return mk(new THREE.SphereGeometry(r, seg, Math.max(8, seg / 2)), mat, p, x, y, z); }
function G(x, z, rot = 0, y = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; CUR.add(g); return g; }
const markCut = (...os) => { os.forEach(o => o.userData.cut = true); return os[0]; };   // hidden when walls are cut away
const markCeil = (...os) => { os.forEach(o => o.userData.ceil = true); return os[0]; }; // hidden in dollhouse / edit
const RX = Math.PI / 2, LX = -Math.PI / 2, PZ = 0, NZ = Math.PI, D2R = Math.PI / 180;
function clearGroup(g) { while (g.children.length) { const c = g.children.pop(); c.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } }


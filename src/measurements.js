/* ============================================================
   MEASUREMENTS — the real-world size of every part of the house.
   ------------------------------------------------------------
   This is the ONE place Vinay edits site numbers. Units are MILLIMETRES.
   build.py reads this and it feeds the model (1 ft = 304.8 mm).

   HOW TO EDIT
   - Change only the `mm` number. Leave the key name alone (we both refer
     to it, e.g. "living.width", "master.headboardWall").
   - When you measure on site, overwrite the number and set status:'site'.
   - Put a short `note`, ideally pointing at a screenshot, e.g. 'img#2 arrow'.
   - Use `null` for anything not yet known — it stays a visible TODO.

   STATUS (how much to trust the number)
     'site'  = measured on site with a tape        → trust fully
     'plan'  = taken from the builder's floor plan  → trust, verify on site
     'guess' = my (Claude's) estimate              → likely off, measure this

   AXES (same as the model): x = right on plan, z = down the plan.
   Origin = top-left inside corner of the living room.
   ============================================================ */

export const MM_PER_FT = 304.8;
const ft = (mm) => mm == null ? null : +(mm / MM_PER_FT).toFixed(3);

// m(value, status, note) — one measurement.
const m = (mm, status = 'guess', note = '') => ({ mm, ft: ft(mm), status, note });

export const M = {

  // ---- CEILING / GLOBAL -------------------------------------------------
  global: {
    ceiling:     m(3048, 'guess', 'slab-to-slab clear height, H=10ft in model'),
    beamDrop:    m(null, 'guess', 'kitchen beam — how far it hangs below ceiling'),
    wallThick:   m(152, 'plan', 'internal wall thickness, T=0.5ft in model'),
  },

  // ---- LIVING & DINING --------------------------------------------------
  living: {
    width:       m(4267, 'plan', '14\'0" on plan — foyer wall to bed2 wall (x-span)'),
    depth:       m(6680, 'plan', '21\'11" on plan — balcony end to foyer (z-span)'),
    tvWall:      m(null, 'guess', 'img#2 red arrow — TV panel wall run, measure on site'),
    tvPanel:     m(null, 'guess', 'width of the fluted TV panel itself'),
    poojaCorner: m(1356, 'guess', 'pooja corner backdrop width (model: 4.45ft)'),
  },

  // ---- BALCONY ----------------------------------------------------------
  balcony: {
    width:       m(3277, 'plan', '10\'9" on plan (x-span)'),
    depth:       m(1753, 'plan', '5\'9" on plan (z-span)'),
    sliderWidth: m(2438, 'guess', 'living→balcony sliding door opening (model: 8ft)'),
  },

  // ---- FOYER ------------------------------------------------------------
  foyer: {
    width:       m(1524, 'plan', '5\'0" on plan — img#1 is near here (x-span)'),
    depth:       m(1727, 'plan', '5\'8" on plan (z-span)'),
    mainDoor:    m(1067, 'guess', 'main entrance door leaf width (model: 3.5ft)'),
  },

  // ---- KITCHEN (utility merged in) --------------------------------------
  kitchen: {
    width:       m(3353, 'plan', '11\'0" on plan (x-span)'),
    depth:       m(2743, 'plan', '9\'0" on plan (z-span)'),
    entrance:    m(1372, 'guess', 'open entry under the beam from dining (model: 4.5ft)'),
    passLedge:   m(1067, 'guess', 'pass-through / breakfast ledge width (model: 3.5ft)'),
    ledgeHeight: m(1067, 'guess', 'height of the 3\'6" half-wall under the ledge'),
    sinkRun:     m(null, 'guess', 'counter run with the sink'),
    hobRun:      m(null, 'guess', 'counter run with the hob'),
  },

  // ---- UTILITY / PANTRY -------------------------------------------------
  utility: {
    width:       m(1372, 'plan', '4\'6" on plan (x-span)'),
    depth:       m(2642, 'plan', '8\'8" on plan (z-span)'),
    washerBay:   m(null, 'guess', 'left washer bay width'),
    towerBay:    m(null, 'guess', 'right oven+microwave tower width'),
  },

  // ---- COMMON BATHROOM --------------------------------------------------
  ctoilet: {
    width:       m(2438, 'plan', '8\'0" on plan (x-span)'),
    depth:       m(1829, 'plan', '6\'0" on plan — model uses 5ft, check on site (z-span)'),
    door:        m(762, 'guess', 'door leaf width (model: ~2.8ft)'),
  },

  // ---- PASSAGE (between common areas & bed2/dress) ----------------------
  passage: {
    width:       m(null, 'guess', 'no plan label — measure (x-span)'),
    depth:       m(null, 'guess', 'no plan label — measure (z-span)'),
    arch:        m(null, 'guess', 'arch opening width into living'),
  },

  // ---- DRESS AREA -------------------------------------------------------
  dress: {
    width:       m(null, 'guess', 'no plan label — measure (x-span)'),
    depth:       m(null, 'guess', 'no plan label — measure (z-span)'),
  },

  // ---- BEDROOM 2 --------------------------------------------------------
  bed2: {
    width:       m(null, 'guess', 'no plan label — measure (x-span)'),
    depth:       m(null, 'guess', 'no plan label — measure (z-span)'),
    headboard:   m(null, 'guess', 'headboard wall run (wall code B2-2)'),
    window:      m(null, 'guess', 'window width'),
  },

  // ---- MASTER BEDROOM ---------------------------------------------------
  master: {
    width:        m(4572, 'plan', '15\'0" on plan (x-span)'),
    depth:        m(3658, 'plan', '12\'0" on plan (z-span)'),
    headboardWall:m(null, 'guess', 'headboard wall run (wall code MB-1)'),
    window:       m(1494, 'guess', 'window width (model: ~4.9ft)'),
    door:         m(732, 'guess', 'bedroom door leaf width (model: 2.4ft)'),
  },

  // ---- MASTER BATHROOM --------------------------------------------------
  mtoilet: {
    width:       m(2743, 'plan', '9\'0" on plan (x-span)'),
    depth:       m(1829, 'plan', '6\'0" on plan (z-span)'),
    door:        m(732, 'guess', 'door leaf width (model: 2.4ft)'),
  },

  // ---- GUEST BEDROOM ----------------------------------------------------
  guest: {
    width:       m(3962, 'plan', '13\'0" on plan — long side (x-span)'),
    depth:       m(3353, 'plan', '11\'0" on plan — short side (z-span)'),
    headboard:   m(null, 'guess', 'headboard wall run (wall code GB-4)'),
    window:      m(1554, 'guess', 'window width (model: ~5.1ft)'),
    door:        m(762, 'guess', 'bedroom door leaf width (model: 2.5ft)'),
  },

  // ---- GUEST BATHROOM ---------------------------------------------------
  gtoilet: {
    width:       m(1524, 'plan', '5\'0" on plan (x-span)'),
    depth:       m(2438, 'plan', '8\'0" on plan (z-span)'),
    door:        m(762, 'guess', 'door leaf width (model: 2.5ft)'),
    window:      m(488, 'guess', 'small high window (model: ~1.6ft)'),
  },

};

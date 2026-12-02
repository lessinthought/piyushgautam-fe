/**
 * Formations: the shapes the point field can take. Every formation owns a
 * position buffer (n × 3, local units, y up, roughly −1…1) and a size buffer
 * (n). Dynamic ones are recomputed every frame while they are on stage.
 */

export type Box = [number, number, number, number]; // x0, y0, x1, y1 — local units

export interface Formation {
  pos: Float32Array;
  size: Float32Array;
  /** Overall opacity of the field while this formation is on stage. */
  alpha: number;
  /** What the detection box calls it, and where the box sits. */
  label?: string;
  box?: Box;
  update?(t: number): void;
}

const TAU = Math.PI * 2;

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function alloc(n: number): Pick<Formation, "pos" | "size"> {
  return { pos: new Float32Array(n * 3), size: new Float32Array(n) };
}

/* ───────────────────────────── dust ───────────────────────────── */

/** Ambient scatter. Used behind text-heavy sections and as the cold start. */
export function dust(n: number): Formation {
  const r = rng(11);
  const f = alloc(n);
  const base = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    base[i * 4] = (r() * 2 - 1) * 2.6;
    base[i * 4 + 1] = (r() * 2 - 1) * 1.25;
    base[i * 4 + 2] = (r() * 2 - 1) * 0.9;
    base[i * 4 + 3] = r() * 100;
    f.size[i] = 0.3 + r() * r() * 0.9;
  }
  const update = (t: number) => {
    const p = f.pos;
    for (let i = 0; i < n; i++) {
      const s = base[i * 4 + 3];
      p[i * 3] = base[i * 4] + 0.07 * Math.sin(t * 0.21 + s);
      p[i * 3 + 1] = base[i * 4 + 1] + 0.07 * Math.cos(t * 0.17 + s * 1.3);
      p[i * 3 + 2] = base[i * 4 + 2];
    }
  };
  update(0);
  return { ...f, alpha: 0.5, update };
}

/* ───────────────────────────── trace ──────────────────────────── */

/**
 * The field at rest: an unlocked signal running along the foot of the
 * viewport. It sits behind the text-heavy sections, out of the way of reading.
 */
export function trace(n: number): Formation {
  const r = rng(17);
  const f = alloc(n);
  const x0 = new Float32Array(n), off = new Float32Array(n);
  const gauss = () => (r() + r() + r() + r() - 2) * 0.7;
  for (let i = 0; i < n; i++) {
    x0[i] = (r() * 2 - 1) * 2.75;
    const core = r() < 0.72;
    off[i] = gauss() * (core ? 0.011 : 0.075);
    f.size[i] = core ? 0.75 + r() * 0.35 : 0.45;
  }
  const update = (t: number) => {
    const p = f.pos;
    for (let i = 0; i < n; i++) {
      const x = x0[i];
      const env = 0.3 + 0.7 * Math.abs(Math.sin(x * 1.3 + t * 0.21));
      const y = env * (0.07 * Math.sin(x * 7 + t * 1.6) + 0.036 * Math.sin(x * 17 - t * 2.3) + 0.018 * Math.sin(x * 41 + t * 3.1));
      p[i * 3] = x; p[i * 3 + 1] = y + off[i]; p[i * 3 + 2] = off[i] * 2;
    }
  };
  update(0);
  return { ...f, alpha: 0.85, update };
}

/* ─────────────────────────── portrait ─────────────────────────── */

/** The baked photo (see scripts/bake-portrait.py): 6 bytes per point. */
export function portrait(n: number, bytes: Uint8Array): Formation {
  const f = alloc(n);
  const have = Math.floor(bytes.length / 6);
  for (let i = 0; i < n; i++) {
    const k = (i % have) * 6;
    f.pos[i * 3] = ((bytes[k] | (bytes[k + 1] << 8)) / 65535) * 2 - 1;
    f.pos[i * 3 + 1] = ((bytes[k + 2] | (bytes[k + 3] << 8)) / 65535) * 2 - 1 - 0.04;
    f.pos[i * 3 + 2] = ((bytes[k + 4] / 255) * 2 - 1) * 0.42;
    f.size[i] = 0.46 + (bytes[k + 5] / 255) * 0.8;
  }
  return { ...f, alpha: 1, label: "FACE", box: [-0.47, -0.58, 0.47, 0.84] };
}

/* ─────────────────────────── image target ─────────────────────── */

/**
 * A printed image target composed from basic geometric shapes, tilting in
 * space the way a tracked card does, with a scan line passing over it.
 */
export function target(n: number): Formation {
  const r = rng(23);
  const f = alloc(n);
  const kind = new Uint8Array(n);
  const u = new Float32Array(n);
  const v = new Float32Array(n);
  const flat = new Float32Array(n * 2);
  const keys: [number, number][] = [];
  for (let k = 0; k < 46; k++) keys.push([(r() * 2 - 1) * 0.74, (r() * 2 - 1) * 0.74]);
  for (let i = 0; i < n; i++) {
    const b = r();
    kind[i] = b < 0.2 ? 0 : b < 0.44 ? 1 : b < 0.64 ? 2 : b < 0.78 ? 3 : b < 0.86 ? 4 : 5;
    u[i] = r();
    v[i] = r();
  }
  const poly = (sides: number, rad: number, rot: number, t01: number, out: number[]) => {
    const e = t01 * sides;
    const k = Math.floor(e);
    const fr = e - k;
    const a0 = rot + (k / sides) * TAU;
    const a1 = rot + ((k + 1) / sides) * TAU;
    out[0] = (Math.cos(a0) * (1 - fr) + Math.cos(a1) * fr) * rad;
    out[1] = (Math.sin(a0) * (1 - fr) + Math.sin(a1) * fr) * rad;
  };
  const o = [0, 0];
  const update = (t: number) => {
    const ry = 0.5 * Math.sin(t * 0.42);
    const rx = 0.3 * Math.cos(t * 0.31) - 0.12;
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    const scan = ((t * 0.32) % 1) * 2.2 - 1.1;
    for (let i = 0; i < n; i++) {
      let x = 0, y = 0, s = 0.8;
      const jit = (v[i] - 0.5) * 0.012;
      switch (kind[i]) {
        case 0: // outer frame
          poly(4, 0.9 * Math.SQRT2, Math.PI / 4, u[i], o);
          x = o[0] + jit; y = o[1] + jit; s = 0.95; break;
        case 1: // circle
          x = Math.cos(u[i] * TAU + t * 0.12) * (0.66 + jit);
          y = Math.sin(u[i] * TAU + t * 0.12) * (0.66 + jit); break;
        case 2: // triangle, counter-rotating
          poly(3, 0.66, Math.PI / 2 - t * 0.18, u[i], o);
          x = o[0] + jit; y = o[1] + jit; break;
        case 3: // inner square
          poly(4, 0.3, t * 0.3, u[i], o);
          x = o[0] + jit; y = o[1] + jit; break;
        case 4: { // centre dot
          const a = u[i] * TAU, rad = Math.sqrt(v[i]) * 0.085;
          x = Math.cos(a) * rad; y = Math.sin(a) * rad; s = 1; break;
        }
        default: { // feature keypoints the recogniser locks onto
          const k = Math.floor(u[i] * keys.length);
          const a = v[i] * TAU, rad = ((u[i] * keys.length) % 1) * 0.022;
          x = keys[k][0] + Math.cos(a) * rad;
          y = keys[k][1] + Math.sin(a) * rad;
          s = 0.7 + 0.9 * Math.max(0, Math.sin(t * 1.6 + k * 2.4));
        }
      }
      flat[i * 2] = x; flat[i * 2 + 1] = y;
      const near = 1 - Math.min(1, Math.abs(y - scan) / 0.09);
      f.size[i] = s * (1 + near * near * 1.3);
      // tilt: yaw then pitch
      const x1 = x * cy, z1 = -x * sy;
      f.pos[i * 3] = x1;
      f.pos[i * 3 + 1] = y * cx - z1 * sx;
      f.pos[i * 3 + 2] = y * sx + z1 * cx;
    }
  };
  update(0);
  return { ...f, alpha: 1, label: "IMAGE TARGET", box: [-0.98, -0.98, 0.98, 0.98], update };
}

/* ───────────────────────────── dancer ─────────────────────────── */

type V3 = [number, number, number];
const J = {
  hip: 0, chest: 1, neck: 2, head: 3,
  shR: 4, shL: 5, elR: 6, elL: 7, wrR: 8, wrL: 9,
  hpR: 10, hpL: 11, knR: 12, knL: 13, anR: 14, anL: 15, toR: 16, toL: 17,
} as const;
const BONES: [number, number, number][] = [
  // from, to, radius
  [J.chest, J.neck, 0.04], [J.neck, J.head, 0.04],
  [J.shR, J.elR, 0.047], [J.shL, J.elL, 0.047],
  [J.elR, J.wrR, 0.038], [J.elL, J.wrL, 0.038],
  [J.hpR, J.knR, 0.072], [J.hpL, J.knL, 0.072],
  [J.knR, J.anR, 0.05], [J.knL, J.anL, 0.05],
  [J.anR, J.toR, 0.034], [J.anL, J.toL, 0.034],
  [J.shR, J.shL, 0.03], [J.hpR, J.hpL, 0.03], [J.hip, J.chest, 0.03],
];
const BONE_WEIGHT = [1, 0.6, 5, 5, 4.4, 4.4, 7.5, 7.5, 6.5, 6.5, 2, 2, 0, 0, 0];
const SKELETON_WEIGHT = [1, 1, 3, 3, 2.8, 2.8, 4.4, 4.4, 4.4, 4.4, 1, 1, 3.8, 2, 4.6];

/** A figure dancing: body as a point shell, pose skeleton drawn through it. */
export function dancer(n: number): Formation {
  const r = rng(37);
  const f = alloc(n);
  const j: V3[] = Array.from({ length: 18 }, () => [0, 0, 0] as V3);
  // per-particle assignment
  const kind = new Uint8Array(n); // 0 shell limb, 1 torso, 2 head, 3 skeleton line, 4 joint, 5 hand
  const ref = new Uint8Array(n);
  const a = new Float32Array(n);
  const b = new Float32Array(n);
  const c = new Float32Array(n);
  const pick = (w: number[]) => {
    let total = 0;
    for (const x of w) total += x;
    let x = r() * total;
    for (let k = 0; k < w.length; k++) { x -= w[k]; if (x <= 0) return k; }
    return w.length - 1;
  };
  for (let i = 0; i < n; i++) {
    const q = r();
    if (q < 0.4) { kind[i] = 0; ref[i] = pick(BONE_WEIGHT); a[i] = r(); b[i] = r() * TAU; c[i] = r() < 0.75 ? 1 : Math.sqrt(r()); f.size[i] = 0.5 + r() * 0.3; }
    else if (q < 0.6) { kind[i] = 1; a[i] = r(); b[i] = r(); c[i] = r() < 0.5 ? 1 : -1; f.size[i] = 0.5 + r() * 0.3; }
    else if (q < 0.7) { kind[i] = 2; a[i] = Math.acos(r() * 2 - 1); b[i] = r() * TAU; c[i] = r() < 0.8 ? 1 : Math.cbrt(r()); f.size[i] = 0.55 + r() * 0.3; }
    else if (q < 0.9) { kind[i] = 3; ref[i] = pick(SKELETON_WEIGHT); a[i] = r(); f.size[i] = 1.05; }
    else if (q < 0.975) { kind[i] = 4; ref[i] = Math.floor(r() * 16); a[i] = Math.acos(r() * 2 - 1); b[i] = r() * TAU; c[i] = Math.cbrt(r()); f.size[i] = 1.5; }
    else { kind[i] = 5; ref[i] = r() < 0.5 ? J.wrR : J.wrL; a[i] = Math.acos(r() * 2 - 1); b[i] = r() * TAU; c[i] = r(); f.size[i] = 0.6; }
  }
  const set = (k: number, x: number, y: number, z: number) => { j[k][0] = x; j[k][1] = y; j[k][2] = z; };
  const leg = (hp: number, kn: number, an: number, side: number) => {
    const H = j[hp], A = j[an];
    const dx = A[0] - H[0], dy = A[1] - H[1];
    const d = Math.min(Math.hypot(dx, dy), 0.86);
    const h = Math.sqrt(Math.max(0.44 * 0.44 - (d / 2) * (d / 2), 0));
    // bend outward and forward
    const nx = (-dy / (d || 1)) * side * -1, ny = (dx / (d || 1)) * side * -1;
    set(kn, (H[0] + A[0]) / 2 + nx * h * 0.45, (H[1] + A[1]) / 2 + ny * h * 0.45, h * 0.89);
  };
  const box: Box = [-0.7, -1, 0.7, 1];
  const update = (t: number) => {
    const w = t * 2.5;
    const sway = Math.sin(w / 2);
    const bounce = 0.5 - 0.5 * Math.cos(w);
    const tilt = -0.11 * sway + 0.05 * Math.sin(w / 4);
    const upx = (ang: number) => Math.sin(ang), upy = (ang: number) => Math.cos(ang);
    const hx = 0.1 * sway, hy = 0.0 - 0.06 * bounce;
    set(J.hip, hx, hy, 0);
    const chx = hx + 0.46 * upx(tilt), chy = hy + 0.46 * upy(tilt);
    set(J.chest, chx, chy, 0);
    set(J.neck, chx + 0.07 * upx(tilt * 1.2), chy + 0.07 * upy(tilt * 1.2), 0.01);
    const ht = tilt * 1.5 + 0.1 * Math.sin(w / 2 + 1);
    set(J.head, j[J.neck][0] + 0.14 * upx(ht), j[J.neck][1] + 0.14 * upy(ht), 0.03);
    const px = Math.cos(tilt), py = -Math.sin(tilt);
    set(J.shR, chx + 0.2 * px, chy + 0.2 * py - 0.02, 0);
    set(J.shL, chx - 0.2 * px, chy - 0.2 * py - 0.02, 0);
    set(J.hpR, hx + 0.105 * Math.cos(tilt * 0.5), hy - 0.105 * Math.sin(tilt * 0.5), 0);
    set(J.hpL, hx - 0.105 * Math.cos(tilt * 0.5), hy + 0.105 * Math.sin(tilt * 0.5), 0);
    // arms: angle from straight down, positive lifts outward
    const aR = 1.3 + 0.8 * Math.sin(w / 2);
    const aL = 1.3 + 0.8 * Math.sin(w / 2 + Math.PI);
    const fR = aR + 0.95 + 0.55 * Math.sin(w + 0.6);
    const fL = aL + 0.95 + 0.55 * Math.sin(w + 0.6 + Math.PI);
    set(J.elR, j[J.shR][0] + 0.27 * Math.sin(aR), j[J.shR][1] - 0.27 * Math.cos(aR), 0.07 * Math.sin(w / 2 + 1));
    set(J.elL, j[J.shL][0] - 0.27 * Math.sin(aL), j[J.shL][1] - 0.27 * Math.cos(aL), 0.07 * Math.sin(w / 2 + 4));
    set(J.wrR, j[J.elR][0] + 0.25 * Math.sin(fR), j[J.elR][1] - 0.25 * Math.cos(fR), 0.16 * Math.cos(w / 2));
    set(J.wrL, j[J.elL][0] - 0.25 * Math.sin(fL), j[J.elL][1] - 0.25 * Math.cos(fL), -0.16 * Math.cos(w / 2));
    // feet stay roughly planted; the unweighted one lifts
    const liftL = 0.09 * Math.pow(Math.max(0, sway), 2);
    const liftR = 0.09 * Math.pow(Math.max(0, -sway), 2);
    set(J.anR, 0.19 + 0.02 * sway, -0.86 + liftR, 0);
    set(J.anL, -0.19 + 0.02 * sway, -0.86 + liftL, 0);
    leg(J.hpR, J.knR, J.anR, 1);
    leg(J.hpL, J.knL, J.anL, -1);
    set(J.toR, j[J.anR][0] + 0.07, j[J.anR][1] - 0.05, 0.12);
    set(J.toL, j[J.anL][0] - 0.07, j[J.anL][1] - 0.05, 0.12);

    let x0 = 9, y0 = 9, x1 = -9, y1 = -9;
    for (let k = 0; k < 18; k++) {
      if (j[k][0] < x0) x0 = j[k][0];
      if (j[k][0] > x1) x1 = j[k][0];
      if (j[k][1] < y0) y0 = j[k][1];
      if (j[k][1] > y1) y1 = j[k][1];
    }
    box[0] = x0 - 0.12; box[1] = y0 - 0.08; box[2] = x1 + 0.12; box[3] = y1 + 0.2;

    const p = f.pos;
    const shR = j[J.shR], shL = j[J.shL], hpR = j[J.hpR], hpL = j[J.hpL];
    for (let i = 0; i < n; i++) {
      let x = 0, y = 0, z = 0;
      switch (kind[i]) {
        case 0: {
          const bone = BONES[ref[i]];
          const A = j[bone[0]], B = j[bone[1]];
          const u = a[i];
          const dx = B[0] - A[0], dy = B[1] - A[1];
          const len = Math.hypot(dx, dy) || 1;
          const rad = bone[2] * c[i] * (1 - 0.25 * u);
          x = A[0] + dx * u + (-dy / len) * Math.cos(b[i]) * rad;
          y = A[1] + dy * u + (dx / len) * Math.cos(b[i]) * rad;
          z = A[2] + (B[2] - A[2]) * u + Math.sin(b[i]) * rad;
          break;
        }
        case 1: {
          const u = a[i], v = b[i];
          // widen slightly beyond the joints so the torso has shoulders and a waist
          const widen = 1.12 - 0.22 * Math.sin(v * Math.PI);
          const tx = shL[0] + (shR[0] - shL[0]) * u, ty = shL[1] + (shR[1] - shL[1]) * u;
          const bx = hpL[0] + (hpR[0] - hpL[0]) * u, by = hpL[1] + (hpR[1] - hpL[1]) * u;
          const mx = (shL[0] + shR[0]) / 2 * (1 - v) + (hpL[0] + hpR[0]) / 2 * v;
          x = mx + (tx + (bx - tx) * v - mx) * widen * (1 + 0.25 * v);
          y = ty + (by - ty) * v + (v > 0.9 ? -0.04 * (v - 0.9) * 10 : 0);
          z = c[i] * 0.085 * Math.sqrt(Math.max(1 - Math.pow(u * 2 - 1, 2), 0));
          break;
        }
        case 2: {
          const H = j[J.head], rad = 0.118 * c[i];
          x = H[0] + Math.sin(a[i]) * Math.cos(b[i]) * rad * 0.86;
          y = H[1] + Math.cos(a[i]) * rad * 1.08;
          z = H[2] + Math.sin(a[i]) * Math.sin(b[i]) * rad;
          break;
        }
        case 3: {
          const bone = BONES[ref[i]];
          const A = j[bone[0]], B = j[bone[1]];
          x = A[0] + (B[0] - A[0]) * a[i];
          y = A[1] + (B[1] - A[1]) * a[i];
          z = A[2] + (B[2] - A[2]) * a[i];
          break;
        }
        default: {
          const P = j[ref[i]], rad = (kind[i] === 4 ? 0.021 : 0.036) * c[i];
          x = P[0] + Math.sin(a[i]) * Math.cos(b[i]) * rad;
          y = P[1] + Math.cos(a[i]) * rad;
          z = P[2] + Math.sin(a[i]) * Math.sin(b[i]) * rad;
        }
      }
      p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z;
    }
  };
  update(0);
  return { ...f, alpha: 1, label: "PERSON · POSE", box, update };
}

/* ───────────────────────────── agents ─────────────────────────── */

/** An orchestrator, six agents, their tools, and messages moving between them. */
export function graph(n: number): Formation {
  const r = rng(51);
  const f = alloc(n);
  const nodes: [number, number, number, number][] = [[0, 0, 0, 0.16]];
  for (let k = 0; k < 6; k++) {
    const th = (k / 6) * TAU + Math.PI / 6;
    nodes.push([Math.cos(th) * 0.66, Math.sin(th) * 0.66, 0.22 * Math.sin(k * 2.1), 0.085]);
  }
  for (let k = 0; k < 6; k++) {
    const th = (k / 6) * TAU + Math.PI / 6 + (k % 2 ? 0.34 : -0.34);
    nodes.push([Math.cos(th) * 1.0, Math.sin(th) * 1.0, 0.3 * Math.cos(k * 1.3), 0.036]);
  }
  const edges: [number, number][] = [];
  for (let k = 1; k <= 6; k++) edges.push([0, k]);
  for (let k = 1; k <= 6; k++) edges.push([k, (k % 6) + 1]);
  for (let k = 1; k <= 6; k++) edges.push([k, k + 6]);
  const kind = new Uint8Array(n);
  const ref = new Uint8Array(n);
  const a = new Float32Array(n), b = new Float32Array(n), c = new Float32Array(n);
  const local = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const q = r();
    if (q < 0.34) {
      kind[i] = 0;
      const pickN = r();
      ref[i] = pickN < 0.3 ? 0 : pickN < 0.9 ? 1 + Math.floor(r() * 6) : 7 + Math.floor(r() * 6);
      a[i] = Math.acos(r() * 2 - 1); b[i] = r() * TAU; c[i] = r() < 0.85 ? 1 : Math.cbrt(r());
      f.size[i] = 0.75;
    } else if (q < 0.72) {
      kind[i] = 1; ref[i] = Math.floor(r() * edges.length); a[i] = r(); b[i] = (r() - 0.5) * 0.01;
      f.size[i] = ref[i] < 6 ? 0.6 : 0.45;
    } else {
      kind[i] = 2; ref[i] = Math.floor(r() * 12);
      // three packets per edge, each a short run of points
      a[i] = Math.floor(r() * 3) / 3 + r() * 0.045; b[i] = 0.16 + (ref[i] % 5) * 0.035; c[i] = ref[i] % 2 ? 1 : -1;
      f.size[i] = 1.5;
    }
  }
  const update = (t: number) => {
    const spin = t * 0.07;
    const ry = 0.5 * Math.sin(t * 0.23), rx = 0.32;
    const cs = Math.cos(spin), sn = Math.sin(spin);
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    for (let i = 0; i < n; i++) {
      let x = 0, y = 0, z = 0;
      if (kind[i] === 0) {
        const N = nodes[ref[i]];
        const rad = N[3] * c[i] * (1 + 0.06 * Math.sin(t * 1.4 + ref[i]));
        x = N[0] + Math.sin(a[i]) * Math.cos(b[i]) * rad;
        y = N[1] + Math.cos(a[i]) * rad;
        z = N[2] + Math.sin(a[i]) * Math.sin(b[i]) * rad;
      } else {
        const E = edges[ref[i]];
        const A = nodes[E[0]], B = nodes[E[1]];
        let u = a[i];
        if (kind[i] === 2) { u = (a[i] + t * b[i] * c[i]) % 1; if (u < 0) u += 1; }
        const off = kind[i] === 1 ? b[i] : 0;
        x = A[0] + (B[0] - A[0]) * u + off;
        y = A[1] + (B[1] - A[1]) * u - off;
        z = A[2] + (B[2] - A[2]) * u;
      }
      const xr = x * cs - y * sn, yr = x * sn + y * cs;
      const x1 = xr * cy + z * sy, z1 = -xr * sy + z * cy;
      local[i * 3] = x1;
      f.pos[i * 3] = x1;
      f.pos[i * 3 + 1] = yr * cx - z1 * sx;
      f.pos[i * 3 + 2] = yr * sx + z1 * cx;
    }
  };
  update(0);
  return { ...f, alpha: 1, label: "AGENTS · 13 NODES", box: [-1.08, -1.08, 1.08, 1.08], update };
}

/* ───────────────────────────── ranking ────────────────────────── */

/** A scored, sorted list. The first five rows are the shortlist. */
export function rank(n: number): Formation {
  const r = rng(67);
  const f = alloc(n);
  const ROWS = 13, TOP = 5, STEP = 0.142, X0 = -0.82;
  const yOf = (k: number) => 0.86 - k * STEP - (k >= TOP ? 0.06 : 0);
  const baseLen = (k: number) => 1.72 * Math.pow(0.89, k) * (1 - 0.012 * k);
  const weights: number[] = [];
  for (let k = 0; k < ROWS; k++) weights.push(baseLen(k) * (k < TOP ? 2.1 : 0.55));
  const total = weights.reduce((s, x) => s + x, 0);
  const kind = new Uint8Array(n), row = new Uint8Array(n);
  const a = new Float32Array(n), b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const q = r();
    if (q < 0.06) { kind[i] = 1; row[i] = Math.floor(r() * ROWS); a[i] = r(); b[i] = r(); f.size[i] = row[i] < TOP ? 1 : 0.5; }
    else if (q < 0.085) { kind[i] = 2; a[i] = r(); f.size[i] = 0.55; }
    else {
      let x = r() * total, k = 0;
      for (; k < ROWS - 1; k++) { x -= weights[k]; if (x <= 0) break; }
      row[i] = k; a[i] = r(); b[i] = r();
      f.size[i] = k < TOP ? 0.95 + r() * 0.3 : 0.5;
    }
  }
  const update = (t: number) => {
    for (let i = 0; i < n; i++) {
      let x = 0, y = 0, z = 0;
      if (kind[i] === 1) {
        const k = row[i];
        x = X0 - 0.15 + (a[i] - 0.5) * 0.05; y = yOf(k) + (b[i] - 0.5) * 0.05;
      } else if (kind[i] === 2) {
        // the cut line under the shortlist, dashed
        const u = Math.floor(a[i] * 30) / 30 + ((a[i] * 30) % 1) * 0.018;
        x = X0 - 0.18 + u * 1.95; y = (yOf(TOP - 1) + yOf(TOP)) / 2;
      } else {
        const k = row[i];
        const len = baseLen(k) * (0.955 + 0.045 * Math.sin(t * 0.9 + k * 1.7));
        let u = (a[i] + t * 0.012 * (k % 2 ? 1 : -1)) % 1; if (u < 0) u += 1;
        const th = k < TOP ? 0.056 : 0.03;
        x = X0 + u * len; y = yOf(k) + (b[i] - 0.5) * th;
        z = (b[i] - 0.5) * 0.04 + (k < TOP ? 0.1 : -0.08);
      }
      f.pos[i * 3] = x - 0.02; f.pos[i * 3 + 1] = y - 0.03; f.pos[i * 3 + 2] = z;
    }
  };
  update(0);
  return {
    ...f, alpha: 1, label: "SHORTLIST · TOP 5",
    box: [X0 - 0.24, yOf(TOP - 1) - 0.09, 1.0, yOf(0) + 0.06], update,
  };
}

/* ───────────────────────────── gyroscope ──────────────────────── */

/** Three rings turning on different axes. The contact section. */
export function ring(n: number): Formation {
  const r = rng(83);
  const f = alloc(n);
  const which = new Uint8Array(n);
  const a = new Float32Array(n), b = new Float32Array(n), c = new Float32Array(n), s = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const q = r();
    which[i] = q < 0.5 ? 0 : q < 0.82 ? 1 : 2;
    a[i] = r() * TAU;
    const g = (r() + r() + r() - 1.5) * 0.7;
    b[i] = g * 0.05; c[i] = (r() + r() - 1) * 0.035; s[i] = 0.4 + r();
    f.size[i] = 0.45 + r() * 0.75;
  }
  const R = [0.9, 0.62, 0.34];
  const update = (t: number) => {
    for (let i = 0; i < n; i++) {
      const w = which[i];
      const th = a[i] + t * (0.05 + 0.03 * s[i]) * (w === 1 ? -1.4 : 1);
      const rad = R[w] + b[i];
      const x = Math.cos(th) * rad, y = Math.sin(th) * rad, z = c[i];
      // each ring gets its own slowly precessing axis
      const ax = (w === 0 ? 1.12 : w === 1 ? -0.6 : 0.3) + 0.18 * Math.sin(t * 0.21 + w * 2);
      const ay = (w === 0 ? 0.2 : w === 1 ? 0.9 : -1.2) + t * 0.05 * (w + 1);
      const y1 = y * Math.cos(ax) - z * Math.sin(ax), z1 = y * Math.sin(ax) + z * Math.cos(ax);
      f.pos[i * 3] = x * Math.cos(ay) + z1 * Math.sin(ay);
      f.pos[i * 3 + 1] = y1;
      f.pos[i * 3 + 2] = -x * Math.sin(ay) + z1 * Math.cos(ay);
    }
  };
  update(0);
  return { ...f, alpha: 0.9, update };
}

/* ───────────────────────────── glyphs ─────────────────────────── */

/** Text set as a dot matrix: the points sit on a grid inside the letterforms. */
export function glyph(n: number, text: string, fontFamily: string): Formation {
  const r = rng(97 + text.length * 13 + text.charCodeAt(0));
  const f = alloc(n);
  const W = 640, H = 400;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  const cells: [number, number][] = [];
  if (ctx) {
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    let px = 380;
    ctx.font = `600 ${px}px ${fontFamily}`;
    const wide = ctx.measureText(text).width;
    if (wide > W * 0.94) { px = Math.floor((px * W * 0.94) / wide); ctx.font = `600 ${px}px ${fontFamily}`; }
    const m = ctx.measureText(text);
    const asc = m.actualBoundingBoxAscent || px * 0.72, desc = m.actualBoundingBoxDescent || 0;
    ctx.fillText(text, W / 2, H / 2 + (asc - desc) / 2);
    const data = ctx.getImageData(0, 0, W, H).data;
    let filled = 0;
    for (let k = 0; k < W * H; k++) if (data[k * 4] > 127) filled++;
    // choose a grid pitch that yields ~1/3 as many cells as points, so each dot is a tight cluster
    const pitch = Math.max(3, Math.sqrt(filled / Math.max(n / 3.2, 1)));
    for (let y = pitch / 2; y < H; y += pitch)
      for (let x = pitch / 2; x < W; x += pitch)
        if (data[(Math.floor(y) * W + Math.floor(x)) * 4] > 127) cells.push([x, y]);
  }
  const unit = 2 / H; // glyph height spans roughly −1…1
  for (let i = 0; i < n; i++) {
    if (!cells.length) { f.pos[i * 3] = (r() - 0.5) * 2; f.pos[i * 3 + 1] = (r() - 0.5) * 2; f.size[i] = 0.5; continue; }
    const cell = cells[i < cells.length ? i : Math.floor(r() * cells.length)];
    const jit = i < cells.length ? 0 : 0.0045;
    const ang = r() * TAU;
    f.pos[i * 3] = (cell[0] - W / 2) * unit + Math.cos(ang) * jit * r();
    f.pos[i * 3 + 1] = -(cell[1] - H / 2) * unit + Math.sin(ang) * jit * r();
    f.pos[i * 3 + 2] = (r() - 0.5) * 0.04;
    f.size[i] = i < cells.length ? 1.2 : 0.7;
  }
  return { ...f, alpha: 1 };
}

import { dancer, dust, glyph, graph, portrait, rank, ring, target, trace, type Formation } from "./formations";

/**
 * One set of points, simulated on the CPU and drawn with a single WebGL
 * program. The stage (which two formations, and how far between them) is set
 * from outside every frame; the points chase their targets with a little lag
 * and drift, so a scroll scrubs the morph rather than triggering it.
 */

export type Layout = { cx: number; cy: number; scale: number };
export type Stage = { a: string; b: string; mix: number } & Layout;
export type BoxOut = { x: number; y: number; w: number; h: number; label: string; lock: number };

const VERT = `
attribute vec3 a_pos;
attribute float a_size;
attribute float a_seed;
uniform vec2 u_res;
uniform vec2 u_center;
uniform float u_scale;
uniform vec2 u_rot;
uniform float u_point;
uniform float u_time;
uniform float u_alpha;
varying float v_alpha;
void main() {
  vec3 p = a_pos;
  p.xy += 0.0035 * vec2(sin(u_time * 1.7 + a_seed * 51.0), cos(u_time * 1.3 + a_seed * 83.0));
  float cy = cos(u_rot.x), sy = sin(u_rot.x);
  p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
  float cx = cos(u_rot.y), sx = sin(u_rot.y);
  p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
  float persp = 1.0 / (1.0 - p.z * 0.3);
  vec2 px = u_center + vec2(p.x, -p.y) * u_scale * persp;
  vec2 clip = px / u_res * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  float s = a_size * u_point * persp;
  // below ~1px a point cannot get smaller, so it gets fainter instead
  v_alpha = u_alpha * clamp(0.62 + p.z * 0.9, 0.3, 1.0) * min(1.0, s * s * 0.9 + 0.1);
  gl_PointSize = max(s, 1.0);
}`;

const FRAG = `
precision mediump float;
varying float v_alpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.28, d) * v_alpha;
  gl_FragColor = vec4(a, a, a, a);
}`;

const STAGGER = 0.85;

export class FieldEngine {
  readonly n: number;
  stage: Stage = { a: "dust", b: "dust", mix: 0, cx: 0, cy: 0, scale: 100 };
  override: ({ id: string } & Layout) | null = null;
  reduced = false;
  fps = 60;

  private gl: WebGLRenderingContext;
  private prog: WebGLProgram;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private posBuf: WebGLBuffer;
  private sizeBuf: WebGLBuffer;
  private cur: Float32Array;
  private curSize: Float32Array;
  private seed: Float32Array;
  private kick: Float32Array;
  private kicked = 0;
  private forms = new Map<string, Formation>();
  private fontFamily = "sans-serif";
  private lay: Layout = { cx: 0, cy: 0, scale: 100 };
  private layInit = false;
  private ow = 0;
  private lastOverride: string | null = null;
  private pointer = { x: -9999, y: -9999, active: false };
  private rot = { x: 0, y: 0 };
  private alpha = 0;
  private last = 0;
  private t = 0;
  private dpr = 1;
  private w = 0;
  private h = 0;
  private boxState: BoxOut = { x: 0, y: 0, w: 0, h: 0, label: "", lock: 0 };
  private fpsAcc = 0;
  private fpsFrames = 0;

  constructor(private canvas: HTMLCanvasElement, count: number) {
    this.n = count;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "high-performance" });
    if (!gl) throw new Error("WebGL unavailable");
    this.gl = gl;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || "link");
    this.prog = prog;
    gl.useProgram(prog);
    for (const name of ["u_res", "u_center", "u_scale", "u_rot", "u_point", "u_time", "u_alpha"])
      this.u[name] = gl.getUniformLocation(prog, name);

    const n = this.n;
    this.cur = new Float32Array(n * 3);
    this.curSize = new Float32Array(n);
    this.seed = new Float32Array(n);
    this.kick = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) this.seed[i] = Math.random();

    this.forms.set("dust", dust(n));
    const d = this.forms.get("dust")!;
    this.cur.set(d.pos);
    // start wider than the stage so the first formation is gathered, not revealed
    for (let i = 0; i < n * 3; i++) this.cur[i] *= 1.6;

    const bind = (name: string, size: number, data: Float32Array, usage: number) => {
      const buf = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, usage);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      return buf;
    };
    this.posBuf = bind("a_pos", 3, this.cur, gl.DYNAMIC_DRAW);
    this.sizeBuf = bind("a_size", 1, this.curSize, gl.DYNAMIC_DRAW);
    bind("a_seed", 1, this.seed, gl.STATIC_DRAW);

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);
    this.resize();
  }

  setFont(family: string) { this.fontFamily = family; }

  setPortrait(id: "portrait" | "portrait-light", bytes: Uint8Array) { this.forms.set(id, portrait(this.n, bytes)); }

  /** A shove outward from a point on screen; the field recovers on its own. */
  impulse(x: number, y: number) {
    if (this.reduced) return;
    const { cx, cy, scale } = this.lay;
    const lx = (x - cx) / scale, ly = -(y - cy) / scale;
    const cur = this.cur, k = this.kick;
    for (let i = 0; i < this.n; i++) {
      const dx = cur[i * 3] - lx, dy = cur[i * 3 + 1] - ly;
      const d2 = dx * dx + dy * dy + 0.004;
      const f = 0.2 / (d2 + 0.12) * (0.6 + this.seed[i] * 0.8);
      const d = Math.sqrt(d2);
      k[i * 3] += (dx / d) * f; k[i * 3 + 1] += (dy / d) * f; k[i * 3 + 2] += (this.seed[i] - 0.5) * f * 1.6;
    }
    this.kicked = 1;
  }

  /** Glyphs drawn before the display font loaded used a fallback face. */
  clearGlyphs() {
    for (const key of [...this.forms.keys()]) if (key.startsWith("glyph:")) this.forms.delete(key);
  }

  private form(id: string): Formation {
    let f = this.forms.get(id);
    if (f) return f;
    const n = this.n;
    if (id === "target") f = target(n);
    else if (id === "dancer") f = dancer(n);
    else if (id === "graph") f = graph(n);
    else if (id === "rank") f = rank(n);
    else if (id === "ring") f = ring(n);
    else if (id === "trace") f = trace(n);
    else if (id.startsWith("glyph:")) f = glyph(n, id.slice(6), this.fontFamily);
    else if (id === "portrait-light") return this.forms.get("portrait") || this.forms.get("dust")!;
    else return this.forms.get("dust")!; // unknown, or the portrait has not arrived yet
    this.forms.set(id, f);
    return f;
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (w === this.w && h === this.h && dpr === this.dpr) return;
    this.w = w; this.h = h; this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  setPointer(x: number, y: number, active: boolean) {
    this.pointer.x = x; this.pointer.y = y; this.pointer.active = active;
  }

  get box(): BoxOut { return this.boxState; }

  frame(now: number) {
    const gl = this.gl;
    const dtRaw = this.last ? (now - this.last) / 1000 : 1 / 60;
    this.last = now;
    const dt = Math.min(dtRaw, 0.05);
    this.fpsAcc += dtRaw; this.fpsFrames++;
    if (this.fpsAcc > 0.5) { this.fps = Math.round(this.fpsFrames / this.fpsAcc); this.fpsAcc = 0; this.fpsFrames = 0; }
    if (!this.reduced) this.t += dt; else this.t = 2.4;
    const t = this.t;
    const n = this.n;
    const { stage } = this;

    const A = this.form(stage.a);
    const B = this.form(stage.b);
    const mix = stage.mix;
    if (mix < 1) A.update?.(t);
    if (mix > 0 && B !== A) B.update?.(t);

    // hover / route override, eased in and out over time rather than scroll
    if (this.override) this.lastOverride = this.override.id;
    const goal = this.override ? 1 : 0;
    this.ow += (goal - this.ow) * (this.reduced ? 1 : 1 - Math.exp(-dt * 3.2));
    if (this.ow < 0.002 && !this.override) { this.ow = 0; this.lastOverride = null; }
    const O = this.lastOverride ? this.form(this.lastOverride) : null;
    const ow = O ? this.ow : 0;
    if (O && ow > 0) O.update?.(t);

    // layout
    let tcx = stage.cx, tcy = stage.cy, tsc = stage.scale;
    if (this.override && ow > 0) {
      const k = ow * ow * (3 - 2 * ow);
      tcx += (this.override.cx - tcx) * k; tcy += (this.override.cy - tcy) * k; tsc += (this.override.scale - tsc) * k;
    }
    const le = !this.layInit || this.reduced ? 1 : 1 - Math.exp(-dt * 7);
    this.layInit = true;
    this.lay.cx += (tcx - this.lay.cx) * le;
    this.lay.cy += (tcy - this.lay.cy) * le;
    this.lay.scale += (tsc - this.lay.scale) * le;
    const { cx, cy, scale } = this.lay;

    // pointer in local units
    const plx = (this.pointer.x - cx) / scale;
    const ply = -(this.pointer.y - cy) / scale;
    const repel = this.pointer.active && !this.reduced;
    const R = 0.16, R2 = R * R;

    const ease = this.reduced ? 1 : 1 - Math.exp(-dt * 6.5);
    const cur = this.cur, cs = this.curSize, seed = this.seed;
    const ap = A.pos, bp = B.pos, as = A.size, bs = B.size;
    const op = O ? O.pos : ap, os = O ? O.size : as;
    const m0 = mix * (1 + STAGGER), o0 = ow * (1 + STAGGER);
    const stir = this.reduced ? 0 : 0.26;
    const kick = this.kick, kicking = this.kicked > 0.003;
    const kdecay = Math.exp(-dt * 2.6);
    if (kicking) this.kicked *= kdecay;
    for (let i = 0; i < n; i++) {
      const s = seed[i];
      let m = m0 - s * STAGGER;
      m = m < 0 ? 0 : m > 1 ? 1 : m;
      m = m * m * (3 - 2 * m);
      const i3 = i * 3;
      let tx = ap[i3] + (bp[i3] - ap[i3]) * m;
      let ty = ap[i3 + 1] + (bp[i3 + 1] - ap[i3 + 1]) * m;
      let tz = ap[i3 + 2] + (bp[i3 + 2] - ap[i3 + 2]) * m;
      let ts = as[i] + (bs[i] - as[i]) * m;
      let transit = 4 * m * (1 - m);
      if (ow > 0) {
        let o = o0 - (1 - s) * STAGGER;
        o = o < 0 ? 0 : o > 1 ? 1 : o;
        o = o * o * (3 - 2 * o);
        tx += (op[i3] - tx) * o; ty += (op[i3 + 1] - ty) * o; tz += (op[i3 + 2] - tz) * o;
        ts += (os[i] - ts) * o;
        transit = Math.max(transit, 4 * o * (1 - o));
      }
      if (transit > 0.001) {
        const k = transit * stir;
        tx += k * Math.sin(s * 40 + t * 0.9);
        ty += k * Math.cos(s * 71 + t * 0.7);
        tz += k * Math.sin(s * 13 + t * 1.1);
      }
      if (repel) {
        const dx = cur[i3] - plx, dy = cur[i3 + 1] - ply;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > 1e-6) {
          const d = Math.sqrt(d2), f = (1 - d / R);
          const push = f * f * 0.11;
          tx += (dx / d) * push; ty += (dy / d) * push; tz += push * 0.6;
        }
      }
      if (kicking) {
        tx += kick[i3]; ty += kick[i3 + 1]; tz += kick[i3 + 2];
        kick[i3] *= kdecay; kick[i3 + 1] *= kdecay; kick[i3 + 2] *= kdecay;
      }
      cur[i3] += (tx - cur[i3]) * ease;
      cur[i3 + 1] += (ty - cur[i3 + 1]) * ease;
      cur[i3 + 2] += (tz - cur[i3 + 2]) * ease;
      cs[i] += (ts - cs[i]) * ease;
    }

    // parallax from the pointer
    const tx = this.pointer.active && !this.reduced ? ((this.pointer.x / this.w) * 2 - 1) * 0.3 : 0;
    const ty = this.pointer.active && !this.reduced ? ((this.pointer.y / this.h) * 2 - 1) * 0.16 : 0;
    const re = 1 - Math.exp(-dt * 3);
    this.rot.x += (tx - this.rot.x) * re;
    this.rot.y += (ty - this.rot.y) * re;

    let alpha = A.alpha + (B.alpha - A.alpha) * mix;
    if (O) alpha += (O.alpha - alpha) * ow;
    this.alpha += (alpha - this.alpha) * (this.reduced ? 1 : 1 - Math.exp(-dt * 4));

    this.resize();
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(this.u.u_res, this.w, this.h);
    gl.uniform2f(this.u.u_center, cx, cy);
    gl.uniform1f(this.u.u_scale, scale);
    gl.uniform2f(this.u.u_rot, this.rot.x, this.rot.y);
    // points scale gently with the formation, so a small stage is not a blob
    gl.uniform1f(this.u.u_point, this.dpr * 2.5 * Math.min(1.25, Math.max(0.62, scale / 330)));
    gl.uniform1f(this.u.u_time, this.reduced ? 0 : t);
    gl.uniform1f(this.u.u_alpha, this.alpha);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, cur);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.sizeBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, cs);
    gl.drawArrays(gl.POINTS, 0, n);

    // detection box: only once the field has settled on something nameable
    const settled = ow > 0.02 || this.kicked > 0.25 ? null : mix < 0.04 ? A : mix > 0.96 ? B : null;
    const bx = this.boxState;
    if (settled && settled.box && settled.label) {
      const b = settled.box;
      const x = cx + b[0] * scale, y = cy - b[3] * scale;
      const w = (b[2] - b[0]) * scale, h = (b[3] - b[1]) * scale;
      const fresh = bx.label !== settled.label || bx.lock < 0.05;
      const k = fresh || this.reduced ? 1 : 1 - Math.exp(-dt * 10);
      bx.x += (x - bx.x) * k; bx.y += (y - bx.y) * k; bx.w += (w - bx.w) * k; bx.h += (h - bx.h) * k;
      bx.label = settled.label;
      bx.lock = Math.min(1, bx.lock + dt * 1.6);
    } else {
      bx.lock = Math.max(0, bx.lock - dt * 6);
    }
  }

  destroy() {
    const ext = this.gl.getExtension("WEBGL_lose_context");
    ext?.loseContext();
  }
}

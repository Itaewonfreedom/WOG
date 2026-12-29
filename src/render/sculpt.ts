import * as THREE from 'three';
import { addOutline, toonMat } from './voxel';

// Sculpted figure parts for the dot renderer: bodies are lofts (stacked cross-sections) instead of
// boxes, painted with small procedural pixel textures, and cloth that drapes over the legs.

/** One cross-section: height, half-width (x), half-depth (z), and optionally its centre (x, z). */
export type Ring = [y: number, rx: number, rz: number, x?: number, z?: number];

export interface LoftOpts {
  seg?: number;
  /** Superellipse exponent of the sections: 1 diamond, 2 ellipse, 4 rounded box. */
  n?: number;
  /** Leave the ends open (default: both closed). */
  openTop?: boolean;
  openBottom?: boolean;
  /** Half-angle (rad) cut out of the front of each ring (hoods, neck guards, plates). */
  gap?: number[];
}

const pw = (v: number, e: number) => Math.sign(v) * Math.pow(Math.abs(v), e);

/**
 * Skin over a stack of rings. u runs once around the body with the FRONT (+z) at u = 0.5 and the
 * character's left (+x) at u > 0.5; v = 0 at the first ring, 1 at the last (by height).
 */
export function loft(rings: Ring[], o: LoftOpts = {}): THREE.BufferGeometry {
  const seg = o.seg ?? 12;
  const e = 2 / (o.n ?? 2);
  const R = rings.length;
  const y0 = rings[0][0];
  const yh = rings[R - 1][0] - y0 || 1;
  const P: number[] = [];
  const at = (i: number, j: number, out: number[]) => {
    const r = rings[i];
    const g = o.gap?.[i] ?? 0;
    const th = o.gap ? g + ((2 * Math.PI - 2 * g) * j) / seg : -Math.PI + (2 * Math.PI * j) / seg;
    out[0] = (r[3] ?? 0) + r[1] * pw(Math.sin(th), e);
    out[1] = r[0];
    out[2] = (r[4] ?? 0) + r[2] * pw(Math.cos(th), e);
    return out;
  };
  const pos: number[] = [];
  const nor: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const a = [0, 0, 0];
  const b = [0, 0, 0];
  for (let i = 0; i < R; i++)
    for (let j = 0; j <= seg; j++) {
      at(i, j, P);
      pos.push(P[0], P[1], P[2]);
      uv.push(j / seg, (rings[i][0] - y0) / yh);
      const jm = o.gap ? Math.max(0, j - 1) : (j - 1 + seg) % seg;
      const jp = o.gap ? Math.min(seg, j + 1) : (j + 1) % seg;
      at(i, jp, a);
      at(i, jm, b);
      const tx = a[0] - b[0];
      const ty = a[1] - b[1];
      const tz = a[2] - b[2];
      at(Math.min(R - 1, i + 1), j, a);
      at(Math.max(0, i - 1), j, b);
      const ux = a[0] - b[0];
      const uy = a[1] - b[1];
      const uz = a[2] - b[2];
      let nx = ty * uz - tz * uy;
      let ny = tz * ux - tx * uz;
      let nz = tx * uy - ty * ux;
      const l = Math.hypot(nx, ny, nz) || 1;
      nx /= l;
      ny /= l;
      nz /= l;
      nor.push(nx, ny, nz);
    }
  const w = seg + 1;
  for (let i = 0; i + 1 < R; i++)
    for (let j = 0; j < seg; j++) {
      const k = i * w + j;
      idx.push(k, k + 1, k + w + 1, k, k + w + 1, k + w);
    }
  const cap = (i: number, up: number) => {
    const r = rings[i];
    const c = pos.length / 3;
    pos.push(r[3] ?? 0, r[0], r[4] ?? 0);
    nor.push(0, up, 0);
    uv.push(0.5, up > 0 ? 1 : 0);
    for (let j = 0; j <= seg; j++) {
      at(i, j, P);
      pos.push(P[0], P[1], P[2]);
      nor.push(0, up, 0);
      uv.push(j / seg, up > 0 ? 1 : 0);
    }
    for (let j = 0; j < seg; j++) up > 0 ? idx.push(c, c + 1 + j, c + 2 + j) : idx.push(c, c + 2 + j, c + 1 + j);
  };
  const rim = pos.length / 3;
  if (!o.openTop) cap(R - 1, 1);
  if (!o.openBottom) cap(0, -1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  // The ink shell grows along the surface normal (caps along the side normals, so it stays closed).
  const ink = new Float32Array(nor);
  let k = rim;
  for (const i of [o.openTop ? -1 : R - 1, o.openBottom ? -1 : 0]) {
    if (i < 0) continue;
    k++;
    for (let j = 0; j <= seg; j++, k++) for (let c = 0; c < 3; c++) ink[k * 3 + c] = nor[(i * w + j) * 3 + c] + (c === 1 ? (i === 0 ? -0.6 : 0.6) : 0);
  }
  g.setAttribute('inkDir', new THREE.BufferAttribute(ink, 3));
  return g;
}

/** Keep the ink directions in step after rotating a loft's geometry. */
export function turned(g: THREE.BufferGeometry, m: THREE.Matrix4): THREE.BufferGeometry {
  g.applyMatrix4(m);
  (g.getAttribute('inkDir') as THREE.BufferAttribute).applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(m));
  return g;
}

export function part(geo: THREE.BufferGeometry, mat: THREE.Material, outline = true): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  if (outline) addOutline(m);
  return m;
}

/** A small pixel texture painted by a function of (column, row from the top). */
export function paint(w: number, h: number, f: (x: number, y: number) => number): THREE.DataTexture {
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const hex = f(x, y);
      const i = ((h - 1 - y) * w + x) * 4;
      data[i] = (hex >> 16) & 255;
      data[i + 1] = (hex >> 8) & 255;
      data[i + 2] = hex & 255;
      data[i + 3] = 255;
    }
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
}

export function shade(hex: number, k: number): number {
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return (f((hex >> 16) & 255) << 16) | (f((hex >> 8) & 255) << 8) | f(hex & 255);
}

// ── Faces ───────────────────────────────────────────────────────────────────
export interface FaceSpec {
  skin: number;
  hair: number;
  /** Rows of hair from the crown at the front (0 = shaven). */
  hairline: number;
  /** Iris (or glow) colour. */
  eye: number;
  /** Glowing slits instead of eyes. */
  glow?: boolean;
  brow: number;
  beard?: number;
  /** Paint a cloth band across the brow. */
  band?: number;
  /** −1 fierce (inner ends low) … 1 mild. */
  browTilt?: number;
  scar?: boolean;
  old?: boolean;
  /** Eyelids down (blink, dead). */
  closed?: boolean;
}

export const FACE_W = 32;
export const FACE_H = 16;

/** Head texture, once around: 32 columns (front centre between 15 and 16) × 16 rows (crown → chin). */
export function faceTex(s: FaceSpec): THREE.DataTexture {
  const dark = shade(s.skin, 0.78);
  const deep = shade(s.skin, 0.58);
  const blush = shade(s.skin, 0.9);
  return paint(FACE_W, FACE_H, (x, y) => {
    const d = Math.abs(x - 15.5);
    if (s.band !== undefined && (y === 4 || y === 5)) return y === 5 && d > 9 ? shade(s.band, 0.8) : s.band;
    // Hair: cap, temples, sideburns, back of the head.
    if (y < s.hairline) return (x + y) % 5 === 0 ? shade(s.hair, 1.35) : s.hair;
    if (d > 9.5 && y < 12) return (x * 3 + y) % 7 === 0 ? shade(s.hair, 1.35) : s.hair;
    if (d > 6.5 && y < 8 && s.hairline > 0) return s.hair;
    if (s.beard !== undefined && ((y >= 13 && d < 7) || (y === 11 && d < 2.8) || (y === 12 && d > 2.4 && d < 7))) return s.beard;
    if (s.glow) {
      if (y === 8 && d > 1 && d < 5) return s.eye;
      if (y >= 6 && y <= 9 && d < 6.5) return deep;
    } else {
      // Brow slanting to the nose, dark lash line, two rows of open eye.
      const tilt = s.browTilt ?? 0;
      const browY = 5 + (tilt < 0 && d < 3 ? 1 : 0) + (tilt > 0 && d > 4 ? 1 : 0);
      if (s.scar && x > 10 && x < 14 && y > 2 && y < 12 && Math.abs(x - 13.4 + (y - 3) * 0.32) < 0.6) return 0xa85a4a;
      if (y === browY && d > 1.1 && d < 5) return s.brow;
      if (y === 7 && d > 1.1 && d < 5) return shade(s.skin, s.closed ? 0.8 : 0.42);
      if (y === 8 && d > 1.1 && d < 5) return s.closed ? shade(s.skin, 0.5) : d > 2 && d < 4 ? s.eye : 0xf6eee2;
      if (y === 9 && d > 1.4 && d < 4.8) return dark;
      if (s.old && ((y === 11 && d > 3.6 && d < 5.4) || (y === 4 && d < 3 && x % 2 === 0))) return dark;
    }
    if (y === 10 && d < 1.2) return dark;
    if (y === 11 && d < 1.6) return dark;
    if (y === 12 && d < 2.4) return shade(s.skin, 0.62);
    if (y === 13 && d < 1.6) return blush;
    if (y >= 14 || (d > 5.6 && y > 10)) return dark;
    if (y === 10 && d > 3.4 && d < 5.6) return blush;
    return s.skin;
  });
}

// ── Cloth & armour patterns (once around, front centre in the middle) ───────
/** Woven cloth: vertical folds and a darker hem. */
export function foldTex(c: number, o: { w?: number; h?: number; every?: number; hem?: number; trim?: number; hemRows?: number; deep?: boolean } = {}): THREE.DataTexture {
  const w = o.w ?? 24;
  const h = o.h ?? 12;
  const every = o.every ?? 4;
  const rows = o.hemRows ?? 1;
  // Folds on near-white cloth would look like stains at full strength.
  const pale = ((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255) > 600;
  return paint(w, h, (x, y) => {
    if (o.trim !== undefined && y >= h - rows) return o.trim;
    if (o.hem !== undefined && y >= h - rows - 1) return o.hem;
    // Knife pleats: a dark fold, a lit edge, a flat.
    if (o.deep) {
      // The dividing pleat between the trouser legs, front and back.
      if (y > h * 0.3 && (x < 1 || x === w - 1 || Math.abs(x - w / 2 + 0.5) < 1)) return shade(c, 0.42);
      const q = (x + 4) % every;
      return shade(c, q === 0 ? 0.55 : q === 1 ? 1.22 : q < every / 2 ? 1.06 : q === every - 1 ? 0.8 : 0.94);
    }
    const f = (x + (y > h / 2 ? 1 : 0)) % every;
    return f === 0 ? shade(c, pale ? 0.88 : 0.76) : f === 1 ? shade(c, pale ? 1.04 : 1.1) : c;
  });
}

export function wrapTex(c: number, dark = 0.72): THREE.DataTexture {
  return paint(8, 8, (x, y) => ((y * 2 + x) % 5 === 0 ? shade(c, dark) : c));
}

// ── Draped cloth over the legs ──────────────────────────────────────────────
export interface DrapeRow {
  /** Height below (−) / above (+) the pelvis. */
  y: number;
  rx: number;
  rz: number;
  /** Cloth clearance around a leg at this height. */
  leg: number;
}

const _p = new THREE.Vector3();
const BEADS = 9;

/**
 * Skirts, hakama and tassets: a sheet that hangs around the hips and is pushed out by the legs
 * underneath, so a stride opens it instead of poking through. It settles back a little late.
 */
export class Drape {
  readonly mesh: THREE.Mesh;
  private readonly r: Float32Array;
  private readonly cx: Float32Array;
  private readonly cz: Float32Array;
  private init = false;
  /** How much of its length the cloth still hangs (1 standing). */
  private short = 1;
  private readonly beads = Array.from({ length: BEADS * 2 }, () => [0, 0, 0, 0]);
  private readonly seg: number;
  private readonly legs = [0, 1].map(() => [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]);

  constructor(
    private readonly rows: DrapeRow[],
    mat: THREE.Material,
    seg = 20,
    /** Trouser legs: how deep the cloth sinks between the legs, front and back. */
    private readonly split = 0,
  ) {
    this.seg = seg;
    const n = rows.length * (seg + 1);
    this.r = new Float32Array(n);
    this.cx = new Float32Array(rows.length);
    this.cz = new Float32Array(rows.length);
    const uv = new Float32Array(n * 2);
    const idx: number[] = [];
    const top = rows[0].y;
    const len = top - rows[rows.length - 1].y;
    rows.forEach((row, i) => {
      for (let j = 0; j <= seg; j++) {
        uv[(i * (seg + 1) + j) * 2] = j / seg;
        uv[(i * (seg + 1) + j) * 2 + 1] = 1 - (top - row.y) / len;
        if (i + 1 < rows.length && j < seg) {
          const k = i * (seg + 1) + j;
          const d = k + seg + 1;
          idx.push(d, d + 1, k + 1, d, k + 1, k);
        }
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const nor = new THREE.BufferAttribute(new Float32Array(n * 3), 3);
    g.setAttribute('normal', nor);
    g.setAttribute('inkDir', nor);
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(idx);
    this.mesh = part(g, mat);
    this.mesh.frustumCulled = false;
    for (const c of this.mesh.children) c.frustumCulled = false;
  }

  /** Joints (hip, knee, ankle per leg) in the character's space; the mesh sits at `pel`, turned by `q`. */
  update(pel: THREE.Vector3, q: THREE.Quaternion, legs: THREE.Vector3[][], dt: number): void {
    this.mesh.position.copy(pel);
    this.mesh.quaternion.copy(q);
    const inv = _q.copy(q).invert();
    for (let l = 0; l < 2; l++) for (let k = 0; k < 3; k++) this.legs[l][k].copy(legs[l][k]).sub(pel).applyQuaternion(inv);
    const { seg, rows } = this;
    const pos = this.mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    const nor = this.mesh.geometry.getAttribute('normal') as THREE.BufferAttribute;
    const px = [0, 0];
    const pz = [0, 0];
    // The legs as beads along thigh and shin: whatever crosses a height pushes the cloth there
    // (a raised thigh lifts the front of the skirt, not only its knee).
    let nb = 0;
    for (let l = 0; l < 2; l++)
      for (let k = 0; k < BEADS; k++) {
        const t = k / (BEADS - 1);
        const thigh = t < 0.6;
        const u = thigh ? t / 0.6 : (t - 0.6) / 0.4;
        _p.lerpVectors(this.legs[l][thigh ? 0 : 1], this.legs[l][thigh ? 1 : 2], u);
        const b = this.beads[nb++];
        b[0] = _p.x;
        b[1] = _p.y;
        b[2] = _p.z;
        b[3] = thigh ? 0.108 - 0.03 * u : 0.078 - 0.016 * u;
      }
    // Knees drawn up to the chest (tucked in a roll, lying curled up): the cloth rides up with the
    // thighs instead of standing there as an empty tube.
    const knees = (this.legs[0][1].y + this.legs[1][1].y) / 2;
    const fold = clamp01((knees + 0.16) / 0.26);
    const want = 1 - 0.6 * fold * fold * (3 - 2 * fold);
    this.short += (want - this.short) * (this.init ? 1 - Math.exp(-dt * 30) : 1);
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const y = rows[0].y + (row.y - rows[0].y) * this.short;
      for (let l = 0; l < 2; l++) {
        const [h, k, a] = this.legs[l];
        if (y >= k.y || a.y >= k.y) _p.lerpVectors(h, k, clamp01((h.y - y) / Math.max(0.05, h.y - k.y)));
        else _p.lerpVectors(k, a, clamp01((k.y - y) / Math.max(0.05, k.y - a.y)));
        px[l] = _p.x;
        pz[l] = _p.z;
      }
      // Lower cloth trails further behind the legs.
      const lag = this.init ? 1 - Math.exp(-dt * (38 - 22 * (i / rows.length))) : 1;
      const hang = clamp01((rows[0].y - y) / 0.12);
      this.cx[i] += (((px[0] + px[1]) / 2) * hang - this.cx[i]) * lag;
      this.cz[i] += (((pz[0] + pz[1]) / 2) * hang - this.cz[i]) * lag;
      for (let j = 0; j <= seg; j++) {
        const th = -Math.PI + (2 * Math.PI * j) / seg;
        const s = Math.sin(th);
        const c = Math.cos(th);
        let goal = 1 / Math.sqrt((s / row.rx) ** 2 + (c / row.rz) ** 2);
        let need = 0;
        for (let l = 0; l < 2; l++) need = Math.max(need, ((px[l] - this.cx[i]) * s + (pz[l] - this.cz[i]) * c + row.leg) * hang);
        for (let b = 0; b < nb; b++) {
          const B = this.beads[b];
          const h2 = B[3] * B[3] - (B[1] - y) * (B[1] - y);
          if (h2 > 0) need = Math.max(need, (B[0] - this.cx[i]) * s + (B[2] - this.cz[i]) * c + Math.sqrt(h2));
        }
        if (this.split > 0) {
          const cut = 1 - this.split * Math.pow(Math.abs(c), 7) * clamp01((i - 1) / 2);
          goal *= cut;
          need *= cut;
          // …but never into a leg: at least as far out as the limb itself in this direction.
          for (let b = 0; b < nb; b++) {
            const B = this.beads[b];
            const h2 = B[3] * B[3] - (B[1] - y) * (B[1] - y);
            if (h2 <= 0) continue;
            const bx = B[0] - this.cx[i];
            const bz = B[2] - this.cz[i];
            const off = bx * c - bz * s;
            if (off * off < h2) need = Math.max(need, bx * s + bz * c + Math.sqrt(h2 - off * off) + 0.012);
          }
        }
        goal = Math.max(goal, need);
        const k = i * (seg + 1) + j;
        const v = this.init ? this.r[k] + (goal - this.r[k]) * (1 - Math.exp(-dt * (goal > this.r[k] ? 60 : 12))) : goal;
        this.r[k] = Math.max(v, need - 0.012);
        pos.setXYZ(k, this.cx[i] + s * this.r[k], y, this.cz[i] + c * this.r[k]);
      }
    }
    for (let i = 0; i < rows.length; i++) {
      const u = Math.max(0, i - 1);
      const d = Math.min(rows.length - 1, i + 1);
      const dy = (rows[u].y - rows[d].y) * this.short;
      for (let j = 0; j <= seg; j++) {
        const th = -Math.PI + (2 * Math.PI * j) / seg;
        const k = i * (seg + 1) + j;
        // Radial, tilted by the flare, turned by the change of radius around the body (folds).
        const jm = j === 0 ? seg - 1 : j - 1;
        const jp = j === seg ? 1 : j + 1;
        const t = (this.r[i * (seg + 1) + jp] - this.r[i * (seg + 1) + jm]) / ((4 * Math.PI) / seg) / Math.max(0.05, this.r[k]);
        const ny = (this.r[d * (seg + 1) + j] - this.r[u * (seg + 1) + j]) / dy;
        const nx = Math.sin(th) - t * Math.cos(th);
        const nz = Math.cos(th) + t * Math.sin(th);
        const L = Math.hypot(nx, ny, nz) || 1;
        nor.setXYZ(k, nx / L, ny / L, nz / L);
      }
    }
    this.init = true;
    pos.needsUpdate = true;
    nor.needsUpdate = true;
  }
}
const _q = new THREE.Quaternion();
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ── Fewer draw calls ────────────────────────────────────────────────────────
/**
 * Bake the rigid parts below `root` (they never move against each other) into one mesh: their
 * pictures and plain colours go into one small atlas, their ink shells share the same vertices.
 * Parts for which `keep` answers true — anything animated, repainted or hidden on its own — stay.
 * Returns the materials it made and those it replaced (which other parts may still be using).
 */
export function fuse(root: THREE.Object3D, keep: (o: THREE.Object3D) => boolean): { made: THREE.MeshToonMaterial[]; gone: THREE.Material[] } {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map<string, { mesh: THREE.Mesh; m: THREE.Matrix4; ink: boolean }[]>();
  const walk = (o: THREE.Object3D): void => {
    for (const c of o.children) {
      if (c.name === 'ink' || keep(c)) continue;
      const mesh = c as THREE.Mesh;
      const mat = mesh.material as THREE.MeshToonMaterial | undefined;
      if (mesh.isMesh && mat && !Array.isArray(mat) && mat.isMeshToonMaterial && mesh.geometry.getAttribute('uv')) {
        const key = `${mat.emissive.getHex()}|${mesh.name === 'armor' ? 'armor' : ''}`;
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key)!.push({ mesh, m: new THREE.Matrix4().multiplyMatrices(inv, mesh.matrixWorld), ink: mesh.children.some((k) => k.name === 'ink') });
      }
      walk(c);
    }
  };
  walk(root);
  const made: THREE.MeshToonMaterial[] = [];
  const gone: THREE.Material[] = [];
  for (const list of buckets.values()) {
    if (list.length < 2) continue;
    // Atlas: every part's picture side by side (a plain colour takes one dot).
    const pics = list.map(({ mesh }) => {
      const mat = mesh.material as THREE.MeshToonMaterial;
      const img = (mat.map as THREE.DataTexture | null)?.image as { width: number; height: number; data: Uint8Array } | undefined;
      if (img) return { w: img.width, h: img.height, data: img.data };
      const c = mat.color.getHex();
      return { w: 1, h: 1, data: new Uint8Array([c >> 16, (c >> 8) & 255, c & 255, 255]) };
    });
    const W = pics.reduce((a, p) => a + p.w, 0);
    const H = Math.max(...pics.map((p) => p.h));
    const data = new Uint8Array(W * H * 4);
    const pos: number[] = [];
    const nor: number[] = [];
    const ink: number[] = [];
    const uv: number[] = [];
    const idx: number[] = [];
    const inkIdx: number[] = [];
    const v = new THREE.Vector3();
    const n3 = new THREE.Matrix3();
    let x0 = 0;
    let side: THREE.Side = THREE.FrontSide;
    list.forEach(({ mesh, m, ink: inked }, i) => {
      const p = pics[i];
      for (let y = 0; y < p.h; y++) data.set(p.data.subarray(y * p.w * 4, (y + 1) * p.w * 4), (y * W + x0) * 4);
      const g = mesh.geometry;
      const P = g.getAttribute('position');
      const N = g.getAttribute('normal');
      const U = g.getAttribute('uv');
      const D = g.getAttribute('inkDir') ?? N;
      n3.getNormalMatrix(m);
      const base = pos.length / 3;
      for (let k = 0; k < P.count; k++) {
        v.fromBufferAttribute(P, k).applyMatrix4(m);
        pos.push(v.x, v.y, v.z);
        v.fromBufferAttribute(N, k).applyMatrix3(n3).normalize();
        nor.push(v.x, v.y, v.z);
        const l = v.fromBufferAttribute(D, k).length();
        v.applyMatrix3(n3).setLength(l || 1);
        ink.push(v.x, v.y, v.z);
        // (a hair inside the picture, so a seam never picks up its neighbour's dots)
        uv.push((x0 + Math.max(0.02, Math.min(p.w - 0.02, U.getX(k) * p.w))) / W, Math.max(0.02, Math.min(p.h - 0.02, U.getY(k) * p.h)) / H);
      }
      const I = g.getIndex();
      const count = I ? I.count : P.count;
      for (let k = 0; k < count; k++) {
        const q = base + (I ? I.getX(k) : k);
        idx.push(q);
        if (inked) inkIdx.push(q);
      }
      const mat = mesh.material as THREE.MeshToonMaterial;
      if (mat.side === THREE.DoubleSide) side = THREE.DoubleSide;
      x0 += p.w;
    });
    const map = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
    map.colorSpace = THREE.SRGBColorSpace;
    map.minFilter = map.magFilter = THREE.NearestFilter;
    map.generateMipmaps = false;
    map.needsUpdate = true;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('inkDir', new THREE.Float32BufferAttribute(ink, 3));
    g.setIndex(idx);
    const first = list[0].mesh;
    const mat = toonMat(0xffffff, { map, side, emissive: (first.material as THREE.MeshToonMaterial).emissive.getHex() });
    const out = new THREE.Mesh(g, mat);
    out.name = first.name === 'armor' ? 'armor' : 'fused';
    out.castShadow = true;
    if (inkIdx.length) {
      const o = addOutline(out);
      if (inkIdx.length < idx.length) {
        // Same vertices, only the parts that carry an outline.
        const gi = new THREE.BufferGeometry();
        for (const k of ['position', 'normal', 'uv', 'inkDir']) gi.setAttribute(k, g.getAttribute(k));
        gi.setIndex(inkIdx);
        o.geometry = gi;
      }
    }
    made.push(mat);
    for (const { mesh } of list) {
      gone.push(mesh.material as THREE.Material);
      // Children that are kept move up to the group; the rest went into the bake.
      for (const c of [...mesh.children]) if (c.name !== 'ink' && !list.some((q) => q.mesh === c)) mesh.parent!.attach(c);
      mesh.removeFromParent();
      mesh.geometry.dispose();
    }
    root.add(out);
  }
  return { made, gone };
}

/** A part with small parts attached to it, as one mesh. */
export function baked(mesh: THREE.Mesh, gone: Set<THREE.Material>, made: THREE.MeshToonMaterial[]): THREE.Mesh {
  const g = new THREE.Group();
  g.add(mesh);
  const r = fuse(g, () => false);
  for (const m of r.gone) gone.add(m);
  made.push(...r.made);
  const out = g.children[0] as THREE.Mesh;
  g.remove(out);
  return out;
}

import * as THREE from 'three';
import { part } from './sculpt';

const SEGS = 4;
const ROWS = 10;
const COLS = 8;
const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _d = new THREE.Vector3();
const _p = new THREE.Vector3();

/**
 * A cloak on damped springs: one curved sheet skinned over a chain of four hinges. It hangs straight down whatever the body does,
 * streams out behind a moving body, swings on turns and overshoots when the body stops.
 */
export class Cape {
  readonly group = new THREE.Group();
  private readonly mesh: THREE.Mesh;
  private readonly ang = new Float64Array(SEGS);
  private readonly vel = new Float64Array(SEGS);
  private readonly side = new Float64Array(SEGS);
  private readonly sideVel = new Float64Array(SEGS);
  private readonly last = new THREE.Vector3();
  private readonly drift = new THREE.Vector3();
  private lastYaw = 0;
  private spin = 0;
  private init = false;
  private clock = 0;

  constructor(
    private readonly width: number,
    private readonly length: number,
    mat: THREE.Material,
  ) {
    // Two faces a finger's width apart: the cloth has an outside, a lining and an inked rim.
    const n1 = (COLS + 1) * (ROWS + 1);
    const n = n1 * 2;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const nor = new THREE.BufferAttribute(new Float32Array(n * 3), 3);
    g.setAttribute('normal', nor);
    g.setAttribute('inkDir', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const uv = new Float32Array(n * 2);
    const idx: number[] = [];
    for (let r = 0; r <= ROWS; r++)
      for (let c = 0; c <= COLS; c++) {
        const k = r * (COLS + 1) + c;
        for (const o of [0, n1]) {
          uv[(o + k) * 2] = c / COLS;
          uv[(o + k) * 2 + 1] = 1 - r / ROWS;
        }
        if (r < ROWS && c < COLS) {
          idx.push(k, k + COLS + 2, k + 1, k, k + COLS + 1, k + COLS + 2);
          const b = n1 + k;
          idx.push(b, b + 1, b + COLS + 2, b, b + COLS + 2, b + COLS + 1);
        }
      }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(idx);
    this.mesh = part(g, mat);
    this.mesh.frustumCulled = false;
    for (const o of this.mesh.children) o.frustumCulled = false;
    this.group.add(this.mesh);
  }

  /**
   * `anchor` / `body`: shoulder point and chest orientation (character space). `root` gives the
   * world motion. `tumble` 0..1: the body is rolling / lying, so the cloak hugs the back.
   */
  update(anchor: THREE.Vector3, body: THREE.Quaternion, chestYaw: number, root: THREE.Object3D, tumble: number, dt: number): void {
    const yaw = root.rotation.y;
    if (!this.init) {
      this.last.copy(root.position);
      this.lastYaw = yaw;
      this.init = true;
    }
    if (dt > 0) {
      const d = Math.min(dt, 0.05);
      this.clock += d;
      _v.subVectors(root.position, this.last).multiplyScalar(1 / dt);
      if (_v.lengthSq() > 900) _v.set(0, 0, 0); // teleport
      this.drift.lerp(_v, 1 - Math.exp(-dt * 12));
      const dy = Math.atan2(Math.sin(yaw - this.lastYaw), Math.cos(yaw - this.lastYaw)) / dt;
      this.spin += (Math.max(-14, Math.min(14, dy)) - this.spin) * (1 - Math.exp(-dt * 12));
      this.last.copy(root.position);
      this.lastYaw = yaw;
      // Body-local motion: forward speed lifts the cloak, sideways speed and turning swing it.
      const a = yaw + chestYaw;
      const fwd = this.drift.x * Math.sin(a) + this.drift.z * Math.cos(a);
      const lat = this.drift.x * Math.cos(a) - this.drift.z * Math.sin(a);
      const speed = Math.hypot(fwd, lat);
      const lift = Math.max(-0.1, Math.min(0.62, fwd * 0.095));
      const swing = Math.max(-0.6, Math.min(0.6, lat * 0.07 + this.spin * 0.06));
      const n = Math.ceil(d / 0.009);
      const h = d / n;
      for (let s = 0; s < n; s++) {
        for (let i = 0; i < SEGS; i++) {
          // Flutter travels down the cloth and grows with speed.
          const flutter = Math.sin(this.clock * (5 + speed * 1.6) - i * 1.1) * (0.016 + 0.014 * Math.min(6, speed)) * (0.5 + i * 0.35);
          const share = i === 0 ? 1 : 0.12;
          const goal = (0.06 + lift) * share + flutter;
          const k = 170 / (1 + i * 0.55);
          this.vel[i] += ((goal - this.ang[i]) * k - this.vel[i] * 13) * h;
          this.ang[i] = Math.max(-0.12, Math.min(1.5, this.ang[i] + this.vel[i] * h));
          this.sideVel[i] += ((swing * share - this.side[i]) * k * 0.7 - this.sideVel[i] * 10) * h;
          this.side[i] += this.sideVel[i] * h;
        }
      }
    }
    // Upright: hangs from the shoulders in world terms. Tumbling: folded against the back.
    this.group.position.copy(anchor);
    _q.setFromAxisAngle(_p.set(0, 1, 0), chestYaw);
    this.group.quaternion.copy(_q).slerp(body, tumble);
    this.drawSheet(tumble);
  }

  /** Lay the sheet along the hinge chain: gathered at the shoulders, wider and folded at the hem. */
  private drawSheet(tumble: number): void {
    const g = this.mesh.geometry;
    const pos = g.getAttribute('position') as THREE.BufferAttribute;
    const nor = g.getAttribute('normal') as THREE.BufferAttribute;
    const ink = g.getAttribute('inkDir') as THREE.BufferAttribute;
    const n1 = (COLS + 1) * (ROWS + 1);
    const h = this.length / ROWS;
    let y = 0;
    let z = 0;
    let x = 0;
    let a = 0;
    let b = 0;
    const flat = 1 - tumble;
    for (let r = 0; r <= ROWS; r++) {
      const t = r / ROWS;
      const f = Math.min(SEGS - 1, Math.floor(t * SEGS));
      // Bend is spread over the rows of each hinge, so the sheet curves instead of creasing.
      a += (this.ang[f] * flat + 0.04 * tumble) * (SEGS / ROWS);
      b += this.side[f] * flat * (SEGS / ROWS);
      if (r === 0) a = this.ang[0] * flat * 0.6;
      const half = this.width * (0.27 + 0.26 * Math.min(1, t * 1.25));
      for (let c = 0; c <= COLS; c++) {
        const u = (c / COLS) * 2 - 1;
        // Around the shoulders at the top; standing folds that deepen toward the hem.
        const wrap = u * u * (0.085 - 0.05 * t);
        const fold = Math.cos(u * Math.PI * 2.5) * 0.02 * t;
        // (it lies over the belt and the skirt of the tunic, not through them)
        const dz = wrap + fold - 0.055 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.05)) * flat;
        // (−u: seen from behind, the outer face looks away from the back)
        pos.setXYZ(r * (COLS + 1) + c, x - u * half, y + dz * Math.sin(a), z + dz * Math.cos(a));
      }
      y -= h * Math.cos(a) * Math.cos(b);
      z -= h * Math.sin(a);
      x -= h * Math.sin(b);
    }
    for (let r = 0; r <= ROWS; r++)
      for (let c = 0; c <= COLS; c++) {
        const k = r * (COLS + 1) + c;
        _p.fromBufferAttribute(pos, r * (COLS + 1) + Math.min(COLS, c + 1)).sub(_v.fromBufferAttribute(pos, r * (COLS + 1) + Math.max(0, c - 1)));
        _d.fromBufferAttribute(pos, Math.min(ROWS, r + 1) * (COLS + 1) + c).sub(_v.fromBufferAttribute(pos, Math.max(0, r - 1) * (COLS + 1) + c));
        _p.normalize();
        // Outward = away from the back.
        _v.crossVectors(_d, _p).normalize();
        nor.setXYZ(k, _v.x, _v.y, _v.z);
        const b = n1 + k;
        nor.setXYZ(b, -_v.x, -_v.y, -_v.z);
        pos.setXYZ(b, pos.getX(k) - _v.x * 0.016, pos.getY(k) - _v.y * 0.016, pos.getZ(k) - _v.z * 0.016);
        // The rim grows sideways / down as well, so the outline runs around the edge.
        const sx = c === 0 ? -1 : c === COLS ? 1 : 0;
        _d.normalize().multiplyScalar(r === ROWS ? 1 : r === 0 ? -1 : 0).addScaledVector(_p, sx);
        ink.setXYZ(k, _v.x * 0.6 + _d.x, _v.y * 0.6 + _d.y, _v.z * 0.6 + _d.z);
        ink.setXYZ(b, -_v.x * 0.6 + _d.x, -_v.y * 0.6 + _d.y, -_v.z * 0.6 + _d.z);
      }
    pos.needsUpdate = true;
    nor.needsUpdate = true;
    ink.needsUpdate = true;
  }
}

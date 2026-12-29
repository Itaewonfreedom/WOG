import * as THREE from 'three';
import { addOutline, toonMat } from './voxel';

const SEGS = 4;
const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();

/**
 * A cloak of hinged boards on damped springs. It hangs straight down whatever the body does,
 * streams out behind a moving body, swings on turns and overshoots when the body stops.
 */
export class Cape {
  readonly group = new THREE.Group();
  private readonly joints: THREE.Group[] = [];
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

  constructor(width: number, length: number, mat: THREE.Material) {
    let parent: THREE.Object3D = this.group;
    const h = length / SEGS;
    for (let i = 0; i < SEGS; i++) {
      const j = new THREE.Group();
      if (i > 0) j.position.y = -h;
      // A touch wider toward the hem; boards overlap so no gap opens when it bends.
      const geo = new THREE.BoxGeometry(width * (0.9 + 0.09 * i), h * 1.14, 0.035);
      geo.translate(0, -h * 0.5, 0);
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = true;
      addOutline(m);
      j.add(m);
      parent.add(j);
      this.joints.push(j);
      parent = j;
    }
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
      const lift = Math.max(-0.1, Math.min(1.15, fwd * 0.17));
      const swing = Math.max(-0.6, Math.min(0.6, lat * 0.07 + this.spin * 0.06));
      const n = Math.ceil(d / 0.009);
      const h = d / n;
      for (let s = 0; s < n; s++) {
        for (let i = 0; i < SEGS; i++) {
          // Flutter travels down the cloth and grows with speed.
          const flutter = Math.sin(this.clock * (5 + speed * 1.6) - i * 1.1) * (0.018 + 0.022 * Math.min(6, speed)) * (0.5 + i * 0.35);
          const share = i === 0 ? 1 : 0.16;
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
    for (let i = 0; i < SEGS; i++) this.joints[i].quaternion.setFromEuler(_e.set(this.ang[i] * (1 - tumble) + 0.04 * tumble, 0, -this.side[i] * (1 - tumble)));
  }

  static material(color: number): THREE.MeshToonMaterial {
    return toonMat(color);
  }
}

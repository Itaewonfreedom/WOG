import * as THREE from 'three';
import type { ArchetypeId } from '../core/types';
import { ANKLE, ankleOffset, yariGrip, type Pose } from './pose';
import { Cape } from './cape';
import { addOutline, boneGeo, box, pixelTex, toonMat } from './voxel';
import { Drape, faceTex, type FaceSpec, FACE_H, FACE_W, foldTex, loft, paint, part, shade, turned, wrapTex, type Ring, baked, fuse } from './sculpt';

export type CharKind = 'player' | ArchetypeId;
export type WeaponKind = 'shortsword' | 'katana' | 'nodachi' | 'yari' | 'shortyari' | 'wakizashi' | 'knife' | 'none';
export type OffhandKind = 'buckler' | 'tate' | 'wakizashi' | 'yumi' | 'none';

interface Look {
  skin: number;
  cloth: number;
  cloth2: number;
  trim: number;
  metal: number;
  hat: 'hood' | 'jingasa' | 'jingasaDark' | 'kabuto' | 'kabutoBoss' | 'mask' | 'band' | 'bowl' | 'straw';
  skirt: 'tunic' | 'hakama' | 'armor' | 'short' | 'none';
  cape: number | null;
  armor: boolean;
  weapon: WeaponKind;
  offhand: OffhandKind;
  bulk: number;
}

const LOOKS: Record<CharKind, Look> = {
  player: { skin: 0xe2b088, cloth: 0x8dbd68, cloth2: 0x4e4438, trim: 0xd0442f, metal: 0xeef3f8, hat: 'hood', skirt: 'tunic', cape: 0x236c78, armor: false, weapon: 'shortsword', offhand: 'buckler', bulk: 1 },
  ronin: { skin: 0xcb966c, cloth: 0x4a7cc8, cloth2: 0x5a6484, trim: 0xf2e8cc, metal: 0xe6ecf2, hat: 'jingasa', skirt: 'hakama', cape: null, armor: false, weapon: 'katana', offhand: 'none', bulk: 1 },
  shield: { skin: 0xc99068, cloth: 0x9a6a44, cloth2: 0x5e5a64, trim: 0xb23a2e, metal: 0xd8dee5, hat: 'bowl', skirt: 'armor', cape: null, armor: true, weapon: 'shortyari', offhand: 'tate', bulk: 1.08 },
  spear: { skin: 0xd9a47e, cloth: 0xc87838, cloth2: 0x46507e, trim: 0xf0e2bc, metal: 0xe6ecf2, hat: 'jingasaDark', skirt: 'hakama', cape: null, armor: false, weapon: 'yari', offhand: 'none', bulk: 1 },
  armored: { skin: 0xc79672, cloth: 0x646c9a, cloth2: 0x40425c, trim: 0xd8a640, metal: 0xeef2f6, hat: 'kabuto', skirt: 'armor', cape: null, armor: true, weapon: 'nodachi', offhand: 'none', bulk: 1.18 },
  duelist: { skin: 0xd9a47e, cloth: 0x5e4ca8, cloth2: 0x40366e, trim: 0xe0304a, metal: 0xe6ecf2, hat: 'mask', skirt: 'short', cape: null, armor: false, weapon: 'wakizashi', offhand: 'wakizashi', bulk: 0.95 },
  archer: { skin: 0xe6b48c, cloth: 0xeae2c8, cloth2: 0x3a4870, trim: 0xf0e6cc, metal: 0xe6ecf2, hat: 'band', skirt: 'hakama', cape: null, armor: false, weapon: 'knife', offhand: 'yumi', bulk: 0.98 },
  boss: { skin: 0xc79672, cloth: 0xc4302e, cloth2: 0x3c2c3a, trim: 0xf0c050, metal: 0xf4f6fa, hat: 'kabutoBoss', skirt: 'armor', cape: 0x2a2744, armor: true, weapon: 'katana', offhand: 'none', bulk: 1.15 },
  dummy: { skin: 0xd8b878, cloth: 0xc8a468, cloth2: 0x9a7848, trim: 0x7a5632, metal: 0x888888, hat: 'straw', skirt: 'none', cape: null, armor: false, weapon: 'none', offhand: 'none', bulk: 1.05 },
};

/** Crest on the back of the cloak (22 × 20 texture): a leaf for the ranger, a ringed diamond for the general. */
const MON = (x: number, y: number, ranger: boolean): boolean => {
  const d = Math.abs(x - 10.5);
  if (ranger) return y >= 8 && y <= 12 && d + Math.abs(y - 10) * 0.8 < 2.2 && !(d < 1 && y === 10);
  const m = d + Math.abs(y - 8.5);
  return m < 5 && !(m > 2.4 && m < 3.8);
};

/** The ranger's hood and cowl: a lighter, warmer green than the cloak below it. */
const HOOD = 0x58b07c;

const Y = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _d = new THREE.Vector3();
const _m = new THREE.Matrix4();

/** Bone: a box stretched between two joints. */
class Limb {
  readonly mesh: THREE.Mesh;
  constructor(shape: number | THREE.BufferGeometry, mat: THREE.Material, outline = true) {
    this.mesh = new THREE.Mesh(typeof shape === 'number' ? boneGeo(shape) : shape, mat);
    this.mesh.castShadow = true;
    if (outline) addOutline(this.mesh);
  }
  /** Stretch from `a` to `b`; `fwd` keeps the front of a sculpted limb (shin, calf) facing that way. */
  place(a: THREE.Vector3, b: THREE.Vector3, fwd?: THREE.Vector3): void {
    _a.subVectors(b, a);
    const l = _a.length();
    this.mesh.position.copy(a);
    if (l > 1e-5) {
      if (fwd) orient(this.mesh, _b.copy(_a), fwd);
      else this.mesh.quaternion.setFromUnitVectors(Y, _a.multiplyScalar(1 / l));
    }
    this.mesh.scale.set(1, Math.max(l, 1e-3), 1);
  }
}

const STEEL_GLOW = 0x39434f;
const steelMat = (c: number) => toonMat(c, { emissive: STEEL_GLOW });

const BLOB_GEO = new THREE.CircleGeometry(1, 14);
const BLOB_MAT = new THREE.MeshBasicMaterial({ color: 0x1a2030, transparent: true, opacity: 0.34, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
const ARM = 0.58;
/** Mouth of the scabbard on the left hip and the way it hangs (hip space). */
const SHEATH_AT = new THREE.Vector3(0.165, 0.06, 0.07);
const SHEATH_DIR = new THREE.Vector3(0.12, -0.66, -0.74).normalize();
/** Under a cloak the scabbard hangs steeper, along the thigh. */
const SHEATH_LOW = new THREE.Vector3(0.24, -0.86, -0.36).normalize();
const _e2 = new THREE.Vector3();
/** Fastest an elbow / knee bend plane may turn (rad/s). */
const BEND_MAX_RATE = 40;
const LEG = 0.875;
const _off = { f: 0, y: 0 };
/** Ankle position over a footprint at this heading and ankle pitch. */
function ankle(foot: THREE.Vector3, yaw: number, pitch: number, out: THREE.Vector3): THREE.Vector3 {
  ankleOffset(pitch, _off);
  return out.set(foot.x + _off.f * Math.sin(yaw), foot.y + _off.y, foot.z + _off.f * Math.cos(yaw));
}
function footQ(yaw: number, pitch: number): THREE.Quaternion {
  return S.q.setFromEuler(S.e.set(pitch, yaw, 0, 'YXZ'));
}
const V = () => new THREE.Vector3();
/** Scratch for applyPose (not re-entrant; nothing is allocated per frame). */
const S = {
  hipQ: new THREE.Quaternion(),
  chestQ: new THREE.Quaternion(),
  bodyQ: new THREE.Quaternion(),
  headQ: new THREE.Quaternion(),
  q: new THREE.Quaternion(),
  q2: new THREE.Quaternion(),
  e: new THREE.Euler(),
  m: new THREE.Matrix4(),
  pivot: V(), chestTop: V(), shR: V(), shL: V(), headPos: V(), hipR: V(), hipL: V(),
  handR: V(), handL: V(), elbowR: V(), elbowL: V(), poleR: V(), poleL: V(),
  ankR: V(), ankL: V(), footR: V(), footL: V(), kneeR: V(), kneeL: V(), poleKR: V(), poleKL: V(),
  fwdR: V(), fwdL: V(),
  pel: V(), bladeR: V(), edgeR: V(), bladeL: V(), edgeL: V(), tmp: V(), tmp2: V(),
};

/** Whole-body rotation around the pelvis (S.pivot / S.bodyQ, set by applyPose). */
function xf(v: THREE.Vector3): THREE.Vector3 {
  return v.sub(S.pivot).applyQuaternion(S.bodyQ).add(S.pivot);
}

/** Points carried by the whole-body rotation (rolls / falls). */
const BODY_POINTS = [S.chestTop, S.shR, S.shL, S.headPos, S.hipR, S.hipL, S.elbowR, S.elbowL, S.handR, S.handL, S.kneeR, S.kneeL, S.ankR, S.ankL, S.footR, S.footL];

/**
 * 2-bone IK with a temporally smoothed bend direction. A raw pole projection flips 180° when the
 * limb passes through the pole axis; here the bend plane follows the pole at a finite rate and
 * keeps its previous side when the pole becomes degenerate.
 */
class Bend {
  private readonly dir = new THREE.Vector3();
  private init = false;
  private static readonly t = new THREE.Vector3();
  private static readonly u = new THREE.Vector3();
  private static readonly w = new THREE.Vector3();

  solve(root: THREE.Vector3, target: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3, dt: number, out: THREE.Vector3): THREE.Vector3 {
    const ax = Bend.t.subVectors(target, root);
    let d = ax.length();
    if (d < 1e-5) ax.set(0, -1, 0);
    else ax.multiplyScalar(1 / d);
    d = Math.min(l1 + l2 - 1e-4, Math.max(Math.abs(l1 - l2) + 1e-4, d));
    const want = Bend.u.copy(pole).addScaledVector(ax, -pole.dot(ax));
    const wl = want.length();
    const pl = pole.length() || 1;
    if (!this.init) {
      if (wl < 1e-4) want.set(0, 0, 1).addScaledVector(ax, -ax.z);
      this.dir.copy(want).normalize();
      this.init = true;
    } else if (wl > 0.15 * pl && dt > 0) {
      want.multiplyScalar(1 / wl);
      // Turn toward the wanted bend plane about the limb axis: fast, but rate-limited so even a
      // reversed pole swings the joint across over several frames at any refresh rate.
      const ang = Math.acos(Math.max(-1, Math.min(1, this.dir.dot(want))));
      if (ang > 1e-5) {
        const step = Math.min(ang * (1 - Math.exp(-dt * 30)), BEND_MAX_RATE * dt);
        const axis = Bend.w.crossVectors(this.dir, want);
        if (axis.lengthSq() < 1e-10) axis.copy(ax);
        this.dir.applyAxisAngle(axis.normalize(), step);
      }
    }
    // Keep the bend perpendicular to the current limb axis.
    this.dir.addScaledVector(ax, -this.dir.dot(ax));
    if (this.dir.lengthSq() < 1e-8) this.dir.copy(want.lengthSq() > 1e-8 ? want : _c.set(0, 0, 1).addScaledVector(ax, -ax.z));
    this.dir.normalize();
    const cosA = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    return out.copy(root).addScaledVector(ax, l1 * cosA).addScaledVector(this.dir, l1 * sinA);
  }
}

/** Orient `obj` so its +Y follows `dir` and its +Z follows `up` (orthogonalized). */
function orient(obj: THREE.Object3D, dir: THREE.Vector3, up: THREE.Vector3): void {
  _a.copy(dir).normalize();
  _c.copy(up).addScaledVector(_a, -up.dot(_a));
  if (_c.lengthSq() < 1e-6) _c.set(0, 0, 1).addScaledVector(_a, -_a.z);
  _c.normalize();
  _d.crossVectors(_a, _c).normalize();
  _m.makeBasis(_d, _a, _c);
  obj.quaternion.setFromRotationMatrix(_m);
}

// ── Weapons ─────────────────────────────────────────────────────────────────
interface WeaponBuild {
  group: THREE.Group;
  tip: number;
  base: number;
}

function buildWeapon(kind: WeaponKind): WeaponBuild {
  const g = new THREE.Group();
  // Blades are a touch oversized and self-lit: the weapon is what the eye must follow.
  // Bright cutting edge, grey flat, dark spine: it reads as ground steel, not as a white strip.
  const straight = kind === 'shortsword' || kind === 'yari' || kind === 'shortyari';
  const steel = toonMat(0xffffff, {
    emissive: STEEL_GLOW,
    map: paint(8, 6, (x, y) => (x === 3 || x === 4 ? 0xffffff : straight ? (x === 0 || x === 7 ? 0xffffff : y > 1 && kind === 'shortsword' && (x === 1 || x === 2 || x === 5 || x === 6) ? 0x9aa6b6 : 0xc2ccd8) : x === 0 || x === 7 ? 0x77828f : x === 1 || x === 6 ? 0xa9b4c2 : 0xd2dae4)),
  });
  const wrap = toonMat(0x2c2622);
  const brass = toonMat(0xd9a93f);
  const wood = toonMat(0x8a5a34);
  const add = (w: number, h: number, d: number, m: THREE.Material, y: number, x = 0, z = 0) => {
    const mesh = box(w, h, d, m);
    mesh.position.set(x, y, z);
    g.add(mesh);
    return mesh;
  };
  // Drawn a little bolder than life: the blade is what the eye has to follow.
  const blade = (r: Ring[]) => g.add(part(loft(r.map(([y, a, b, x, z]): Ring => [y, a * 1.35, b * 1.3, x, z]), { seg: 8, n: 1.25 }), steel));
  const grip = (r: Ring[], mat: THREE.Material = wrap) => g.add(part(loft(r, { seg: 8 }), mat));
  switch (kind) {
    case 'shortsword': {
      // Straight double-edged ranger short sword.
      // (diamond section: x = thickness, z = edge to edge)
      blade([[0.08, 0.011, 0.036], [0.2, 0.011, 0.031], [0.48, 0.01, 0.035], [0.6, 0.008, 0.027], [0.7, 0.002, 0.004]]);
      add(0.045, 0.034, 0.2, brass, 0.07);
      add(0.04, 0.05, 0.026, brass, 0.076, 0, 0.1);
      add(0.04, 0.05, 0.026, brass, 0.076, 0, -0.1);
      grip([[-0.075, 0.017, 0.019], [-0.02, 0.021, 0.023], [0.055, 0.017, 0.019]]);
      grip([[-0.12, 0.012, 0.012], [-0.1, 0.028, 0.028], [-0.075, 0.014, 0.014]], brass);
      return { group: g, tip: 0.7, base: 0.1 };
    }
    case 'katana':
    case 'nodachi':
    case 'wakizashi': {
      const L = kind === 'nodachi' ? 1.1 : kind === 'katana' ? 0.78 : 0.5;
      const g0 = kind === 'wakizashi' ? 0.16 : kind === 'nodachi' ? 0.36 : 0.29;
      const wd = kind === 'nodachi' ? 0.031 : 0.027;
      // Curved single edge (sori): the spine bows back, the edge (+z) leads.
      const rings: Ring[] = [];
      for (let i = 0; i <= 6; i++) {
        const u = i / 6;
        rings.push([0.05 + L * u, 0.0085 * (1 - 0.35 * u), i === 6 ? 0.003 : wd * (1 - 0.22 * u), 0, -0.075 * L * u * u + (i === 6 ? -0.012 : 0)]);
      }
      blade(rings);
      grip([[0.024, 0.046, 0.05], [0.038, 0.046, 0.05]], brass);
      grip([[0.04, 0.013, 0.024], [0.075, 0.011, 0.023]], brass);
      const cord = toonMat(0xffffff, { map: paint(6, 12, (x, y) => ((x + y) % 3 === 0 ? 0xd8cdb8 : 0x2c2622)) });
      grip([[0.025 - g0, 0.017, 0.021], [0.02, 0.018, 0.022]], cord);
      grip([[0.005 - g0, 0.012, 0.016], [0.028 - g0, 0.019, 0.023]], brass);
      return { group: g, tip: 0.05 + L, base: 0.1 };
    }
    case 'yari':
    case 'shortyari': {
      const back = kind === 'yari' ? 1.0 : 0.45;
      const front = kind === 'yari' ? 1.6 : 0.9;
      grip([[-back, 0.017, 0.017], [front, 0.016, 0.016]], wood);
      grip([[-back - 0.03, 0.012, 0.012], [-back + 0.05, 0.022, 0.022]], brass);
      // Long leaf blade, red tassel under the socket.
      blade([[front, 0.012, 0.02], [front + 0.05, 0.014, 0.036], [front + 0.17, 0.011, 0.027], [front + 0.26, 0.002, 0.004]]);
      grip([[front - 0.13, 0.021, 0.021], [front + 0.01, 0.025, 0.025]], brass);
      grip([[front - 0.24, 0.04, 0.04], [front - 0.17, 0.036, 0.036], [front - 0.12, 0.018, 0.018]], toonMat(0xc8402f));
      return { group: g, tip: front + 0.26, base: front - 0.1 };
    }
    case 'knife':
      blade([[0.03, 0.009, 0.02], [0.18, 0.008, 0.018], [0.26, 0.002, 0.004]]);
      grip([[-0.07, 0.016, 0.018], [0.03, 0.016, 0.018]]);
      return { group: g, tip: 0.26, base: 0.05 };
    default:
      return { group: g, tip: 0.1, base: 0 };
  }
}

function buildOffhand(kind: OffhandKind, look: Look): { group: THREE.Group; tip: number; base: number; bowString?: THREE.Line; bowTips?: [THREE.Vector3, THREE.Vector3] } | null {
  const g = new THREE.Group();
  const put = (mesh: THREE.Mesh, x: number, y: number, z: number) => {
    mesh.position.set(x, y, z);
    g.add(mesh);
    return mesh;
  };
  switch (kind) {
    case 'buckler': {
      // Very small round buckler strapped to the forearm. +Y = face normal.
      const steel = steelMat(0xcfd6de);
      const disc = (r: number, h: number, m: THREE.Material) => {
        const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 18), m);
        mesh.castShadow = true;
        addOutline(mesh);
        return mesh;
      };
      put(disc(0.196, 0.022, steel), 0, -0.004, 0);
      const back = toonMat(0xffffff, { map: paint(20, 4, (x) => (x % 5 === 0 ? 0x4e3420 : x % 5 === 2 ? 0x8a6040 : 0x744c30)) });
      put(part(loft([[-0.022, 0.08, 0.08], [-0.018, 0.176, 0.176], [-0.012, 0.18, 0.18]], { seg: 18 }), back, false), 0, 0, 0);
      put(box(0.05, 0.03, 0.3, toonMat(0x3a2a20), false), 0, -0.03, 0);
      const planks = toonMat(0xffffff, { map: paint(20, 6, (x, y) => (y === 5 ? 0x5a3a24 : x % 5 === 0 ? shade(0x9a6a3c, 0.72) : 0x9a6a3c)) });
      put(part(loft([[0, 0.172, 0.172], [0.014, 0.165, 0.165], [0.034, 0.075, 0.075]], { seg: 14 }), planks), 0, 0, 0);
      put(part(loft([[0.02, 0.066, 0.066], [0.045, 0.052, 0.052], [0.062, 0.022, 0.022]], { seg: 10 }), steel), 0, 0, 0);
      for (let i = 0; i < 6; i++) put(box(0.02, 0.012, 0.02, steel, false), Math.sin((i * Math.PI) / 3) * 0.135, 0.024, Math.cos((i * Math.PI) / 3) * 0.135);
      return { group: g, tip: 0, base: 0 };
    }
    case 'tate': {
      // Tall wooden shield. +Y = up, +Z = face normal.
      const front = pixelTex(
        ['bbbbbbbb', 'wwwwwwww', 'wwwwwwww', 'wwwttwww', 'wwtwwtww', 'wwtwwtww', 'wwwttwww', 'wwwwwwww', 'wwwwwwww', 'bbbbbbbb', 'wwwwwwww', 'wwwwwwww'],
        { w: 0xb23a2e, b: 0x3a2c22, t: look.trim === 0xb23a2e ? 0xf0e6cc : look.trim },
      );
      // Three planks set at a slight angle, scarred by use, two arrows broken off in the wood.
      const wood = toonMat(0x7a4a30);
      const iron = steelMat(0x6a6e78);
      const inner = toonMat(0xffffff, { map: paint(6, 12, (x, y) => (x % 3 === 0 ? 0x4e3020 : (y * 5 + x) % 9 === 0 ? 0x6a4430 : 0x85583a)) });
      const side = toonMat(0xffffff, { map: paint(5, 16, (x, y) => (y === 2 || y === 13 ? 0x3a2c22 : (x * 7 + y * 3) % 17 === 0 ? 0x8a5a48 : x === 0 ? 0x86281f : 0xb23a2e)) });
      const mid = toonMat(0xffffff, { map: front });
      put(box(0.2, 0.96, 0.036, [wood, wood, wood, wood, mid, inner]), 0, 0.0, 0.03);
      for (const x of [-1, 1]) {
        const p = put(box(0.17, 0.92, 0.034, [wood, wood, wood, wood, side, inner]), x * 0.178, -0.01, 0.012);
        p.rotation.y = x * 0.24;
        for (const y of [-0.36, 0.36]) put(box(0.18, 0.04, 0.046, iron, false), x * 0.178, y, 0.013).rotation.y = x * 0.24;
      }
      for (const y of [-0.36, 0.36]) put(box(0.205, 0.04, 0.05, iron, false), 0, y, 0.031);
      for (const [x, y] of [[-0.13, 0.2], [0.06, -0.14]]) {
        const a = put(box(0.014, 0.014, 0.13, toonMat(0xd8c49a), false), x, y, 0.1);
        a.rotation.set(0.25, x * 1.4, 0);
      }
      return { group: g, tip: 0.48, base: -0.46 };
    }
    case 'wakizashi': {
      const w = buildWeapon('wakizashi');
      return { group: w.group, tip: w.tip, base: w.base };
    }
    case 'yumi': {
      // Asymmetric longbow (grip at lower third). +Y = bow up, +Z = shooting direction.
      const top = 1.25;
      const bot = -0.72;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 8; i++) {
        const y = bot + ((top - bot) * i) / 8;
        const u = (y - bot) / (top - bot);
        pts.push(new THREE.Vector3(0, y, Math.sin(u * Math.PI) * 0.14 - Math.sin(u * Math.PI * 2) * 0.02));
      }
      g.add(bowLimbs(pts, toonMat(0x4a3020)));
      put(box(0.05, 0.1, 0.05, toonMat(0xf0e6cc)), 0, 0, 0.14);
      const string = makeString();
      g.add(string);
      return { group: g, tip: top, base: bot, bowString: string, bowTips: [new THREE.Vector3(0, top, 0.0), new THREE.Vector3(0, bot, 0.0)] };
    }
    default:
      return null;
  }
}

/** A bow as a chain of straight box segments. */
function bowLimbs(pts: THREE.Vector3[], mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i + 1 < pts.length; i++) {
    const seg = new Limb(0.028, mat);
    seg.place(pts[i], pts[i + 1]);
    g.add(seg.mesh);
  }
  return g;
}

function makeString(): THREE.Line {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xf4eedc }));
  line.frustumCulled = false;
  return line;
}

/** The ranger's recurve bow: on the back normally, in the left hand while aiming. */
function buildRangerBow(): { group: THREE.Group; string: THREE.Line; tips: [THREE.Vector3, THREE.Vector3] } {
  const g = new THREE.Group();
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 8; i++) {
    const u = i / 8;
    pts.push(new THREE.Vector3(0, -0.6 + 1.2 * u, Math.sin(u * Math.PI) * 0.12 - Math.pow(Math.abs(u - 0.5) * 2, 6) * 0.07));
  }
  g.add(bowLimbs(pts, toonMat(0x6a4426)));
  const string = makeString();
  g.add(string);
  return { group: g, string, tips: [new THREE.Vector3(0, 0.6, -0.07), new THREE.Vector3(0, -0.6, -0.07)] };
}

// ── Character view ──────────────────────────────────────────────────────────
export class CharacterView {
  readonly root = new THREE.Group();
  readonly kind: CharKind;
  readonly look: Look;
  private readonly mats: THREE.MeshToonMaterial[] = [];
  private readonly textures: THREE.Texture[] = [];
  private readonly torso: THREE.Group;
  private readonly pelvisMesh: THREE.Mesh;
  /** Everything worn over the hips, pushed out by the legs. */
  private readonly drape: Drape | null = null;
  private readonly legJoints = [[S.hipL, S.kneeL, S.ankL], [S.hipR, S.kneeR, S.ankR]];
  private readonly head: THREE.Group;
  private readonly neck: Limb;
  private readonly uArmR: Limb;
  private readonly lArmR: Limb;
  private readonly uArmL: Limb;
  private readonly lArmL: Limb;
  private readonly thighR: Limb;
  private readonly shinR: Limb;
  private readonly thighL: Limb;
  private readonly shinL: Limb;
  private readonly joints: THREE.Mesh[] = [];
  private readonly handRMesh: THREE.Mesh;
  private readonly handLMesh: THREE.Mesh;
  private readonly footRMesh: THREE.Mesh;
  private readonly footLMesh: THREE.Mesh;
  private readonly skirt: THREE.Mesh | null = null;
  private readonly cape: Cape | null = null;
  private readonly scabbard: THREE.Mesh | null = null;
  private readonly shoulderPads: THREE.Mesh[] = [];
  private readonly chestPlate: THREE.Mesh | null = null;
  readonly weapon: THREE.Group;
  readonly weaponTip: number;
  readonly weaponBase: number;
  readonly offhand: THREE.Group | null;
  readonly offTip: number;
  readonly offBase: number;
  private readonly offKind: OffhandKind;
  private readonly bowString: THREE.Line | null = null;
  private readonly bowTips: [THREE.Vector3, THREE.Vector3] | null = null;
  private readonly rangerBow: ReturnType<typeof buildRangerBow> | null = null;
  private readonly quiver: THREE.Mesh | null = null;
  /** Arrow nocked on the string while drawing. */
  private readonly nocked: THREE.Mesh | null = null;
  readonly glintSprite: THREE.Sprite;
  shieldOpen = 0;
  private armorBroken = false;
  /** Two-handed weapons: left-hand offset along the blade from the right hand (null = one-handed). */
  private readonly grip: number | null;
  /** Temporally smoothed IK bend planes (no elbow / knee flips). */
  private readonly bendR = new Bend();
  private readonly bendL = new Bend();
  private readonly bendKR = new Bend();
  private readonly bendKL = new Bend();

  // Solved joint positions (local space), exposed for effects.
  readonly jHandR = new THREE.Vector3();
  readonly jHandL = new THREE.Vector3();
  readonly jHead = new THREE.Vector3();
  readonly jChest = new THREE.Vector3();

  constructor(
    kind: CharKind,
    private readonly glintTex: THREE.Texture,
  ) {
    this.kind = kind;
    const look = (this.look = LOOKS[kind]);
    const m = (c: number, o?: Parameters<typeof toonMat>[1]) => {
      const mm = toonMat(c, o);
      this.mats.push(mm);
      return mm;
    };
    const mt = (t: THREE.DataTexture, side: THREE.Side = THREE.FrontSide) => {
      this.textures.push(t);
      return m(0xffffff, { map: t, side });
    };
    const bulk = look.bulk;
    const gone = new Set<THREE.Material>();
    this.grip = look.weapon === 'katana' ? -0.2 : look.weapon === 'nodachi' ? -0.25 : look.weapon === 'yari' ? 0.55 : null;
    const player = kind === 'player';
    const kimono = look.skirt === 'hakama';
    const shinobi = kind === 'duelist';
    const straw = kind === 'dummy';
    const skin = m(look.skin);
    const belt = shade(look.cloth2, 0.5);
    const plate = shade(look.cloth, kind === 'armored' ? 0.8 : 0.68);
    const lace = kind === 'boss' ? 0x1a1216 : shade(look.trim, 0.62);
    /** Rings widened by the build. */
    const B = (rings: Ring[], k = bulk, grow = 0): Ring[] => rings.map((r) => [r[0], (r[1] + grow) * k, (r[2] + grow) * k, r[3] ?? 0, (r[4] ?? 0) * k]);

    // ── Torso: ribcage tapering to the waist, sloping shoulders, neck base ──
    const TORSO: Ring[] = [
      [-0.29, 0.138, 0.102],
      [-0.2, 0.128, 0.094],
      [-0.1, 0.134, 0.1, 0, 0.004],
      [0.02, 0.158, 0.116, 0, 0.008],
      [0.12, 0.17, 0.118, 0, 0.004],
      [0.185, 0.155, 0.1, 0, -0.004],
      [0.218, 0.112, 0.08, 0, -0.008],
      [0.248, 0.074, 0.064, 0, -0.008],
      [0.285, 0.05, 0.052, 0, -0.004],
    ];
    this.torso = new THREE.Group();
    this.root.add(this.torso);
    const onTorso = (mesh: THREE.Mesh) => {
      this.torso.add(mesh);
      return mesh;
    };
    onTorso(part(loft(B(kimono ? TORSO.map((r, i): Ring => (i < 3 ? [r[0], 0.144, 0.106, 0, r[4] ?? 0] : r)) : TORSO), { seg: 16, n: 2.5 }), mt(this.torsoTex(player, kimono, shinobi, straw))));
    // Belt / obi.
    const obi = kimono || shinobi;
    onTorso(
      part(
        loft(B(obi ? [[-0.27, 0.152, 0.114], [-0.18, 0.15, 0.113], [-0.105, 0.15, 0.113]] : [[-0.225, 0.143, 0.108], [-0.17, 0.14, 0.106]]), { seg: 16, n: 2.5, openTop: true, openBottom: true }),
        obi ? mt(foldTex(shinobi ? look.trim : belt, { w: 8, h: 4, every: 8, hem: shade(shinobi ? look.trim : belt, 0.75) }), THREE.DoubleSide) : m(player ? 0x5a3a26 : belt, { side: THREE.DoubleSide }),
        false,
      ),
    );
    if (kimono) {
      const knot = part(loft([[-0.035, 0.05, 0.022], [0, 0.065, 0.034], [0.035, 0.05, 0.022]], { seg: 8, n: 3 }), m(shade(look.cloth2, 0.72)), false);
      knot.position.set(0, -0.185, -0.125 * bulk);
      onTorso(knot);
    }
    if (player) {
      const buckle = box(0.05, 0.05, 0.02, m(0xf0c050), false);
      buckle.position.set(0, -0.198, 0.112);
      onTorso(buckle);
      // Belt pouch on the right hip.
      const pouch = box(0.05, 0.075, 0.07, m(0x6b4629), false);
      pouch.position.set(-0.146, -0.235, 0.03);
      onTorso(pouch);
      // Cowl of the hood lying on the shoulders, scarf at the throat.
      onTorso(part(loft([[0.055, 0.21, 0.178, 0, -0.03], [0.12, 0.208, 0.168, 0, -0.026], [0.18, 0.182, 0.142, 0, -0.018], [0.228, 0.135, 0.112, 0, -0.012], [0.275, 0.088, 0.088, 0, -0.01]], { seg: 14, n: 2.3, openBottom: true }), mt(foldTex(HOOD, { w: 20, h: 9, every: 5, trim: look.trim, hem: shade(HOOD, 0.68) }), THREE.DoubleSide)));
    }
    if (shinobi || player) onTorso(part(loft([[0.215, 0.098, 0.092, 0, 0.004], [0.255, 0.1, 0.098, 0, 0.006], [0.29, 0.082, 0.082, 0, 0.004]], { seg: 12 }), mt(foldTex(look.trim, { w: 12, h: 4, every: 4 }))));
    if (look.armor && kind !== 'shield') {
      // Throat guard: closes the gap between breastplate and mask.
      onTorso(part(loft([[0.17, 0.125, 0.112, 0, 0.0], [0.23, 0.1, 0.1, 0, 0.004], [0.285, 0.082, 0.088, 0, 0.008]], { seg: 12, openBottom: true }), mt(paint(16, 6, (x, y) => (y === 0 ? look.trim : y % 2 ? shade(plate, 0.6) : x % 4 === 0 ? shade(plate, 0.8) : plate)), THREE.DoubleSide)));
    }
    if (kimono) {
      // The collar stands off the neck.
      onTorso(part(loft([[0.17, 0.115, 0.09, 0, -0.012], [0.235, 0.086, 0.078, 0, -0.018], [0.275, 0.07, 0.07, 0, -0.022]], { seg: 12, openTop: true, openBottom: true, gap: [0.75, 0.55, 0.7] }), m(look.trim, { side: THREE.DoubleSide }), false));
    }
    if (kind === 'ronin') {
      // Travelling coat worn open over the kimono.
      const coat = 0x33405f;
      onTorso(part(loft([[-0.4, 0.2, 0.158, 0, -0.012], [-0.24, 0.174, 0.136, 0, -0.008], [-0.05, 0.166, 0.128, 0, -0.004], [0.1, 0.184, 0.132, 0, -0.002], [0.18, 0.166, 0.112, 0, -0.008], [0.232, 0.1, 0.088, 0, -0.014]], { seg: 16, n: 2.5, openTop: true, openBottom: true, gap: [0.66, 0.6, 0.6, 0.62, 0.66, 0.8] }), mt(paint(28, 16, (x, y) => (x === 0 || x === 27 ? 0xd8ccb0 : y === 15 ? shade(coat, 0.6) : Math.abs(x - 13.5) < 2.4 && y > 3 && y < 8 && Math.abs(Math.abs(x - 13.5) + Math.abs(y - 5.5) - 2) < 0.9 ? 0xd8ccb0 : x % 6 === 2 ? shade(coat, 0.72) : x % 6 === 4 ? shade(coat, 1.18) : coat)), THREE.DoubleSide)));
    }
    if (kind === 'archer') {
      // Hip quiver.
      const q = part(loft([[-0.2, 0.034, 0.03], [0.16, 0.05, 0.042]], { seg: 8 }), mt(paint(6, 8, (x, y) => (y === 1 ? 0xd9a93f : x % 3 === 0 ? 0x4a2a1e : 0x6a3c28))));
      q.position.set(-0.12, -0.2, -0.14);
      q.rotation.set(-0.35, 0, -0.5);
      onTorso(q);
      for (const [x, z] of [[-0.016, 0], [0.016, 0.01], [0, -0.016]]) {
        const f2 = box(0.022, 0.1, 0.022, m(0xf0e6cc), false);
        f2.position.set(x, 0.2, z);
        q.add(f2);
      }
    }
    if (shinobi) {
      // A second scabbard across the back, and the long scarf.
      const s2 = part(loft([[-0.26, 0.018, 0.026], [0.26, 0.022, 0.03]], { seg: 8 }), mt(paint(4, 10, (_x, y) => (y === 0 ? 0xd9a93f : y === 3 ? look.trim : 0x1c1a2c))));
      s2.position.set(0.0, 0.02, -0.14);
      s2.rotation.z = 0.75;
      onTorso(s2);
      this.streamer(this.torso, 0.05, 0.25, -0.09, 0.06, 0.15, m(look.trim), -0.18);
      this.streamer(this.torso, -0.02, 0.25, -0.095, 0.055, 0.12, m(shade(look.trim, 0.85)), 0.1);
    }
    if (player) {
      // Loose end of the sash at the left hip.
      this.streamer(this.torso, 0.1, -0.2, 0.1, 0.04, 0.1, m(look.trim), 0.12);
    }
    this.pelvisMesh = part(loft(B([[-0.1, 0.1, 0.085], [-0.05, 0.128, 0.1], [0.04, 0.128, 0.098], [0.08, 0.12, 0.09]]), { seg: 12 }), m(look.skirt === 'none' ? look.cloth2 : player ? shade(look.cloth, 0.8) : look.cloth2), look.skirt === 'none');
    this.root.add(this.pelvisMesh);

    this.neck = new Limb(loft([[0, 0.054, 0.054], [0.5, 0.046, 0.049], [1, 0.047, 0.052]], { seg: 10 }), skin);
    this.root.add(this.neck.mesh);
    this.head = this.buildHead(look, m, mt);
    this.root.add(this.head);

    // ── Arms ──
    // Mail under the plates; the archer has slipped one sleeve off.
    const sleeve = look.armor ? mt(paint(12, 12, (x, y) => shade(look.cloth2, (x + y) % 2 ? 1.45 : 0.75))) : mt(foldTex(player ? 0xdccda6 : look.cloth, { w: 12, h: 8, every: 4 }));
    const upper = () => loft(B([[-0.1, 0.022, 0.026], [-0.05, 0.043, 0.047], [0.08, 0.057, 0.06], [0.3, 0.056, 0.058], [0.75, 0.047, 0.048], [1.03, 0.044, 0.044]]), { seg: 10 });
    this.uArmR = new Limb(upper(), sleeve);
    const bareL = kind === 'archer';
    this.uArmL = new Limb(upper(), bareL ? skin : sleeve);
    let fore: THREE.BufferGeometry[];
    let foreMat: THREE.Material;
    if (kimono) {
      // Wide sleeve, open at the wrist.
      const g = () => loft(B([[-0.04, 0.045, 0.045], [0.2, 0.062, 0.062], [0.62, 0.088, 0.084], [0.8, 0.098, 0.09]]), { seg: 12, openTop: true });
      fore = [g(), g()];
      foreMat = mt(foldTex(look.cloth, { w: 14, h: 8, every: 5, trim: undefined, hem: shade(look.cloth, 0.7), hemRows: 0 }), THREE.DoubleSide);
    } else {
      const guard = look.armor || player;
      const g = () => loft(B(guard ? [[-0.03, 0.046, 0.046], [0.1, 0.05, 0.05], [0.2, 0.06, 0.06], [0.5, 0.056, 0.056], [0.88, 0.043, 0.043], [0.95, 0.034, 0.034]] : [[-0.03, 0.046, 0.046], [0.25, 0.054, 0.053], [0.7, 0.042, 0.042], [1, 0.034, 0.036]]), { seg: 10 });
      fore = [g(), g()];
      foreMat = player ? mt(paint(12, 10, (x, y) => (y >= 8 ? 0xb9a980 : y === 7 || y === 0 ? 0x4a2f1e : x % 6 === 2 && y % 2 === 0 ? 0xd8b878 : 0x855a38))) : look.armor ? mt(paint(12, 9, (x, y) => (y === 7 ? look.trim : y % 3 === 0 ? shade(plate, 0.62) : x % 4 === 0 ? shade(plate, 0.8) : shade(plate, 1.1)))) : mt(shinobi ? paint(10, 10, (x, y) => (y === 8 || y === 1 ? 0x8a8ea0 : (y + (x >> 1)) % 3 === 0 ? 0x4a4468 : 0x25213c)) : wrapTex(straw ? look.cloth : shade(look.cloth, 0.85)));
    }
    this.lArmR = new Limb(fore[0], foreMat);
    this.lArmL = bareL ? new Limb(loft([[-0.03, 0.043, 0.043], [0.25, 0.05, 0.049], [0.45, 0.047, 0.047], [0.5, 0.05, 0.05], [0.92, 0.038, 0.039], [1, 0.034, 0.036]], { seg: 10 }), mt(paint(8, 10, (_x, y) => (y < 5 ? (y === 4 ? 0x2a2024 : 0x3a3a5c) : look.skin)))) : new Limb(fore[1], foreMat);

    // ── Legs ──
    const legCloth = player ? 0x927a5a : look.cloth2;
    // (armour: small plates on cloth over the thigh)
    const thighMat = mt(look.armor ? paint(12, 10, (x, y) => (y === 6 || y === 9 ? shade(look.trim, 0.85) : y > 3 && y < 9 && x % 3 !== 0 ? shade(plate, 0.9) : x % 5 === 0 ? shade(legCloth, 0.75) : legCloth) ) : foldTex(legCloth, { w: 10, h: 8, every: 5 }));
    const thigh = () => loft(B([[-0.08, 0.05, 0.055], [0.04, 0.096, 0.106], [0.35, 0.093, 0.103, 0, 0.005], [0.75, 0.077, 0.083, 0, 0.003], [1.02, 0.063, 0.066]]), { seg: 10 });
    this.thighR = new Limb(thigh(), thighMat);
    this.thighL = new Limb(thigh(), thighMat);
    const boots = player || look.armor;
    const shin = () =>
      loft(
        B(
          boots
            ? [[-0.02, 0.054, 0.056], [0.13, 0.056, 0.062, 0, -0.008], [0.15, 0.071, 0.077, 0, -0.008], [0.24, 0.071, 0.079, 0, -0.012], [0.27, 0.063, 0.074, 0, -0.012], [0.55, 0.056, 0.063, 0, -0.008], [0.86, 0.045, 0.049], [1.05, 0.05, 0.056, 0, 0.008]]
            : [[-0.02, 0.052, 0.054], [0.22, 0.058, 0.07, 0, -0.012], [0.5, 0.051, 0.058, 0, -0.008], [0.84, 0.038, 0.042], [1.05, 0.042, 0.048, 0, 0.004]],
        ),
        { seg: 10 },
      );
    const leather = 0x6e4630;
    const shinMat = player
      ? mt(paint(10, 14, (x, y) => (y >= 12 ? legCloth : y === 11 || y === 10 ? 0x8f6240 : y === 6 || y === 3 ? shade(leather, 0.62) : x === 5 && y < 9 ? shade(leather, 1.25) : leather)))
      : look.armor
        ? mt(paint(12, 14, (x, y) => (y >= 12 ? legCloth : y === 9 ? look.trim : x % 3 === 0 ? shade(plate, 0.6) : shade(plate, 1.12))))
        : mt(shinobi ? paint(10, 14, (x, y) => (y > 10 ? look.cloth2 : (y + (x >> 1)) % 3 === 0 ? 0x4a4468 : 0x25213c)) : wrapTex(straw ? look.cloth : kind === 'spear' ? 0x3f5a62 : 0xd9d0bc));
    this.shinR = new Limb(shin(), shinMat);
    this.shinL = new Limb(shin(), shinMat);
    for (const l of [this.uArmR, this.lArmR, this.uArmL, this.lArmL, this.thighR, this.shinR, this.thighL, this.shinL]) this.root.add(l.mesh);
    // Elbow and knee: a rounded joint closes the gap where two bones meet at an angle.
    for (let i = 0; i < 4; i++) {
      const r = (i < 2 ? 0.047 : 0.064) * bulk;
      const j = part(loft([[-r, r * 0.3, r * 0.3], [-r * 0.7, r * 0.72, r * 0.72], [0, r, r], [r * 0.7, r * 0.72, r * 0.72], [r, r * 0.3, r * 0.3]], { seg: 8 }), i === 1 && bareL ? skin : i < 2 ? sleeve : thighMat, false);
      this.joints.push(j);
      this.root.add(j);
    }
    // Fists: along the forearm, knuckles forward.
    const fist = () => loft([[-0.055, 0.03, 0.032], [-0.03, 0.036, 0.042], [0.012, 0.04, 0.05], [0.042, 0.034, 0.044], [0.052, 0.018, 0.026]], { seg: 8, n: 3 });
    const handC = player ? 0x855a38 : straw ? look.cloth : look.skin;
    // Four fingers wrapped round the grip: shadow lines between them.
    const handMat = mt(paint(12, 6, (x, y) => (y >= 3 && x % 3 === 0 ? shade(handC, 0.62) : y === 2 ? shade(handC, 1.12) : handC)));
    this.handRMesh = part(fist().scale(0.88, 0.95, 0.88), handMat);
    this.handLMesh = part(fist().scale(0.88, 0.95, 0.88), handMat);
    for (const [h, s] of [[this.handRMesh, 1], [this.handLMesh, -1]] as const) {
      const thumb = part(loft([[-0.03, 0.011, 0.012], [0.0, 0.013, 0.015], [0.026, 0.008, 0.01]], { seg: 6 }), m(shade(handC, 1.08)), false);
      thumb.position.set(s * 0.024, 0.002, 0.034);
      thumb.rotation.set(0.5, 0, s * 0.5);
      h.add(thumb);
    }
    this.handRMesh = baked(this.handRMesh, gone, this.mats);
    this.handLMesh = baked(this.handLMesh, gone, this.mats);
    // Shoes: heel to toe along +z.
    const sole = boots ? 0x54382a : straw ? look.cloth2 : 0xe6dfd0;
    const footMat = straw ? m(look.cloth2) : boots ? m(sole) : mt(paint(8, 10, (x, y) => (y === 3 || y === 4 ? 0x8a6a40 : x === 0 || x === 7 ? 0xa8894e : sole)));
    const foot = () =>
      part(
        turned(
          loft([[-0.09, 0.024, 0.026, 0, -0.03], [-0.065, 0.04, 0.044, 0, -0.044], [0.0, 0.043, 0.048, 0, -0.048], [0.07, 0.05, 0.034, 0, -0.034], [0.13, 0.047, 0.026, 0, -0.026], [0.17, 0.028, 0.017, 0, -0.018]], { seg: 10, n: 2.6 }),
          new THREE.Matrix4().makeRotationX(Math.PI / 2),
        ),
        footMat,
      );
    this.footRMesh = foot();
    this.footLMesh = foot();
    for (const x of [this.handRMesh, this.handLMesh, this.footRMesh, this.footLMesh]) this.root.add(x);

    // ── Worn over the hips: tunic skirt, hakama, tassets ──
    if (look.skirt !== 'none') {
      const k = bulk;
      // The spearman has his hakama tucked up for the march.
      const hem = kind === 'spear' ? 0.76 : 1;
      if (kimono) {
        this.drape = new Drape(
          [
            { y: 0.1, rx: 0.142 * k, rz: 0.108 * k, leg: 0.03 },
            { y: -0.04, rx: 0.165 * k, rz: 0.132 * k, leg: 0.09 * k },
            { y: -0.2, rx: 0.185 * k, rz: 0.15 * k, leg: 0.108 * k },
            { y: -0.35 * hem, rx: 0.2 * k, rz: 0.164 * k, leg: 0.112 * k },
            { y: -0.48 * hem, rx: 0.2 * k, rz: 0.162 * k, leg: 0.11 * k },
            { y: -0.6 * hem, rx: 0.194 * k, rz: 0.156 * k, leg: 0.106 * k },
          ],
          // Wide knife pleats that run unbroken to the hem.
          mt(foldTex(look.cloth2, { w: 40, h: 16, every: 8, deep: true, hem: shade(look.cloth2, 0.6), hemRows: 0 }), THREE.DoubleSide),
          24,
          0.42,
        );
      } else if (look.armor) {
        this.drape = new Drape(
          [
            { y: 0.08, rx: 0.155 * k, rz: 0.12 * k, leg: 0.03 },
            { y: -0.02, rx: 0.178 * k, rz: 0.142 * k, leg: 0.09 * k },
            { y: -0.14, rx: 0.198 * k, rz: 0.162 * k, leg: 0.108 * k },
            { y: -0.28, rx: 0.214 * k, rz: 0.18 * k, leg: 0.116 * k },
          ],
          mt(paint(35, 12, (x, y) => (x % 7 === 0 ? 0x1c181e : y === 11 ? look.trim : y === 5 ? shade(plate, 0.45) : y === 4 ? (x % 2 ? lace : plate) : y === 0 || y === 6 ? shade(plate, 1.35) : plate)), THREE.DoubleSide),
        );
      } else if (shinobi) {
        this.drape = new Drape(
          [
            { y: 0.09, rx: 0.138 * k, rz: 0.104 * k, leg: 0.03 },
            { y: -0.02, rx: 0.156 * k, rz: 0.126 * k, leg: 0.092 * k },
            { y: -0.17, rx: 0.176 * k, rz: 0.146 * k, leg: 0.1 * k },
          ],
          mt(foldTex(look.cloth, { w: 28, h: 8, every: 7, trim: look.trim, hem: shade(look.cloth, 0.7) }), THREE.DoubleSide),
        );
      } else {
        this.drape = new Drape(
          [
            { y: 0.08, rx: 0.14 * k, rz: 0.106 * k, leg: 0.03 },
            { y: -0.03, rx: 0.17 * k, rz: 0.142 * k, leg: 0.1 * k },
            { y: -0.14, rx: 0.184 * k, rz: 0.156 * k, leg: 0.112 * k },
            { y: -0.27, rx: 0.2 * k, rz: 0.166 * k, leg: 0.11 * k },
          ],
          mt(foldTex(look.cloth, { w: 32, h: 9, every: 5, trim: look.trim, hem: shade(look.cloth, 0.72) }), THREE.DoubleSide),
        );
      }
      this.skirt = this.drape.mesh;
      this.root.add(this.skirt);
    }
    if (look.cape !== null) {
      this.cape = new Cape((player ? 0.56 : 0.68) * bulk, player ? 0.78 : 1.0, mt(paint(22, 20, (x, y) => (y >= 18 ? (player ? look.trim : 0xd9a93f) : x === 0 || x === 21 ? (player ? 0xe6dcb8 : 0xd9a93f) : MON(x, y, player) ? 0xf0e6cc : y === 17 ? shade(look.cape!, 0.7) : y === 1 || y === 2 ? shade(look.cape!, 1.3) : [4, 11, 17].some((q) => Math.abs(x - 10.5 - (q - 10.5) * (0.55 + y * 0.03)) < 0.95) ? shade(look.cape!, 0.6) : [6, 13, 19].some((q) => Math.abs(x - 10.5 - (q - 10.5) * (0.55 + y * 0.03)) < 1.1) ? shade(look.cape!, 1.42) : player && x > 13 && x < 17 && y > 11 && y < 15 ? (x === 14 || y === 12 ? 0x5a6a48 : 0x6f8458) : look.cape!)), THREE.DoubleSide));
      this.root.add(this.cape.group);
    }
    if (kind === 'boss') {
      // Fur-dark mantle roll the cloak hangs from.
      onTorso(part(loft([[0.13, 0.215, 0.165, 0, -0.03], [0.18, 0.2, 0.158, 0, -0.03], [0.225, 0.15, 0.125, 0, -0.03]], { seg: 14, openTop: true, openBottom: true, gap: [0.95, 0.9, 0.85] }), mt(foldTex(look.cape!, { w: 20, h: 5, every: 3, hem: shade(look.cape!, 0.6) }), THREE.DoubleSide)));
    }
    if (look.armor) {
      // Shoulder guards (sode): curved, laced plates hanging over the upper arm.
      for (let i = 0; i < 2; i++) {
        const geo = turned(loft(B([[-0.17, 0.1, 0.1], [-0.05, 0.096, 0.096], [0.045, 0.078, 0.078], [0.07, 0.05, 0.05]]), { seg: 8, openTop: true, openBottom: true, gap: [2.0, 2.0, 1.9, 1.7] }), new THREE.Matrix4().makeRotationY(((i === 0 ? 1 : -1) * Math.PI) / 2));
        const pad = part(geo, mt(paint(12, 12, (x, y) => (y === 11 ? look.trim : y === 5 ? shade(plate, 0.45) : y === 4 ? (x % 2 ? lace : plate) : y === 0 || y === 6 ? shade(plate, 1.35) : plate)), THREE.DoubleSide));
        this.shoulderPads.push(pad);
        this.root.add(pad);
      }
      const lacquer = plate;
      // Cuirass (dō).
      this.chestPlate = part(loft(B(TORSO.slice(1, 7), bulk, 0.014), { seg: 16, n: 2.7, openTop: true, openBottom: true }), mt(paint(28, 14, (x, y) => {
        const d = Math.abs(x - 13.5);
        const plate = kind === 'boss' ? 0x3a2228 : lacquer;
        // Lacquered breastplate: one laced band at the top, one at the waist, a crest on the chest.
        if (y === 0 || y === 13) return look.trim;
        if (y === 1) return x % 2 ? look.trim : shade(plate, 0.6);
        if (kind === 'boss' && d + Math.abs(y - 5) * 1.2 < 2.9) return look.trim;
        if (y === 10) return shade(plate, 0.55);
        return y < 4 || d > 10 ? shade(plate, 1.05) : d < 5 ? shade(plate, 1.32) : shade(plate, 1.18);
      }), THREE.DoubleSide));
      this.root.add(this.chestPlate);
    }

    // Contact shadow: a soft-edged dark patch that ties the feet to the ground in any light.
    const blob = new THREE.Mesh(BLOB_GEO, BLOB_MAT);
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.014;
    blob.scale.set(0.3 * bulk, 0.24 * bulk, 1);
    blob.renderOrder = 1;
    blob.name = 'blob';
    this.root.add(blob);

    const wb = buildWeapon(look.weapon);
    this.weapon = wb.group;
    this.weaponTip = wb.tip;
    this.weaponBase = wb.base;
    this.root.add(this.weapon);
    if (look.weapon === 'shortsword' || look.weapon === 'katana' || look.weapon === 'wakizashi') {
      const L = look.weapon === 'katana' ? 0.74 : look.weapon === 'wakizashi' ? 0.52 : 0.66;
      const curve = look.weapon === 'shortsword' ? 0 : 0.06;
      const rings: Ring[] = [0, 0.33, 0.66, 0.95, 1].map((u) => [0.02 + L * u, u === 1 ? 0.008 : 0.019, u === 1 ? 0.018 : player ? 0.046 - 0.008 * u : 0.029, 0, -curve * u * u]);
      const c = player ? 0x5a3a26 : kind === 'boss' ? 0x5a1218 : 0x2a2430;
      this.scabbard = part(loft(rings, { seg: 8 }), mt(paint(4, 10, (_x, y) => (y === 0 || y === 9 ? 0xd9a93f : y === 7 && !player ? look.trim : c))));
      this.root.add(this.scabbard);
    }
    this.offKind = look.offhand;
    const oh = buildOffhand(look.offhand, look);
    this.offhand = oh?.group ?? null;
    this.offTip = oh?.tip ?? 0;
    this.offBase = oh?.base ?? 0;
    if (oh?.bowString) {
      this.bowString = oh.bowString;
      this.bowTips = oh.bowTips!;
    }
    if (this.offhand) this.root.add(this.offhand);

    if (player) {
      this.rangerBow = buildRangerBow();
      this.root.add(this.rangerBow.group);
      const q = part(loft([[-0.25, 0.04, 0.036], [-0.1, 0.05, 0.044], [0.24, 0.058, 0.05], [0.26, 0.05, 0.044]], { seg: 10 }), mt(paint(8, 12, (x, y) => (y === 1 || y === 9 ? 0xd8b878 : (x + y) % 7 === 0 ? 0x5a3a26 : 0x7a5232))));
      for (const [fx, fz, c] of [[-0.02, 0.012, 0xf4eedc], [0.018, 0.016, 0xc8402f], [0.004, -0.018, 0xf4eedc]] as const) {
        const fletch = box(0.026, 0.11, 0.026, m(c), false);
        fletch.position.set(fx, 0.3, fz);
        q.add(fletch);
      }
      this.quiver = baked(q, gone, this.mats);
      this.root.add(this.quiver);
    }
    if (kind === 'player' || kind === 'archer') {
      const geo = new THREE.BoxGeometry(0.02, 0.8, 0.02);
      geo.translate(0, 0.4, 0);
      const arrow = new THREE.Mesh(geo, m(0xf0e2bc));
      this.nocked = arrow;
      this.root.add(arrow);
    }

    const glintMat = new THREE.SpriteMaterial({ map: glintTex, color: 0x66aaff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
    this.glintSprite = new THREE.Sprite(glintMat);
    this.glintSprite.scale.setScalar(0.01);
    this.root.add(this.glintSprite);

    // Everything that is rigid within a group is drawn in one go.
    const moving = new Set<THREE.Object3D>([this.torso.children[0], ...this.streamers.map((st) => st.links[0])]);
    if (this.hatMesh) moving.add(this.hatMesh);
    for (const g of [this.torso, this.head, this.weapon, this.offhand, this.rangerBow?.group]) {
      if (!g) continue;
      const r = fuse(g, (o) => moving.has(o) || o.name === 'face');
      // (steel keeps its own glow when the body flashes)
      if (g === this.torso || g === this.head) this.mats.push(...r.made.filter((q) => q.emissive.getHex() === 0));
      for (const q of r.gone) gone.add(q);
    }
    const used = new Set<THREE.Material>();
    this.root.traverse((o) => {
      const q = (o as THREE.Mesh).material;
      if (q && !Array.isArray(q)) used.add(q);
    });
    for (const q of gone) {
      if (used.has(q)) continue;
      (q as THREE.MeshToonMaterial).map?.dispose();
      q.dispose();
      const at = this.mats.indexOf(q as THREE.MeshToonMaterial);
      if (at >= 0) this.mats.splice(at, 1);
    }

    this.root.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).receiveShadow = false;
    });
  }

  /** Loose cloth ends: short chains that trail behind the motion and flap in the wind. */
  private readonly streamers: { links: THREE.Object3D[]; ang: number; vel: number; out: number; ph: number }[] = [];
  private streamer(parent: THREE.Object3D, x: number, y: number, z: number, width: number, link: number, mat: THREE.Material, out: number): void {
    const links: THREE.Object3D[] = [];
    let at = parent;
    for (let i = 0; i < 3; i++) {
      const j = new THREE.Group();
      if (i === 0) j.position.set(x, y, z);
      else j.position.y = -link;
      const b = box(width * (1 - i * 0.12), link * 1.08, 0.009, mat, i > 0 || width > 0.04);
      b.position.y = -link / 2;
      j.add(b);
      at.add(j);
      links.push(j);
      at = j;
    }
    this.streamers.push({ links, ang: 0.2, vel: 0, out, ph: this.streamers.length * 1.7 });
  }

  private readonly lastAt = new THREE.Vector3();
  private lastFacing = 0;
  private lively = 0;
  private started = false;
  /** Cloth ends and eyelids: everything that lives on its own clock. */
  private live(dt: number, lying: boolean): void {
    const r = this.root;
    if (!this.started) {
      this.lastAt.copy(r.position);
      this.lastFacing = r.rotation.y;
      this.started = true;
    }
    if (dt <= 0) return;
    const a = r.rotation.y;
    const fwd = Math.max(-8, Math.min(8, ((r.position.x - this.lastAt.x) * Math.sin(a) + (r.position.z - this.lastAt.z) * Math.cos(a)) / dt));
    const turn = Math.max(-8, Math.min(8, Math.atan2(Math.sin(a - this.lastFacing), Math.cos(a - this.lastFacing)) / dt));
    this.lastAt.copy(r.position);
    this.lastFacing = a;
    this.lively += dt;
    for (const s of this.streamers) {
      const goal = lying ? 0.05 : 0.16 + Math.max(-0.1, Math.min(1.1, fwd * 0.17)) + Math.abs(turn) * 0.05;
      const n = Math.ceil(dt / 0.012);
      for (let i = 0; i < n; i++) {
        s.vel += ((goal - s.ang) * 120 - s.vel * 11) * (dt / n);
        s.ang = Math.max(-0.2, Math.min(1.5, s.ang + s.vel * (dt / n)));
      }
      s.links.forEach((l, i) => {
        const flap = Math.sin(this.lively * (4 + Math.abs(fwd)) - i * 1.2 + s.ph) * (0.05 + 0.03 * Math.min(6, Math.abs(fwd)));
        l.rotation.set((i === 0 ? s.ang : s.ang * 0.18) + flap, 0, i === 0 ? s.out - turn * 0.04 : flap * 0.6);
      });
    }
    // Blink every few seconds; eyes stay shut on the dead and for a moment when struck.
    if (this.eyes) {
      this.blink -= dt;
      if (this.blink < -0.11) this.blink = 2.2 + Math.random() * 3;
      const map = this.blink < 0 || this.wince > 0 || this.wear >= 3 ? this.eyes.shut : this.eyes.open;
      this.wince = Math.max(0, this.wince - dt);
      if (this.eyes.mat.map !== map) this.eyes.mat.map = map;
    }
  }
  private eyes: { mat: THREE.MeshToonMaterial; open: THREE.Texture; shut: THREE.Texture } | null = null;
  private blink = Math.random() * 3;
  private wince = 0;
  private wear = 0;
  private stains = 0;
  private hatMesh: THREE.Object3D | null = null;

  /** Signs of a long fight: blood where the blows land (`side` −1 right … 1 left, seen from inside). */
  bloody(side: number, amount: number): void {
    this.wince = 0.25;
    for (const mesh of [this.torso.children[0], this.chestPlate, this.skirt] as (THREE.Mesh | null)[]) {
      const tex = (mesh?.material as THREE.MeshToonMaterial | undefined)?.map as THREE.DataTexture | null | undefined;
      if (!tex || this.stains > 34) continue;
      const { width: w, height: h } = tex.image;
      const data = tex.image.data as Uint8Array;
      const cx = Math.round(w * (0.5 + side * 0.14 + (Math.random() - 0.5) * 0.2));
      const cy = Math.round(h * (0.35 + Math.random() * 0.4));
      for (let k = 0; k < amount; k++) {
        const x = Math.max(0, Math.min(w - 1, cx + Math.round((Math.random() - 0.5) * 3)));
        const y = Math.max(0, Math.min(h - 1, cy - (k >> 1)));
        const i = (y * w + x) * 4;
        const c = k % 3 ? 0xb0181e : 0x740c14;
        data[i] = c >> 16;
        data[i + 1] = (c >> 8) & 255;
        data[i + 2] = c & 255;
        this.stains++;
      }
      tex.needsUpdate = true;
    }
  }

  /** Damage shows on the outfit: a hat knocked askew, a shoulder plate torn away. */
  setHealth(frac: number): void {
    const stage = frac <= 0 ? 3 : frac < 0.35 ? 2 : 0;
    if (stage <= this.wear) return;
    this.wear = stage;
    if (this.hatMesh) this.hatMesh.rotation.set(-0.16, 0, 0.2);
    if (this.shoulderPads[0]) this.shoulderPads[0].visible = false;
  }

  /** What is drawn on the torso, once around (32 columns, front centre in the middle). */
  private torsoTex(player: boolean, kimono: boolean, shinobi: boolean, straw: boolean): THREE.DataTexture {
    const L = this.look;
    const c = L.cloth;
    const dark = shade(c, 0.74);
    const lite = shade(c, 1.12);
    return paint(32, 24, (x, y) => {
      const d = Math.abs(x - 15.5);
      if (straw) return (x + (y >> 1)) % 4 === 0 ? shade(c, 0.74) : y % 8 === 7 ? L.trim : (x * 7 + y * 3) % 11 === 0 ? lite : c;
      if (player) {
        // Laced tunic front, quiver strap over the left shoulder.
        const strap = 15.5 + (y - 9) * 0.62;
        if (d < 9 && Math.abs(x - strap) < 1.1) return Math.abs(x - strap) < 0.5 ? 0x8a5c38 : 0x5a3a26;
        if (d < 1 && y > 4 && y < 15) return y % 2 ? 0xd8c49a : dark;
        if (d < 2 && y > 3 && y < 16) return dark;
      }
      if (kimono) {
        // V of skin, white under-collar, left side folded over the right.
        // Family crest between the shoulder blades.
        const bx = Math.min(x, 31 - x);
        if (bx < 3 && y >= 5 && y <= 9 && bx + Math.abs(y - 7) < 3 && !(bx === 0 && y === 7)) return L.trim;
        if (this.kind === 'spear' && y < 15 && bx < 8 && Math.abs(bx - Math.abs(y - 7) * 0.9) < 0.75) return 0xe8dcc0; // tasuki cords
        const v = 6.5 - y;
        if (y < 7 && d < v * 0.42) return shade(L.skin, y < 3 ? 0.72 : 0.94);
        if (y < 8 && d < v * 0.42 + 1.3) return L.trim;
        const fold = 15.5 - (y - 7) * 0.5;
        if (y >= 7 && y < 19 && Math.abs(x - fold) < 0.8) return dark;
      }
      if (shinobi && y < 12) {
        const v = 9 - y;
        if (Math.abs(d - Math.max(0, v * 0.5)) < 0.8) return L.trim;
      }
      if (L.armor) return shade(L.cloth2, (x + y) % 6 === 0 ? 0.7 : 1);
      // Folds gather toward the belt.
      if (player && (d > 11 || y === 17)) return shade(c, 0.8);
      if (this.kind === 'archer' && d < 7.5 && y > 3 && y < 14) return y === 4 || y === 13 || d > 6.4 ? 0x20243c : (y - 4) % 3 === 0 ? 0x2c3456 : 0x3a4470;
      const f = (x + (y > 14 ? 1 : 0)) % 6;
      return y > 10 && f === 0 ? dark : y > 7 && f === 2 ? lite : d > 14 ? shade(c, 0.9) : c;
    });
  }

  /** A modelled head (jaw, nose, ears) with a painted face, plus the headgear that tells types apart. */
  private buildHead(look: Look, m: (c: number, o?: Parameters<typeof toonMat>[1]) => THREE.MeshToonMaterial, mt: (t: THREE.DataTexture, side?: THREE.Side) => THREE.MeshToonMaterial): THREE.Group {
    const g = new THREE.Group();
    const kind = this.kind;
    const hair = kind === 'player' ? 0x5a3a24 : 0x2a2226;
    const HEAD: Ring[] = [
      [-0.128, 0.034, 0.034, 0, 0.046],
      [-0.11, 0.049, 0.062, 0, 0.03],
      [-0.07, 0.068, 0.088, 0, 0.012],
      [-0.01, 0.084, 0.102, 0, 0.0],
      [0.05, 0.091, 0.11, 0, -0.008],
      [0.095, 0.08, 0.098, 0, -0.012],
      [0.125, 0.046, 0.055, 0, -0.006],
      [0.134, 0.012, 0.014, 0, -0.006],
    ];
    /** A shell that follows the head at `grow` metres, between two heights. */
    const shell = (y0: number, y1: number, grow: number, o: Parameters<typeof loft>[1] = {}, steps = 4): THREE.BufferGeometry => {
      const rings: Ring[] = [];
      for (let i = 0; i <= steps; i++) {
        const y = y0 + ((y1 - y0) * i) / steps;
        let k = 0;
        while (k < HEAD.length - 2 && HEAD[k + 1][0] < y) k++;
        const u = Math.max(0, Math.min(1, (y - HEAD[k][0]) / (HEAD[k + 1][0] - HEAD[k][0])));
        const mix = (n: 1 | 2 | 4) => (HEAD[k][n] ?? 0) + ((HEAD[k + 1][n] ?? 0) - (HEAD[k][n] ?? 0)) * u;
        rings.push([y, mix(1) + grow, mix(2) + grow, 0, mix(4)]);
      }
      return loft(rings, { seg: 14, n: 2.3, ...o });
    };
    const add = (mesh: THREE.Mesh, x = 0, y = 0, z = 0) => {
      mesh.position.set(x, y, z);
      g.add(mesh);
      return mesh;
    };
    const armoured = look.hat === 'kabuto' || look.hat === 'kabutoBoss';
    const boss = look.hat === 'kabutoBoss';
    if (look.hat === 'straw') {
      add(part(loft([[-0.12, 0.05, 0.05], [-0.08, 0.09, 0.09], [0.03, 0.11, 0.11], [0.1, 0.085, 0.085], [0.13, 0.03, 0.03]], { seg: 12 }), mt(paint(24, 12, (x, y) => (y === 9 || y === 10 ? look.trim : Math.abs(Math.abs(x - 11.5) - 2.5) < 0.8 && y === 5 ? 0x3a2a1c : (x + y) % 4 === 0 ? shade(look.skin, 0.8) : look.skin)))));
      add(part(loft([[0.05, 0.2, 0.2], [0.06, 0.2, 0.2], [0.13, 0.08, 0.08], [0.17, 0.01, 0.01]], { seg: 12 }), mt(foldTex(0xd8b468, { w: 24, h: 4, every: 3 }))));
      return g;
    }
    const spec: FaceSpec = {
      skin: look.skin,
      hair,
      hairline: look.hat === 'band' ? 4 : 3,
      eye: armoured ? (boss ? 0xff5a30 : 0xffb050) : kind === 'player' ? 0x3f6a3a : 0x4a2c1c,
      glow: armoured,
      brow: hair,
      beard: kind === 'ronin' || kind === 'shield' ? shade(look.skin, 0.66) : undefined,
      band: look.hat === 'band' ? 0xe04030 : undefined,
      browTilt: kind === 'ronin' || kind === 'duelist' || kind === 'player' ? -1 : kind === 'archer' ? 1 : 0,
      scar: kind === 'ronin',
      old: kind === 'shield',
    };
    const faceMat = mt(faceTex(spec));
    const lids = faceTex({ ...spec, closed: true });
    this.textures.push(lids);
    this.eyes = { mat: faceMat, open: faceMat.map!, shut: armoured ? faceMat.map! : lids };
    const headMesh = add(part(loft(HEAD, { seg: 16, n: 2.3 }), faceMat));
    headMesh.name = 'face';
    // Nose bridge and ears, when nothing covers them.
    if (!armoured && look.hat !== 'hood' && look.hat !== 'mask') {
      const nose = add(part(loft([[-0.022, 0.014, 0.014, 0, 0.004], [-0.012, 0.015, 0.018, 0, 0.006], [0.03, 0.007, 0.008, 0, -0.004]], { seg: 6 }), m(shade(look.skin, 1.06)), false), 0, -0.026, 0.1);
      nose.name = 'nose';
      for (const x of [-1, 1]) add(part(loft([[-0.026, 0.006, 0.01], [0.0, 0.009, 0.017], [0.022, 0.007, 0.013]], { seg: 6 }), m(shade(look.skin, 0.9)), false), x * 0.086, -0.008, -0.004);
      // Real hair: a mass over the skull, down to the nape, clear of the face and ears.
      add(part(loft(
        [[-0.092, 0.052, 0.062, 0, -0.022], [-0.055, 0.076, 0.088, 0, -0.014], [-0.015, 0.093, 0.108, 0, -0.008], [0.022, 0.1, 0.116, 0, -0.01], [0.06, 0.101, 0.119, 0, -0.012], [0.1, 0.088, 0.105, 0, -0.016], [0.137, 0.04, 0.05, 0, -0.018]],
        { seg: 16, n: 2.3, gap: [2.2, 2.0, 1.78, 1.5, 1.15, 0.85, 0.3] },
      ), mt(paint(20, 8, (x, y) => (kind === 'shield' && x % 5 === 1 ? 0x6a6468 : (x + (y >> 1)) % 4 === 0 ? shade(hair, 1.55) : (x + y) % 5 === 2 ? shade(hair, 0.75) : hair)), THREE.DoubleSide), false));
    }
    switch (look.hat) {
      case 'hood': {
        // A cloth hood framing the face, with a soft point behind; scarf up over nose and mouth.
        const c = HOOD;
        add(
          part(
            loft(
              [[-0.16, 0.096, 0.098, 0, -0.014], [-0.08, 0.108, 0.118, 0, -0.016], [0.01, 0.108, 0.122, 0, -0.014], [0.08, 0.104, 0.12, 0, -0.014], [0.122, 0.078, 0.096, 0, -0.02], [0.144, 0.028, 0.044, 0, -0.026]],
              { seg: 16, gap: [0.72, 0.82, 0.84, 0.74, 0.42, 0.05] },
            ),
            mt(paint(20, 12, (x, y) => (x === 0 || x === 19 ? 0xe6dcb8 : y >= 10 ? shade(c, 0.7) : x === 9 || x === 10 ? shade(c, 0.74) : (x + (y >> 2)) % 5 === 0 ? shade(c, 0.86) : c)), THREE.DoubleSide),
          ),
        );
        // The hood's slack lies folded at the nape.
        const tail = add(part(loft([[-0.05, 0.05, 0.018], [-0.01, 0.075, 0.032], [0.035, 0.05, 0.02]], { seg: 10 }), m(shade(c, 0.85)), false), 0, -0.13, -0.125);
        tail.rotation.x = -0.35;
        add(part(shell(-0.127, -0.022, 0.011, { openTop: true }), mt(foldTex(look.trim, { w: 18, h: 6, every: 6 }), THREE.DoubleSide)));
        break;
      }
      case 'jingasa':
      case 'jingasaDark': {
        const light = look.hat === 'jingasa';
        const c = light ? 0xe0b860 : 0x3c3638;
        const rim = light ? 0xb98a3c : 0xc8a048;
        this.hatMesh = add(
          part(
            loft([[0.052, 0.285, 0.285], [0.064, 0.29, 0.29], [0.1, 0.215, 0.215], [0.15, 0.115, 0.115], [0.182, 0.04, 0.04], [0.19, 0.008, 0.008]], { seg: 16 }),
            mt(paint(32, 8, (x, y) => (light && ((x === 9 && y > 3) || (x === 24 && y > 5)) ? 0x8a6a34 : y >= 7 ? rim : !light && y === 3 && Math.abs(x - 15.5) < 3 ? rim : x % 4 === 0 ? shade(c, 0.78) : c))),
          ),
          0,
          0.01,
          0,
        );
        // Chin cord.
        const cord = m(light ? 0xe6dcc4 : 0xb8402f);
        for (const x of [-1, 1]) {
          const l = new Limb(boneGeo(0.011), cord, false);
          l.place(S.tmp.set(x * 0.093, 0.06, 0.022), S.tmp2.set(x * 0.03, -0.122, 0.062));
          g.add(l.mesh);
        }
        break;
      }
      case 'bowl': {
        // Foot soldier's iron cap with a short neck flap and a brow plate.
        add(part(loft([[0.028, 0.112, 0.128, 0, -0.006], [0.07, 0.112, 0.128, 0, -0.008], [0.115, 0.092, 0.106, 0, -0.012], [0.15, 0.052, 0.06, 0, -0.014], [0.164, 0.014, 0.016, 0, -0.014]], { seg: 16, openBottom: true }), mt(paint(28, 8, (x, y) => (y >= 7 ? 0x8a8078 : x % 4 === 0 ? 0x2a282e : x % 4 === 1 ? 0x6a6872 : 0x4c4a54)), THREE.DoubleSide)));
        add(part(loft([[-0.085, 0.15, 0.155, 0, -0.03], [-0.02, 0.124, 0.135, 0, -0.018], [0.04, 0.114, 0.13, 0, -0.008]], { seg: 14, openTop: true, openBottom: true, gap: [1.35, 1.25, 1.15] }), mt(paint(24, 6, (x, y) => (y === 5 ? look.trim : x % 6 === 0 ? 0x3a2a22 : 0x6e4c34)), THREE.DoubleSide)));
        const brow = add(box(0.12, 0.034, 0.012, steelMat(0xb8bcc6)), 0, 0.045, 0.122);
        brow.rotation.x = -0.12;
        break;
      }
      case 'kabuto':
      case 'kabutoBoss': {
        const bowl = boss ? 0x3a2226 : 0x34343e;
        const gold = m(0xf0c050);
        add(part(loft([[0.03, 0.122, 0.134], [0.075, 0.124, 0.136], [0.13, 0.1, 0.112], [0.17, 0.055, 0.062], [0.185, 0.02, 0.022]], { seg: 16, openBottom: true }), mt(paint(32, 8, (x, y) => (y >= 7 ? 0xd9a93f : x % 4 === 0 ? shade(bowl, 0.6) : shade(bowl, x % 4 === 1 ? 1.7 : 1.15))), THREE.DoubleSide)));
        // Visor, neck guard flaring over the shoulders, turned-back wings.
        const visor = add(part(loft([[-0.01, 0.142, 0.075], [0.004, 0.128, 0.06]], { seg: 12, n: 2.4 }), m(shade(bowl, 1.3))), 0, 0.042, 0.092);
        visor.rotation.x = 0.35;
        add(part(loft([[-0.182, 0.232, 0.222, 0, -0.04], [-0.13, 0.208, 0.203, 0, -0.03], [-0.07, 0.175, 0.178, 0, -0.022], [-0.01, 0.146, 0.156, 0, -0.012], [0.045, 0.126, 0.138]], { seg: 16, openTop: true, openBottom: true, gap: [1.25, 1.15, 1.1, 1.05, 1.0] }), mt(paint(28, 12, (x, y) => (y === 11 ? look.trim : y % 6 === 5 ? shade(look.cloth, 0.3) : y % 6 === 4 && x % 2 ? (boss ? 0x1a1216 : shade(look.trim, 0.62)) : shade(look.cloth, y % 6 === 0 ? 0.95 : 0.7))), THREE.DoubleSide)));
        for (const x of [-1, 1]) {
          const w = add(box(0.05, 0.075, 0.014, m(look.cloth)), x * 0.142, 0.03, 0.062);
          w.rotation.set(0, x * 0.7, x * 0.12);
        }
        // Iron half-mask with a white moustache; bared teeth on the general's.
        add(part(shell(-0.128, -0.026, 0.01, { openTop: true }), mt(paint(28, 8, (x, y) => {
          const d = Math.abs(x - 13.5);
          if (boss && y === 4 && d < 4) return x % 2 ? 0xf6efe0 : 0x1a1216;
          if (y === 2 && d > 1 && d < 4.5) return 0xe8e0d0;
          return y === 0 ? 0xc99a3a : (boss ? 0x7a2226 : 0x3a3a44);
        }), THREE.DoubleSide)));
        add(part(loft([[-0.02, 0.018, 0.02], [0.02, 0.01, 0.01]], { seg: 6 }), m(boss ? 0x8a2a2e : 0x4a4a56), false), 0, -0.026, 0.108);
        // Crest: antler blades for the armoured samurai, a great crescent for the general.
        const n = boss ? 5 : 3;
        for (const x of [-1, 1])
          for (let i = 0; i < n; i++) {
            const a = (boss ? 0.55 : 0.28) + i * (boss ? 0.3 : 0.12);
            const R = boss ? 0.16 : 0.0;
            const h = boss ? 0.075 : 0.085;
            const horn = add(part(loft([[-h / 2, 0.022 - i * (boss ? 0.0035 : 0.004), 0.007], [h / 2, 0.019 - i * (boss ? 0.0035 : 0.004), 0.007]], { seg: 6, n: 3 }), gold));
            if (boss) {
              horn.position.set(x * Math.sin(a + 0.35) * R * 0.95, 0.245 - Math.cos(a + 0.35) * R * 0.9, 0.128);
              horn.rotation.z = x * (-(Math.PI / 2) + a + 0.35);
              horn.name = 'armor';
            } else {
              horn.position.set(x * (0.032 + i * 0.026 + i * i * 0.004), 0.13 + i * 0.072, 0.122);
              horn.rotation.z = -x * a * 1.25;
            }
          }
        const disc = add(part(loft([[-0.022, 0.012, 0.008], [0, 0.024, 0.012], [0.022, 0.012, 0.008]], { seg: 8 }), gold), 0, 0.092, 0.135);
        if (boss) disc.name = 'armor';
        break;
      }
      case 'mask': {
        // Shinobi wrap: cloth over hair and mouth, eyes free, a red brow guard with loose tails.
        const c = look.cloth;
        const cm = mt(foldTex(c, { w: 18, h: 6, every: 6 }), THREE.DoubleSide);
        add(part(shell(-0.127, -0.03, 0.01, { openTop: true }), cm));
        add(part(shell(0.026, 0.133, 0.012, { openBottom: true }), cm));
        add(part(shell(-0.05, 0.05, 0.011, { openTop: true, openBottom: true, gap: [0.95, 0.95, 0.95, 0.95, 0.95] }), cm));
        add(part(shell(0.034, 0.066, 0.017, { openTop: true, openBottom: true }, 2), m(look.trim, { side: THREE.DoubleSide })));
        const plateMesh = add(box(0.075, 0.03, 0.012, steelMat(0xcfd6de)), 0, 0.05, 0.118);
        plateMesh.rotation.x = -0.1;
        for (const x of [0, 1]) {
          this.streamer(g, -0.012 + x * 0.03, 0.05, -0.13, 0.03, 0.085 - x * 0.015, m(shade(look.trim, 1 - x * 0.15)), x ? 0.16 : -0.12);
        }
        break;
      }
      case 'band': {
        // Archer: topknot and headband tails.
        const knot = add(part(loft([[-0.05, 0.018, 0.018], [-0.01, 0.024, 0.022], [0.05, 0.02, 0.018], [0.07, 0.008, 0.008]], { seg: 8 }), m(hair)), 0, 0.14, -0.045);
        knot.rotation.x = -0.9;
        add(part(shell(0.036, 0.07, 0.006, { openTop: true, openBottom: true }, 2), m(0xe04030, { side: THREE.DoubleSide })));
        for (const x of [0, 1]) {
          this.streamer(g, -0.012 + x * 0.028, 0.055, -0.128, 0.028, 0.09 - x * 0.015, m(x ? 0xb8342a : 0xe04030), x ? 0.15 : -0.1);
        }
        break;
      }
    }
    void FACE_W;
    void FACE_H;
    g.scale.setScalar(1.08);
    return g;
  }

  /** Solve IK and place every part for `pose`. `dt` is simulation time (0 during hit-stop / pause). */
  applyPose(p: Pose, _speed: number, dt: number): void {
    const bulk = this.look.bulk;
    const pelvis = p.pelvis;
    const hipQ = S.hipQ.setFromAxisAngle(Y, p.pelvisYaw);
    const chestQ = S.chestQ.setFromEuler(S.e.set(p.lean, p.pelvisYaw + p.torsoYaw, p.roll, 'YXZ'));

    // Whole-body rotation around the pelvis (for rolls / falls).
    const bodyQ = S.bodyQ.setFromEuler(S.e.set(p.bodyPitch, 0, p.bodyRoll, 'XYZ'));
    S.pivot.copy(pelvis);

    const chestTop = S.chestTop.set(0, 0.5, 0).applyQuaternion(chestQ).add(pelvis);
    const shR = S.shR.set(-0.192 * bulk, 0.435, 0).applyQuaternion(chestQ).add(pelvis);
    const shL = S.shL.set(0.192 * bulk, 0.435, 0).applyQuaternion(chestQ).add(pelvis);
    const headQ = S.headQ.copy(chestQ).multiply(S.q.setFromEuler(S.e.set(p.headPitch - p.lean * 0.6, p.headYaw, 0, 'YXZ')));
    const headPos = S.headPos.set(0, 0.196, 0.012).applyQuaternion(headQ).add(chestTop);
    const hipR = S.hipR.set(-0.1 * bulk, -0.02, 0).applyQuaternion(hipQ).add(pelvis);
    const hipL = S.hipL.set(0.1 * bulk, -0.02, 0).applyQuaternion(hipQ).add(pelvis);

    // Hands: keep them reachable first, then enforce the two-handed grip, then solve the elbows
    // (so the elbows always match the hands that are actually drawn).
    const handR = S.handR.copy(p.handR);
    const handL = S.handL.copy(p.handL);
    clampReach(shR, handR, ARM);
    const grip = this.grip === null ? 0 : this.look.weapon === 'yari' ? yariGrip(p.handR.z) : this.grip;
    if (this.grip !== null && p.grip < 0.99) {
      // Letting go: the left hand leaves the hilt.
      S.tmp.copy(handR).addScaledVector(p.bladeR, grip);
      handL.lerp(S.tmp, p.grip);
      clampReach(shL, handL, ARM);
    } else if (this.grip !== null) {
      handL.copy(handR).addScaledVector(p.bladeR, grip);
      if (handL.distanceTo(shL) > ARM) {
        clampReach(shL, handL, ARM);
        handR.copy(handL).addScaledVector(p.bladeR, -grip);
        clampReach(shR, handR, ARM);
        handL.copy(handR).addScaledVector(p.bladeR, grip);
      }
    } else clampReach(shL, handL, ARM);
    const poleR = S.poleR.set(-0.5, -0.62, -0.6).applyQuaternion(chestQ);
    const poleL = S.poleL.set(0.7, -0.5, -0.5).applyQuaternion(chestQ);
    const elbowR = this.bendR.solve(shR, handR, 0.29, 0.29, poleR, dt, S.elbowR);
    const elbowL = this.bendL.solve(shL, handL, 0.29, 0.29, poleL, dt, S.elbowL);

    // Legs: knees follow the hips and the planted feet's heading. The ankle is clamped to the
    // leg's reach and the foot stays attached to it.
    const ankR = ankle(p.footR, p.footYawR, p.footPitchR, S.ankR);
    const ankL = ankle(p.footL, p.footYawL, p.footPitchL, S.ankL);
    clampReach(hipR, ankR, LEG);
    clampReach(hipL, ankL, LEG);
    const footR = S.footR.copy(ankR).sub(S.tmp.set(0, ANKLE, 0).applyQuaternion(footQ(p.footYawR, p.footPitchR)));
    const footL = S.footL.copy(ankL).sub(S.tmp.set(0, ANKLE, 0).applyQuaternion(footQ(p.footYawL, p.footPitchL)));
    const poleKR = S.poleKR.set(Math.sin(p.pelvisYaw) + Math.sin(p.footYawR), 0.4, Math.cos(p.pelvisYaw) + Math.cos(p.footYawR));
    const poleKL = S.poleKL.set(Math.sin(p.pelvisYaw) + Math.sin(p.footYawL), 0.4, Math.cos(p.pelvisYaw) + Math.cos(p.footYawL));
    const kneeR = this.bendKR.solve(hipR, ankR, 0.44, 0.44, poleKR, dt, S.kneeR);
    const kneeL = this.bendKL.solve(hipL, ankL, 0.44, 0.44, poleKL, dt, S.kneeL);

    for (const v of BODY_POINTS) xf(v);
    const pel = xf(S.pel.copy(pelvis));
    chestQ.premultiply(bodyQ);
    hipQ.premultiply(bodyQ);
    headQ.premultiply(bodyQ);

    // Torso & pelvis
    this.torso.position.set(0, 0.27, 0).applyQuaternion(chestQ).add(pel);
    this.torso.quaternion.copy(chestQ);
    this.pelvisMesh.position.copy(pel);
    this.pelvisMesh.quaternion.copy(hipQ);
    this.neck.place(S.tmp.copy(chestTop).lerp(pel, 0.08), headPos);
    this.head.position.copy(headPos);
    this.head.quaternion.copy(headQ);
    this.jHead.copy(headPos);
    this.jChest.copy(this.torso.position);

    this.uArmR.place(shR, elbowR);
    this.lArmR.place(elbowR, handR);
    this.uArmL.place(shL, elbowL);
    this.lArmL.place(elbowL, handL);
    // Knees and calves face the way the leg bends.
    const fR = S.fwdR.copy(kneeR).sub(S.tmp.addVectors(hipR, ankR).multiplyScalar(0.5)).add(S.tmp2.set(0, 0, 0.12).applyQuaternion(hipQ));
    const fL = S.fwdL.copy(kneeL).sub(S.tmp.addVectors(hipL, ankL).multiplyScalar(0.5)).add(S.tmp2.set(0, 0, 0.12).applyQuaternion(hipQ));
    this.thighR.place(hipR, kneeR, fR);
    this.shinR.place(kneeR, ankR, fR);
    this.thighL.place(hipL, kneeL, fL);
    this.shinL.place(kneeL, ankL, fL);
    this.joints[0].position.copy(elbowR);
    this.joints[1].position.copy(elbowL);
    this.joints[2].position.copy(kneeR);
    this.joints[3].position.copy(kneeL);
    this.handRMesh.position.copy(handR);
    this.handLMesh.position.copy(handL);
    this.handRMesh.quaternion.copy(this.lArmR.mesh.quaternion);
    this.handLMesh.quaternion.copy(this.lArmL.mesh.quaternion);
    this.footRMesh.position.copy(footR);
    this.footLMesh.position.copy(footL);
    // Planted feet keep their own heading (the body may turn over them).
    this.footRMesh.quaternion.copy(footQ(p.footYawR, p.footPitchR)).premultiply(bodyQ);
    this.footLMesh.quaternion.copy(footQ(p.footYawL, p.footPitchL)).premultiply(bodyQ);
    this.jHandR.copy(handR);
    this.jHandL.copy(handL);
    this.live(dt, Math.abs(Math.sin(p.bodyPitch / 2)) + Math.abs(Math.sin(p.bodyRoll / 2)) > 0.4);

    this.drape?.update(pel, hipQ, this.legJoints, dt);
    if (this.cape) {
      const tumble = Math.min(1, Math.max(Math.abs(Math.sin(p.bodyPitch / 2)), Math.abs(Math.sin(p.bodyRoll / 2))) * 4);
      S.tmp.set(0, this.kind === 'boss' ? 0.5 : 0.47, -0.13 * bulk).applyQuaternion(chestQ).add(pel);
      this.cape.update(S.tmp, chestQ, p.pelvisYaw + p.torsoYaw, this.root, tumble, dt);
    }
    if (this.chestPlate) {
      this.chestPlate.position.set(0, 0.27, 0).applyQuaternion(chestQ).add(pel);
      this.chestPlate.quaternion.copy(chestQ);
    }
    for (let i = 0; i < this.shoulderPads.length; i++) {
      const pad = this.shoulderPads[i];
      // Hinged at the shoulder: hangs from the chest, half following the raised arm.
      const side = i === 0 ? -1 : 1;
      const arm = S.tmp2.subVectors(i === 0 ? elbowR : elbowL, i === 0 ? shR : shL).applyQuaternion(S.q2.copy(chestQ).invert()).normalize();
      const raise = Math.max(0, Math.min(1.5, Math.atan2(arm.x * side, -arm.y))) * 0.5 + 0.1;
      const swing = Math.max(-0.7, Math.min(0.9, Math.atan2(arm.z, -arm.y + 0.6))) * 0.5;
      pad.quaternion.copy(chestQ).multiply(S.q.setFromEuler(S.e.set(-swing, 0, side * raise)));
      pad.position.copy(i === 0 ? shR : shL).add(S.tmp2.set(side * 0.016 * bulk, -0.004, 0).applyQuaternion(chestQ));
    }

    // Weapon in the right hand (the ranger slips the short sword into its hip scabbard to shoot).
    const bladeR = S.bladeR.copy(p.bladeR).applyQuaternion(bodyQ);
    const edgeR = S.edgeR.copy(p.edgeR).applyQuaternion(bodyQ);
    if (this.kind === 'player' && p.bowInHand > 0.5) {
      this.weapon.position.copy(SHEATH_AT).addScaledVector(SHEATH_LOW, -0.075).applyQuaternion(hipQ).add(pel);
      orient(this.weapon, S.tmp.copy(SHEATH_LOW).applyQuaternion(hipQ), S.tmp2.copy(Y).applyQuaternion(hipQ));
    } else if (this.kind === 'archer' && p.bowInHand > 0.5) {
      // The archer's knife waits in the sash until the bow is useless.
      this.weapon.position.set(0.1, 0.09, 0.135).applyQuaternion(hipQ).add(pel);
      orient(this.weapon, S.tmp.set(-0.55, -0.8, 0.05).applyQuaternion(hipQ), S.tmp2.set(0, 0, 1).applyQuaternion(hipQ));
    } else {
      this.weapon.position.copy(handR);
      orient(this.weapon, bladeR, edgeR);
    }

    if (this.scabbard) {
      this.scabbard.position.copy(SHEATH_AT).applyQuaternion(hipQ).add(pel);
      orient(this.scabbard, S.tmp.copy(this.cape ? SHEATH_LOW : SHEATH_DIR).applyQuaternion(hipQ), S.tmp2.copy(Y).applyQuaternion(hipQ));
    }

    // Off-hand item.
    const bladeL = S.bladeL.copy(p.bladeL).applyQuaternion(bodyQ);
    const edgeL = S.edgeL.copy(p.edgeL).applyQuaternion(bodyQ);
    if (this.offhand) {
      if (this.offKind === 'buckler') {
        // Strapped on the forearm, just behind the fist.
        const fore = S.tmp.subVectors(handL, elbowL).normalize();
        this.offhand.position.copy(handL).addScaledVector(fore, -0.07).addScaledVector(bladeL, 0.03);
        // Bow up: the little shield turns to the outside of the bow arm, out of the line of sight.
        if (p.bowInHand > 0.5) {
          const out = S.tmp2.crossVectors(_e2.copy(Y).applyQuaternion(bodyQ), fore).normalize();
          this.offhand.position.copy(handL).addScaledVector(fore, -0.17).addScaledVector(out, 0.065);
          orient(this.offhand, out, fore);
        } else orient(this.offhand, bladeL, fore);
      } else if (this.offKind === 'tate') {
        this.offhand.position.copy(handL).addScaledVector(edgeL, 0.06);
        orient(this.offhand, bladeL, edgeL);
      } else {
        this.offhand.position.copy(handL);
        orient(this.offhand, bladeL, edgeL);
      }
    }
    // Bow strings.
    if (this.bowString && this.bowTips && this.offhand) this.updateString(this.bowString, this.offhand, this.bowTips, handR, p.bowDraw);
    if (this.rangerBow) {
      const bow = this.rangerBow.group;
      if (p.bowInHand > 0.5) {
        bow.position.copy(handL);
        orient(bow, bladeL, edgeL);
      } else {
        // Slung across the back.
        bow.position.set(0.0, 0.17, -0.2 * bulk).applyQuaternion(chestQ).add(pel);
        bow.quaternion.copy(chestQ).multiply(S.q.setFromEuler(S.e.set(0, Math.PI, 0.55)));
      }
      this.updateString(this.rangerBow.string, bow, this.rangerBow.tips, handR, p.bowInHand > 0.5 ? p.bowDraw : 0);
    }
    if (this.quiver) {
      this.quiver.position.set(-0.12, 0.3, -0.16 * bulk).applyQuaternion(chestQ).add(pel);
      this.quiver.quaternion.copy(chestQ).multiply(S.q.setFromEuler(S.e.set(0.15, 0, -0.35)));
    }
    if (this.nocked) {
      const show = (this.kind === 'archer' ? 1 : p.bowInHand) > 0.5 && p.bowDraw > 0.05;
      this.nocked.visible = show;
      if (show) {
        const bowGroup = this.rangerBow ? this.rangerBow.group : this.offhand!;
        const dir = S.tmp.subVectors(bowGroup.position, handR);
        const l = dir.length();
        this.nocked.position.copy(handR);
        this.nocked.quaternion.setFromUnitVectors(Y, dir.normalize());
        this.nocked.scale.set(1, Math.max(1, (l + 0.12) / 0.8), 1);
      }
    }
  }

  private updateString(line: THREE.Line, bow: THREE.Object3D, tips: [THREE.Vector3, THREE.Vector3], handR: THREE.Vector3, draw: number): void {
    const pos = line.geometry.getAttribute('position') as THREE.BufferAttribute;
    // Draw point in the bow's local space.
    bow.updateMatrix();
    const inv = S.m.copy(bow.matrix).invert();
    const mid = S.tmp.set(0, (tips[0].y + tips[1].y) / 2, tips[0].z);
    const hand = S.tmp2.copy(handR).applyMatrix4(inv);
    mid.lerp(hand, Math.min(1, draw * 1.15));
    pos.setXYZ(0, tips[0].x, tips[0].y, tips[0].z);
    pos.setXYZ(1, mid.x, mid.y, mid.z);
    pos.setXYZ(2, tips[1].x, tips[1].y, tips[1].z);
    pos.needsUpdate = true;
  }

  /** World-space blade base/tip (for sword trails). */
  bladeWorld(base: THREE.Vector3, tip: THREE.Vector3, offhand = false): void {
    const obj = offhand && this.offhand ? this.offhand : this.weapon;
    obj.updateWorldMatrix(true, false);
    base.set(0, offhand ? this.offBase : this.weaponBase, 0).applyMatrix4(obj.matrixWorld);
    tip.set(0, offhand ? this.offTip : this.weaponTip, 0).applyMatrix4(obj.matrixWorld);
  }

  /** Boss phase 2: plates and crest fall away, leaving the dark under-robe. */
  shatterArmor(): void {
    if (this.armorBroken) return;
    this.armorBroken = true;
    if (this.chestPlate) this.chestPlate.visible = false;
    for (const p of this.shoulderPads) p.visible = false;
    this.head.traverse((o) => {
      if (o.name === 'armor') o.visible = false;
    });
    // The lamellar skirt becomes a plain dark under-robe.
    if (this.skirt) {
      const sm = this.skirt.material as THREE.MeshToonMaterial;
      sm.map = null;
      sm.color.setHex(0x4a2428);
      sm.needsUpdate = true;
    }
    const am = toonMat(this.look.cloth2);
    this.mats.push(am);
    for (const part of [this.uArmR.mesh, this.uArmL.mesh, this.joints[0], this.joints[1]]) part.material = am;
  }

  setFlash(v: number, color = 0xffffff): void {
    for (const m of this.mats) {
      m.emissive.setHex(color);
      m.emissiveIntensity = v;
    }
  }

  /** 1 solid … 0.3 mostly see-through (an enemy standing between the camera and the fight). */
  setFade(k: number): void {
    const solid = k > 0.97;
    if (solid && this.solid) return;
    this.solid = solid;
    this.root.traverse((o) => {
      if (o.name === 'ink') o.visible = solid;
      const mat = (o as THREE.Mesh).material;
      for (const mm of Array.isArray(mat) ? mat : mat ? [mat] : []) {
        const f = mm.userData.fade as { value: number } | undefined;
        if (f) f.value = solid ? 1 : k;
      }
    });
  }
  private solid = true;

  setGlint(color: 'blue' | 'red' | null, t: number): void {
    const s = this.glintSprite;
    if (!color) {
      (s.material as THREE.SpriteMaterial).opacity = 0;
      return;
    }
    const mat = s.material as THREE.SpriteMaterial;
    mat.color.setHex(color === 'blue' ? 0x7fc4ff : 0xff3b2a);
    const k = Math.min(1, t / 6);
    const fade = t > 20 ? Math.max(0, 1 - (t - 20) / 16) : 1;
    mat.opacity = k * fade;
    s.scale.setScalar((0.25 + 0.55 * k) * (1 + 0.15 * Math.sin(t * 0.9)));
    s.material.rotation = t * 0.05;
    // Near the weapon tip.
    s.position.set(0, this.weaponTip * 0.8, 0).applyQuaternion(this.weapon.quaternion).add(this.weapon.position);
  }

  dispose(): void {
    // Everything built for this figure goes: weapons, bow strings and the glint included. The ink
    // and blob materials and the glint picture are shared by all figures.
    this.root.traverse((o) => {
      const d = o as THREE.Mesh;
      if (d.geometry && d.geometry !== BLOB_GEO && !(o as THREE.Sprite).isSprite) d.geometry.dispose();
      if (o.name === 'ink' || !d.material) return;
      for (const m of Array.isArray(d.material) ? d.material : [d.material]) {
        if (m === BLOB_MAT) continue;
        const map = (m as THREE.MeshToonMaterial).map;
        if (map && map !== this.glintTex) map.dispose();
        m.dispose();
      }
    });
    for (const m of this.mats) m.dispose();
    for (const t of this.textures) t.dispose();
  }
}

function clampReach(root: THREE.Vector3, target: THREE.Vector3, max: number): void {
  _a.subVectors(target, root);
  const l = _a.length();
  if (l > max) target.copy(root).addScaledVector(_a, max / l);
}


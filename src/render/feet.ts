// Foot planting: the support foot stays locked in WORLD space while only the moving foot lifts
// and lands at a predicted spot. Works on top of any animation pose (render-only: the core
// still owns the character's position, reach and hit shapes).

import * as THREE from 'three';
import { ankleOffset, type Pose } from './pose';

export type FeetMode = 'ground' | 'air' | 'pivot';

export interface StepParams {
  /** Horizontal error (m) between a planted foot and where the pose wants it before it steps. */
  threshold: number;
  /** Seconds a step takes. */
  swingDur: number;
  /** Peak foot lift (m). */
  lift: number;
  /** Both feet may be in the air at once (hops, lunges, stumbles). */
  allowBoth: boolean;
  /** Which foot steps first when both need to (0 = left / lead, 1 = right). */
  lead: 0 | 1;
  /** Landing strength for footstep sound / dust (0..1). */
  weight: number;
  /** Locomotion: stride length (m, one full left+right cycle at size 1). > 0 makes the feet
   *  alternate on a cadence (half a cycle apart) instead of stepping on error thresholds. */
  stride: number;
  /** Least distance of a landing foot from the body's midline (m): the legs do not cross. */
  crossMin: number;
  /** Share of the stance travel in front of the hip: going forward people land close and push off
   *  far behind. */
  landAhead: number;
  /** Share of the gait cycle each foot is in the air (< 0.5 walking, > 0.5 running: flight). */
  swing: number;
  /** How much the ankle works (0 flat-footed shuffle … 1 heel-to-toe). */
  roll: number;
}

export interface Landing {
  foot: 0 | 1;
  pos: THREE.Vector3;
  strength: number;
}

interface FootState {
  /** Started this frame: the time already elapsed this frame is not part of the step. */
  fresh: boolean;
  /** Landing lead ahead of the ideal spot for this step (m, -1 = default). */
  ahead: number;
  /** Air mode: offset from the pose, decaying to zero after take-off. */
  airOff: THREE.Vector3;
  planted: THREE.Vector3;
  plantedYaw: number;
  swinging: boolean;
  from: THREE.Vector3;
  fromYaw: number;
  /** A step started part-way (at this ease): the yaw turns from where the foot points now. */
  yawE0: number;
  to: THREE.Vector3;
  toYaw: number;
  u: number;
  dur: number;
  lift: number;
  stance: number;
  /** Lift curve exponent: < 1 picks the foot up early (heel kick) and reaches down late. */
  skew: number;
  /** Where this step is headed in character space (a stomp into the strike key), if known. */
  aim: THREE.Vector3 | null;
  /** The stride began before the body stopped: it may be steered to the stance to the end. */
  late: boolean;
  /** A stride of the gait cycle (its duration follows the cadence as the speed changes). */
  stride: boolean;
  /** …that started off the beat and has to find back to it. */
  offBeat: boolean;
  /** Cycles left until the beat an off-beat stride lands on (−1: not chosen yet). */
  due: number;
  pitch: number;
  cur: THREE.Vector3;
  curYaw: number;
}

const LEG = 0.875; // hip → ankle reach at size 1 (thigh + shin)
const _ank = { f: 0, y: 0 };

function newFoot(): FootState {
  return {
    fresh: false,
    ahead: -1,
    airOff: new THREE.Vector3(),
    planted: new THREE.Vector3(),
    plantedYaw: 0,
    swinging: false,
    from: new THREE.Vector3(),
    fromYaw: 0,
    yawE0: 0,
    to: new THREE.Vector3(),
    toYaw: 0,
    u: 0,
    dur: 0.15,
    lift: 0.05,
    stance: 1,
    skew: 1,
    stride: false,
    offBeat: false,
    due: -1,
    aim: null,
    late: false,
    pitch: 0,
    cur: new THREE.Vector3(),
    curYaw: 0,
  };
}

const wrap = (a: number) => {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
};
const smoothstep = (x: number) => x * x * (3 - 2 * x);

function toWorld(l: THREE.Vector3, out: THREE.Vector3, root: THREE.Vector3, c: number, s: number, scale: number): THREE.Vector3 {
  return out.set(root.x + (l.x * c + l.z * s) * scale, l.y * scale, root.z + (-l.x * s + l.z * c) * scale);
}

function toLocal(wv: THREE.Vector3, out: THREE.Vector3, root: THREE.Vector3, c: number, s: number, scale: number): THREE.Vector3 {
  const dx = (wv.x - root.x) / scale;
  const dz = (wv.z - root.z) / scale;
  return out.set(dx * c - dz * s, wv.y / scale, dx * s + dz * c);
}

const _ideal = [new THREE.Vector3(), new THREE.Vector3()];
const _idealYaw = [0, 0];
const _need = [0, 0];
const FEET = [0, 1] as const;
const ORDER_L: (0 | 1)[] = [0, 1];
const ORDER_R: (0 | 1)[] = [1, 0];
const _pred = new THREE.Vector3();
const _hip = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _qi = new THREE.Quaternion();
const _e = new THREE.Euler();
const _piv = new THREE.Vector3();
const _lf = new THREE.Vector3();
const _disp = new THREE.Vector3();
const _dv = new THREE.Vector3();
const _land = new THREE.Vector3();
const _dRoot = new THREE.Vector3();

export class FootPlanter {
  private readonly feet: [FootState, FootState] = [newFoot(), newFoot()];
  private init = false;
  /** A step requested by the animation (e.g. the attack stomp that lands on the contact tick). */
  private planned: { foot: 0 | 1; dur: number; lift: number; aim: THREE.Vector3 | null } | null = null;
  /** Foot sweeping around (off the ground) during a pivot, or -1. */
  private pivotFree = -1;
  /** Current (eased) pelvis drop that keeps both legs within reach. */
  private drop = 0;
  private dropV = 0;
  private dropReady = false;
  /** Extra heel lift that lets a planted leg reach before the pelvis has to give way. */
  private readonly peel = [0, 0];
  private inAir = false;
  /** Height the feet are carried at in a very fast dash (eases in and out). */
  private airLift = 0;
  private readonly lastRoot = new THREE.Vector3();
  private readonly lastVel = new THREE.Vector3();
  /** Smoothed acceleration of the body (m/s²). */
  private readonly acc = new THREE.Vector3();
  private lastYaw = 0;
  private yawRate = 0;
  /** How much the hands go down with the pelvis (eased: 0 with the bow up, 1 otherwise). */
  private handK = 1;
  /** Gait cycle phase 0..1 while walking / running (left foot lifts at 0, the right at 0.5). */
  private phase = 0;
  private walking = false;
  /** Cycle travelled since the cadence was last re-synced to a foot left behind. */
  private sinceSync = 1;
  readonly landings: Landing[] = [];
  /** -1..1: >0 while the left foot swings, <0 for the right (for arm counter-swing and bob). */
  gait = 0;
  /** -1..1: how far the left foot is ahead of the right along the body's facing (stride extremes
   *  = the moments the feet land): drives the hips, shoulders and arms. */
  split = 0;
  /** -1..1 body height over the step (+ = highest): vaulting over the leg when walking, flight
   *  when running. */
  bob = 0;

  reset(): void {
    this.init = false;
    this.planned = null;
    this.pivotFree = -1;
  }

  /** Lift `foot` now and land it after `dur` seconds where the pose wants it — or at `aim`, the
   *  footprint of the pose it is stepping into (character space), so it is there on time. */
  planStep(foot: 0 | 1, dur: number, lift: number, aim: THREE.Vector3 | null = null): void {
    this.planned = { foot, dur: Math.max(0.05, dur), lift, aim };
  }

  /** Is `foot` currently planted (locked to its spot on the ground)? */
  isPlanted(foot: 0 | 1): boolean {
    return !this.inAir && !this.feet[foot].swinging && this.pivotFree !== foot;
  }

  worldFoot(foot: 0 | 1): THREE.Vector3 {
    return this.feet[foot].cur;
  }

  /**
   * Post-process `pose` (character-local, size-1 units): feet become world-anchored, the pelvis
   * (and the arms with it) is lowered where a leg would over-stretch. `vel` is the root's planar
   * velocity (m/s), `dt` simulation time.
   */
  update(pose: Pose, rootPos: THREE.Vector3, rootYaw: number, scale: number, vel: THREE.Vector3, dt: number, mode: FeetMode, p: StepParams, bulk = 1): void {
    this.landings.length = 0;
    _dRoot.subVectors(rootPos, this.lastRoot).setY(0);
    this.lastRoot.copy(rootPos);
    if (dt > 0) this.yawRate += ((this.init ? wrap(rootYaw - this.lastYaw) / dt : 0) - this.yawRate) * (1 - Math.exp(-dt * 20));
    this.lastYaw = rootYaw;
    if (dt > 0) {
      _dv.subVectors(vel, this.lastVel).multiplyScalar(1 / dt);
      if (_dv.length() > 45) _dv.setLength(45);
      this.acc.lerp(_dv, 1 - Math.exp(-dt * 45));
      this.lastVel.copy(vel);
    }
    const handGoal = pose.bowInHand > 0.5 ? 0 : 1;
    this.handK = this.init ? this.handK + (handGoal - this.handK) * (1 - Math.exp(-dt * 15)) : handGoal;
    const c = Math.cos(rootYaw);
    const s = Math.sin(rootYaw);
    // The character view rotates the whole body (legs included) about the pelvis for rolls and
    // falls: compare and write back through that rotation so a planted foot stays planted even
    // while the body tilts.
    const tilt = Math.abs(wrap(pose.bodyPitch)) > 1e-4 || Math.abs(wrap(pose.bodyRoll)) > 1e-4;
    if (tilt) {
      _q.setFromEuler(_e.set(pose.bodyPitch, 0, pose.bodyRoll, 'XYZ'));
      _qi.copy(_q).invert();
      _piv.copy(pose.pelvis);
    }
    for (const i of FEET) {
      _lf.copy(i === 0 ? pose.footL : pose.footR);
      if (tilt) _lf.sub(_piv).applyQuaternion(_q).add(_piv);
      toWorld(_lf, _ideal[i], rootPos, c, s, scale);
    }
    for (const i of FEET) {
      const f = this.feet[i];
      if (f.swinging && f.aim) toWorld(_lf.set(f.aim.x, 0, f.aim.z), _ideal[i], rootPos, c, s, scale);
    }
    const idealYaw = _idealYaw;
    idealYaw[0] = rootYaw + pose.footYawL;
    idealYaw[1] = rootYaw + pose.footYawR;

    // First frame / teleport: re-plant where the pose wants the feet.
    const far = this.init && (_ideal[0].distanceTo(this.feet[0].cur) > 2.2 || _ideal[1].distanceTo(this.feet[1].cur) > 2.2);
    if (!this.init || far) {
      for (const i of FEET) {
        const f = this.feet[i];
        f.swinging = false;
        f.planted.copy(_ideal[i]).setY(0);
        f.plantedYaw = idealYaw[i];
        f.cur.copy(_ideal[i]);
        f.curYaw = idealYaw[i];
        f.stance = 1;
      }
      this.init = true;
      this.inAir = false;
      this.airLift = 0;
      this.pivotFree = -1;
      this.planned = null;
      this.drop = 0;
      this.dropV = 0;
      return;
    }

    const speed = Math.hypot(vel.x, vel.z);
    if (mode === 'air') {
      // Airborne (rolls, leaps, falls, pass-through dashes): the feet ride with the pose. On the
      // way in, the offset from where they were planted decays (no snap), but they never lag
      // behind a fast-moving body; in a very fast dash they leave the ground instead of skating.
      if (!this.inAir) {
        this.inAir = true;
        this.airLift = 0;
        // Measured against where the pose had the feet before this frame's body motion: the feet
        // leave with the body (a dash starting this frame does not leave them metres behind).
        for (const i of FEET) this.feet[i].airOff.subVectors(this.feet[i].cur, _ideal[i]).add(_dRoot);
      }
      const decay = Math.exp(-dt * 25);
      const liftY = speed > 8 ? Math.min(0.08, (speed - 8) * 0.004 + 0.03) * scale : 0;
      // The faster the dash, the sooner the feet leave the ground (a 60 m/s issen would otherwise
      // drag them along for its first tick).
      this.airLift += (liftY - this.airLift) * (1 - Math.exp(-dt * Math.max(40, speed * 3)));
      for (const i of FEET) {
        const f = this.feet[i];
        f.swinging = false;
        f.airOff.multiplyScalar(decay);
        f.cur.copy(_ideal[i]).add(f.airOff);
        // Never below the ground (a toppling body pivots on its feet).
        f.cur.y = Math.max(f.cur.y, this.airLift, 0);
        f.curYaw += wrap(idealYaw[i] - f.curYaw) * (1 - decay);
        f.planted.copy(f.cur).setY(0);
        f.plantedYaw = f.curYaw;
        f.stance = 1;
      }
      this.pivotFree = -1;
      this.planned = null;
      this.gait *= Math.exp(-dt * 10);
      this.split *= Math.exp(-dt * 10);
      this.bob *= Math.exp(-dt * 10);
      for (const f of this.feet) f.pitch *= decay;
      this.drop *= Math.exp(-dt * 10);
      this.dropV = 0;
      this.writeBack(pose, rootPos, rootYaw, c, s, scale, tilt);
      this.applyDrop(pose);
      return;
    }

    if (this.inAir) {
      // Touch down: whatever height the feet were carried at comes down as a short landing step.
      this.inAir = false;
      for (const i of FEET) {
        const f = this.feet[i];
        if (f.cur.y > 0.005 * scale) {
          f.swinging = true;
          f.fresh = false;
          f.ahead = -1;
          f.to.copy(_ideal[i]).setY(0);
          f.toYaw = idealYaw[i];
          // Mid-swing (u = 0.5, smoothstep 0.5) exactly where the foot is now.
          f.from.copy(f.cur).multiplyScalar(2).sub(f.to).setY(0);
          f.fromYaw = f.curYaw;
          f.lift = f.cur.y / scale;
          f.skew = 1;
          f.stride = false;
          f.u = 0.5;
          f.yawE0 = 0.5;
          f.dur = 0.14;
        }
      }
    }
    for (const i of FEET) this.feet[i].stance += dt;

    // Pivot (spin attacks): the lead foot turns on the spot, the other follows the pose.
    if (mode === 'pivot') {
      const piv = this.feet[p.lead];
      piv.swinging = false;
      piv.plantedYaw = idealYaw[p.lead];
      piv.cur.copy(piv.planted);
      piv.curYaw = piv.plantedYaw;
      // The other foot sweeps around with the body, just off the ground.
      const oi = p.lead === 0 ? 1 : 0;
      const other = this.feet[oi];
      other.swinging = false;
      other.planted.copy(_ideal[oi]).setY(0);
      other.plantedYaw = idealYaw[oi];
      other.cur.copy(other.planted).setY(Math.max(_ideal[oi].y, 0.04 * scale));
      other.curYaw = other.plantedYaw;
      this.pivotFree = oi;
    } else {
      if (this.pivotFree >= 0) {
        // Pivot over: the swept foot comes down where the pose wants it.
        const i = this.pivotFree as 0 | 1;
        const f = this.feet[i];
        this.pivotFree = -1;
        f.swinging = true;
        f.from.copy(f.cur).setY(0);
        f.fromYaw = f.curYaw;
        this.predict(_ideal[i], vel, 0.08, p, speed, scale, f.to);
        f.toYaw = idealYaw[i];
        f.lift = Math.max(0.01, f.cur.y / scale);
        f.skew = 1;
        f.stride = false;
        f.u = 0.5;
        f.yawE0 = 0.5;
        f.dur = 0.16;
      }
      if (this.planned) {
        const pl = this.planned;
        this.planned = null;
        const f = this.feet[pl.foot];
        if (pl.aim) toWorld(_lf.set(pl.aim.x, 0, pl.aim.z), _ideal[pl.foot], rootPos, c, s, scale);
        if (f.swinging && (1 - f.u) * f.dur > pl.dur * 0.5) {
          // Early in a stride: keep it (no restart from the old footprint), retime what is left so
          // it lands on the requested moment, and drop the running lead (the lunge places it).
          f.ahead = -1;
          f.stride = false;
          f.dur = Math.min(0.5, pl.dur / Math.max(0.05, 1 - f.u));
        } else {
          // Late in a stride (or planted): the stomp starts from where the foot is now, at its
          // current height — a foot still in the air is not put down first.
          const up = f.swinging ? Math.max(0, f.cur.y) : 0;
          _pred.copy(f.cur).setY(0);
          if (f.swinging) {
            f.swinging = false;
            f.planted.copy(_pred);
            f.plantedYaw = f.curYaw;
          }
          this.beginStep(pl.foot, _ideal[pl.foot], idealYaw[pl.foot], vel, speed, p, scale);
          f.lift = Math.max(pl.lift, up / scale);
          const u0 = Math.asin(Math.min(1, up / (f.lift * scale))) / Math.PI;
          const e0 = smoothstep(u0);
          if (e0 > 1e-6) f.from.copy(_pred).addScaledVector(f.to, -e0).multiplyScalar(1 / (1 - e0)).setY(0);
          f.u = u0;
          f.yawE0 = e0;
          f.dur = pl.dur / (1 - u0);
        }
        f.fresh = true;
        f.aim = pl.aim;
      }
      // Walking / running: the feet alternate on the gait cycle. A step that should have started
      // between two frames starts already advanced by that much, so the cadence and footprints are
      // the same at any refresh rate.
      const cyc = p.stride > 0 && speed > 0.4 ? speed / (p.stride * scale) : 0;
      if (cyc > 0) {
        const swing = p.swing / cyc;
        const travel = speed * (1 / cyc - swing);
        const ahead = travel * p.landAhead;
        for (const i of FEET) {
          const f = this.feet[i];
          if (!f.swinging || !f.stride) continue;
          // A stride that had to start off the beat lands on one: which one is settled as it starts
          // (this one, or — lifted far too early — the next, with a longer stride).
          if (f.offBeat) {
            if (f.due < 0) {
              f.due = (((i === 0 ? 0 : 0.5) + p.swing - this.phase + 2) % 1);
              if (f.due < p.swing * 0.5) f.due += 1;
            } else f.due = Math.max(0, f.due - dt * cyc);
            f.dur = Math.max(swing * 0.6, Math.min(swing * 1.5, f.due / cyc / Math.max(0.02, 1 - f.u)));
          } else f.dur = swing;
          f.ahead = ahead;
          f.lift += (p.lift - f.lift) * (1 - Math.exp(-dt * 12));
        }
        if (!this.walking) {
          const sw: 0 | 1 | -1 = this.feet[0].swinging ? 0 : this.feet[1].swinging ? 1 : -1;
          if (sw !== -1) {
            // A step already under way becomes the first stride: the cadence starts from it (else
            // it would wait a whole cycle while the body walks off the other, planted foot).
            // Late in its swing, the other foot sets off as soon as it lands.
            const f = this.feet[sw];
            const trig = sw === 0 ? 0 : 0.5;
            const left = (1 - f.u) * f.dur * cyc;
            this.phase = (((trig + Math.min(f.u * p.swing, p.swing - left)) % 1) + 1) % 1;
            f.ahead = ahead;
            // Re-aim it like a stride (landing ahead), keeping the foot where it is right now.
            const e = smoothstep(f.u);
            if (e < 0.9) {
              this.predict(_ideal[sw], vel, f.dur * (1 - f.u), p, speed, scale, f.to, ahead);
              f.from.copy(f.cur).setY(0).addScaledVector(f.to, -e).multiplyScalar(1 / (1 - e)).setY(0);
            }
          } else {
            // Setting off forward or backward the rear foot goes first; sideways the leading one.
            const facing = Math.abs(vel.x * s + vel.z * c) / speed;
            const d = ((this.feet[0].planted.x - this.feet[1].planted.x) * vel.x + (this.feet[0].planted.z - this.feet[1].planted.z) * vel.z) / speed;
            const first = facing < 0.6 || Math.abs(d) < 0.05 * scale ? p.lead : d < 0 ? 0 : 1;
            this.phase = first === 0 ? 0.999 : 0.499;
          }
        }
        this.walking = true;
        // Re-sync the cadence to the feet: a planted foot left well behind where a stride would
        // have lifted it (setting off, a change of speed or direction) steps now.
        for (const i of FEET) {
          const f = this.feet[i];
          const o = this.feet[i === 0 ? 1 : 0];
          // Once per half cycle at most: re-syncing to one foot and at once to the other would lift
          // both together, again and again (a hop).
          if (f.swinging || this.sinceSync < 0.42 || (o.swinging && o.u < 0.5 && p.swing < 0.5)) continue;
          const d = ((f.planted.x - _ideal[i].x) * vel.x + (f.planted.z - _ideal[i].z) * vel.z) / speed;
          // (A foot that still points across the way of travel cannot roll over its toes: sooner.)
          const along = Math.abs(vel.x * Math.sin(f.curYaw) + vel.z * Math.cos(f.curYaw)) / speed;
          if (d < -Math.min(travel - ahead + 0.05 * scale, (0.34 + 0.24 * along) * scale)) {
            this.phase = ((i === 0 ? 0 : 0.5) + 0.999) % 1;
            this.sinceSync = 0;
            break;
          }
        }
        const prev = this.phase;
        this.sinceSync = Math.min(1, this.sinceSync + dt * cyc);
        this.phase = (this.phase + dt * cyc) % 1;
        for (const i of FEET) {
          const trigger = i === 0 ? 0 : 0.5;
          const since = (this.phase - trigger + 1) % 1;
          const crossed = since < ((this.phase - prev + 1) % 1) || (prev === this.phase && since === 0);
          const f = this.feet[i];
          if (!crossed || f.swinging) continue;
          this.beginStep(i, _ideal[i], idealYaw[i], vel, speed, p, scale, ahead);
          f.dur = swing;
          f.skew = 0.65 - 0.1 * Math.max(0, Math.min(1, (p.swing - 0.4) / 0.28));
          f.stride = true;
          f.lift = p.lift;
          // Already this far into the swing (it should have started between two frames); the
          // time elapsed this frame is part of that, so it is not advanced again.
          f.u = Math.max(0, Math.min(0.5, since / cyc / swing));
          f.yawE0 = smoothstep(f.u);
          f.fresh = true;
        }
        // Highest over the straight leg when walking, in the middle of the flight when running
        // (the two feet are half a cycle apart, so the body rises twice per cycle).
        const bobK = Math.min(1, Math.abs(p.swing - 0.5) / 0.1);
        const mid = Math.cos(4 * Math.PI * (this.phase - (p.swing - 0.5) / 2));
        const goal = (p.swing > 0.5 ? mid : -mid) * bobK;
        this.bob += (goal - this.bob) * (1 - Math.exp(-dt * 30));
      } else {
        this.walking = false;
        for (const f of this.feet)
          if (f.swinging && f.stride) {
            // The body stopped mid-stride: this step becomes the one that settles into the stance.
            f.dur = Math.min(f.dur, 0.26);
            f.ahead = -1;
            f.stride = false;
            f.late = true;
          }
        this.bob *= Math.exp(-dt * 12);
      }
      // Decide which planted foot needs to step.
      const need = _need;
      need[0] = 0;
      need[1] = 0;
      for (const i of FEET) {
        const f = this.feet[i];
        if (f.swinging) continue;
        const yawErr = Math.abs(wrap(f.plantedYaw - idealYaw[i]));
        // Over-stretch: the planted foot is beyond what the leg can reach from the hip.
        const hipX = rootPos.x + ((i === 0 ? 0.1 : -0.1) * bulk * c) * scale;
        const hipZ = rootPos.z + (-(i === 0 ? 0.1 : -0.1) * bulk * s) * scale;
        const reach = Math.hypot(f.planted.x - hipX, f.planted.z - hipZ) / scale;
        // How far the foot is from where a step could put it (a leg reaches only so far: wanting to
        // stand beyond that is no reason to lift the foot and set it down where it was).
        const idx = _ideal[i].x - hipX;
        const idz = _ideal[i].z - hipZ;
        const far = Math.hypot(idx, idz) / scale;
        const lim = cyc > 0 || far < 0.46 ? 1 : 0.46 / far;
        const err = Math.hypot(f.planted.x - hipX - idx * lim, f.planted.z - hipZ - idz * lim);
        // Over-stretched, or the body turned so far over the foot that the leg would twist.
        const urgent = reach > (cyc > 0 ? 0.555 : 0.6) || yawErr > 1.35;
        // Already as good as there: lifting it would only stamp on the spot (deep lunges).
        if (cyc <= 0 && err < 0.08 * scale && yawErr < 0.6) continue;
        // While walking the cadence decides; only over-stretch / a sharp turn steps here.
        if (cyc > 0 && !urgent && err < 0.62 * scale && yawErr < 0.95) continue;
        if (err > p.threshold * scale || yawErr > 0.95 || urgent) need[i] = err / scale + (urgent ? 10 : 0) + (i === p.lead ? 0.001 : 0);
      }
      const order = need[0] >= need[1] ? ORDER_L : ORDER_R;
      for (const i of order) {
        if (need[i] <= 0) continue;
        const other = i === 0 ? 1 : 0;
        const urgent = need[i] >= 10;
        // Alternate: wait for the other foot to land (unless hopping / urgent) and respect a short stance.
        if (this.feet[other].swinging && !p.allowBoth && !urgent) continue;
        if (this.feet[i].stance < Math.min(0.06, p.swingDur * 0.4) && !urgent) continue;
        this.beginStep(i, _ideal[i], idealYaw[i], vel, speed, p, scale, cyc > 0 ? (speed / cyc) * (1 - p.swing) * p.landAhead : -1);
        if (cyc > 0) {
          // Off the beat (left too far behind by a turn): still a stride, landing back on the beat.
          const f = this.feet[i];
          f.stride = true;
          f.offBeat = true;
          f.due = -1;
          f.skew = 0.6;
          f.lift = p.lift;
          f.dur = p.swing / cyc;
        }
        if (!p.allowBoth && !urgent) break;
      }
    }

    // Advance swings.
    let gait = 0;
    for (const i of FEET) {
      const f = this.feet[i];
      if (!f.swinging) {
        if (i === this.pivotFree) continue;
        f.cur.copy(f.planted);
        f.curYaw = f.plantedYaw;
        continue;
      }
      if (f.fresh) f.fresh = false;
      else f.u = Math.min(1, f.u + dt / f.dur);
      // Keep steering the landing spot toward where the pose will want the foot when it lands
      // (the body keeps moving for the rest of the swing). The foot commits over the last part of
      // the swing: steering near touchdown would drag it along the ground as it lands.
      this.predict(_ideal[i], vel, f.dur * (1 - f.u), p, speed, scale, _pred, f.ahead);
      // Each foot lands on its own side of the body, however the body turned meanwhile.
      if (p.stride > 0 && mode === 'ground') {
        const ahead = f.dur * (1 - f.u);
        _lf.copy(rootPos).add(this.drift(vel, ahead, _disp));
        toLocal(_pred, _land, _lf, c, s, scale);
        const side = i === 0 ? 1 : -1;
        const min = p.crossMin;
        if (_land.x * side < min) {
          _land.x = min * side;
          toWorld(_land, _pred, _lf, c, s, scale);
        }
      }
      const turning = Math.min(1, Math.abs(this.yawRate) / 5);
      const from0 = f.late ? 0.9 : 0.55 + 0.27 * turning;
      const commit = 1 - smoothstep(Math.min(1, Math.max(0, (f.u - from0) / (0.95 - from0))));
      const steer = Math.min(1, 1 - Math.exp(-dt * 18)) * commit;
      f.to.lerp(_pred, steer);
      // Never planted further out than the leg can carry the body from (a sudden stop mid-stride).
      if (mode === 'ground') {
        _lf.copy(rootPos).add(this.drift(vel, f.dur * (1 - f.u), _disp));
        toLocal(f.to, _land, _lf, c, s, scale);
        const hx = (i === 0 ? 0.1 : -0.1) * bulk;
        const d = Math.hypot(_land.x - hx, _land.z);
        if (d > 0.46) {
          const k = 0.46 / d;
          _land.x = hx + (_land.x - hx) * k;
          _land.z *= k;
          toWorld(_land, _hip, _lf, c, s, scale);
          f.to.lerp(_hip, 1 - Math.exp(-dt * 40));
        }
      }
      f.toYaw = f.toYaw + wrap(idealYaw[i] - f.toYaw) * steer;
      const e = smoothstep(f.u);
      f.cur.lerpVectors(f.from, f.to, e);
      f.cur.y = Math.sin(Math.PI * Math.pow(f.u, f.skew)) * f.lift * scale;
      f.curYaw = f.fromYaw + wrap(f.toYaw - f.fromYaw) * (f.yawE0 > 0 ? Math.max(0, (e - f.yawE0) / (1 - f.yawE0)) : e);
      gait += (i === 0 ? 1 : -1) * Math.sin(Math.PI * f.u);
      if (f.u >= 1 - 1e-6) {
        f.swinging = false;
        f.planted.copy(f.to).setY(0);
        f.plantedYaw = f.toYaw;
        f.cur.copy(f.planted);
        f.curYaw = f.plantedYaw;
        f.stance = 0;
        this.landings.push({ foot: i, pos: f.planted, strength: Math.min(1, p.weight * (0.6 + Math.min(1, speed / 6) * 0.6)) });
      }
    }
    this.gait = gait;
    this.ankles(vel, speed, p, scale, dt);
    const dz = ((this.feet[0].cur.x - this.feet[1].cur.x) * s + (this.feet[0].cur.z - this.feet[1].cur.z) * c) / scale;
    const reachZ = Math.max(0.35, p.stride * (1 - p.swing));
    const splitGoal = this.walking ? Math.max(-1, Math.min(1, dz / reachZ)) : 0;
    this.split += (splitGoal - this.split) * (1 - Math.exp(-dt * 24));

    this.writeBack(pose, rootPos, rootYaw, c, s, scale, tilt);
    // Lower the pelvis where a leg would over-stretch. Planted feet are a hard constraint (so they
    // never get dragged by the leg); a swinging foot counts where it is going to land, blended in
    // as the swing progresses, so the pelvis is already down when it lands (no snap).
    let left = Infinity;
    for (const i of FEET) {
      const f = this.feet[i];
      if (!f.swinging) continue;
      const k = smoothstep(Math.min(1, f.u));
      _land.copy(f.stride ? _ideal[i] : f.cur);
      if (f.stride) _land.y = 0;
      // A stride lands (1 − u)·dur from now: judge the leg as it will be then, not from here.
      _lf.copy(f.to).setY(0);
      if (f.stride || f.late) _lf.sub(this.drift(vel, f.dur * (1 - f.u), _disp));
      _land.lerp(_lf, k);
      toLocal(_land, i === 0 ? pose.footL : pose.footR, rootPos, c, s, scale);
      if (f.stride) {
        if (i === 0) pose.footPitchL = 0;
        else pose.footPitchR = 0;
      }
      left = Math.min(left, (1 - f.u) * f.dur);
    }
    const all = pose.pelvis.y - fitPelvisY(pose, bulk, true, true);
    this.writeBack(pose, rootPos, rootYaw, c, s, scale, tilt);
    const hard = pose.pelvis.y - fitPelvisY(pose, bulk, !this.feet[0].swinging, !this.feet[1].swinging);
    // The hips sink and rise like a sprung mass (critically damped), aiming ahead at what the
    // landing foot will need. Whatever a planted leg still lacks this frame is found in its own
    // ankle (the heel peels off a little earlier); only the rest pulls the pelvis down at once.
    const goal = Math.max(all, hard);
    const before = this.drop;
    const w0 = goal > this.drop ? 26 : 20;
    const n = Math.max(1, Math.ceil(dt / 0.006));
    for (let k = 0; k < n; k++) {
      const h = dt / n;
      this.dropV += (w0 * w0 * (goal - this.drop) - 2 * w0 * this.dropV) * h;
      this.drop += this.dropV * h;
    }
    // A foot about to land early (cut short): be down by the time it touches.
    if (left < 0.07 && all > this.drop) this.drop += (all - this.drop) * Math.min(1, dt / (left + dt)) * 0.8;
    this.drop = Math.max(0, this.drop);
    if (dt > 0) for (const i of FEET) this.peel[i] *= Math.exp(-dt * 10);
    if (hard > this.drop) this.peelHeels(pose, bulk);
    const rest = pose.pelvis.y - fitPelvisY(pose, bulk, !this.feet[0].swinging, !this.feet[1].swinging);
    if (rest > this.drop) {
      this.drop = rest;
      this.dropV = Math.max(this.dropV, 0);
    }
    // Hips have weight: they never fall faster than a body braced on one leg does. What a leg still
    // lacks for a frame or two in a violent turn is taken up by its foot (it scuffs), not by the trunk.
    if (this.dropReady && this.walking && dt > 0) this.drop = Math.min(this.drop, before + 0.85 * dt);
    this.dropReady = true;
    this.applyDrop(pose);
    // The view tilts the body about the lowered pelvis: write the feet back about that pivot.
    if (tilt && this.drop > 0) {
      _piv.y = pose.pelvis.y;
      this.writeBack(pose, rootPos, rootYaw, c, s, scale, tilt);
    }
  }

  /** Raise the heels of planted feet whose leg cannot reach at the current hip height. */
  private peelHeels(pose: Pose, bulk: number): void {
    const y = pose.pelvis.y - this.drop;
    for (const i of FEET) {
      if (this.feet[i].swinging) continue;
      const key = i === 0 ? 'footPitchL' : 'footPitchR';
      const start = pose[key];
      if (start < 0) continue;
      for (let k = 0; k < 6 && pose[key] < 0.95; k++) {
        if (fitPelvisY(pose, bulk, i === 0, i === 1) >= y - 1e-4) break;
        pose[key] += 0.09;
      }
      // Ease in over a few frames rather than popping up at once.
      const want = pose[key] - start;
      this.peel[i] = Math.min(want, this.peel[i] + 0.16);
      pose[key] = start + this.peel[i];
    }
  }

  /** Heel-to-toe: the heel peels off while the leg trails, the toes lift before the heel lands. */
  private ankles(vel: THREE.Vector3, speed: number, p: StepParams, scale: number, dt: number): void {
    const moving = this.walking && speed > 0.4;
    for (const i of FEET) {
      const f = this.feet[i];
      const along = speed > 0.01 ? (vel.x * Math.sin(f.curYaw) + vel.z * Math.cos(f.curYaw)) / speed : 0;
      const k = p.roll * (moving ? 1 : 0);
      const fwd = Math.max(0, along) * k;
      const back = Math.max(0, -along) * k;
      const run = Math.max(0, Math.min(1, (p.swing - 0.42) / 0.18));
      const push = 1 + 0.12 * run;
      let goal = 0;
      let rate = 28;
      if (f.swinging) {
        const u = f.u;
        const toe = 1 - smoothstep(Math.min(1, u / (0.55 + 0.1 * run)));
        const heel = smoothstep(Math.max(0, Math.min(1, (u - 0.55) / 0.35)));
        goal = fwd * (toe * push - heel * (0.34 - 0.14 * run)) + back * heel * 0.4;
      } else if (moving) {
        const d = ((f.cur.x - _ideal[i].x) * vel.x + (f.cur.z - _ideal[i].z) * vel.z) / speed / scale;
        const far = p.stride * (1 - p.swing) * (1 - p.landAhead);
        const t = Math.max(0, Math.min(1, (-d - far * 0.12) / (far * 0.8)));
        // Backing away, the foot left in front rocks onto its heel instead.
        goal = fwd * Math.pow(t, 1.7 - 0.6 * run) * push - back * t * 0.38;
        rate = goal > f.pitch ? 90 : f.pitch < 0 ? 16 : 40;
      }
      f.pitch += (goal - f.pitch) * (1 - Math.exp(-dt * rate));
      if (Math.abs(f.pitch) < 1e-4) f.pitch = 0;
    }
  }

  /** The body lowers as a whole: pelvis and arms (the hands keep their reach from the shoulders).
   *  With the bow up the hands stay put — the bow is held where the arrow leaves. */
  private applyDrop(pose: Pose): void {
    pose.pelvis.y -= this.drop;
    pose.handR.y -= this.drop * this.handK;
    pose.handL.y -= this.drop * this.handK;
  }

  /** Planted / swinging feet (world) back into the pose (character-local, through the body tilt). */
  private writeBack(pose: Pose, rootPos: THREE.Vector3, rootYaw: number, c: number, s: number, scale: number, tilt: boolean): void {
    toLocal(this.feet[0].cur, pose.footL, rootPos, c, s, scale);
    toLocal(this.feet[1].cur, pose.footR, rootPos, c, s, scale);
    if (tilt) {
      pose.footL.sub(_piv).applyQuaternion(_qi).add(_piv);
      pose.footR.sub(_piv).applyQuaternion(_qi).add(_piv);
    }
    pose.footPitchL = this.feet[0].pitch;
    pose.footPitchR = this.feet[1].pitch;
    pose.footYawL = wrap(this.feet[0].curYaw - rootYaw);
    pose.footYawR = wrap(this.feet[1].curYaw - rootYaw);
  }

  /** How far the body will travel in the next `t` seconds, braking or speeding up as it is now. */
  private drift(vel: THREE.Vector3, t: number, out: THREE.Vector3): THREE.Vector3 {
    const against = vel.x * this.acc.x + vel.z * this.acc.z;
    // Braking ends at a standstill (or, turning back, at the turning point).
    const a2 = this.acc.x * this.acc.x + this.acc.z * this.acc.z;
    const stop = against < 0 && a2 > 1 ? -against / a2 : Infinity;
    // (speeding up is over within a few ticks: only count on a little of it)
    const u = Math.min(t, stop, against < 0 ? 0.25 : 0.05);
    out.set(vel.x * u + 0.5 * this.acc.x * u * u, 0, vel.z * u + 0.5 * this.acc.z * u * u);
    // Beyond that horizon: steady (nothing more once stopped).
    const rest = stop <= t ? 0 : t - u;
    out.x += (vel.x + this.acc.x * u) * rest;
    out.z += (vel.z + this.acc.z * u) * rest;
    return out;
  }

  private predict(ideal: THREE.Vector3, vel: THREE.Vector3, remaining: number, p: StepParams, speed: number, scale: number, out: THREE.Vector3, ahead = -1): THREE.Vector3 {
    out.copy(ideal).setY(0);
    // Compensate for the body moving during the rest of the swing, and land ahead of the hip
    // while moving so the foot passes under the body mid-stance.
    this.drift(vel, remaining, _disp);
    out.x += _disp.x;
    out.z += _disp.z;
    if (speed > 0.3) {
      // Coming to a halt the foot lands closer: no speed left to step into.
      const v1x = vel.x + this.acc.x * Math.min(remaining, 0.25);
      const v1z = vel.z + this.acc.z * Math.min(remaining, 0.25);
      const keep = Math.max(0.2, Math.min(1, (v1x * vel.x + v1z * vel.z) / (speed * speed)));
      const a = ahead >= 0 ? Math.min(ahead, 0.4 * scale) : Math.min(p.threshold * scale * 0.6, 0.3 * scale);
      out.x += (vel.x / speed) * a * keep;
      out.z += (vel.z / speed) * a * keep;
    }
    return out;
  }

  private beginStep(i: 0 | 1, ideal: THREE.Vector3, idealYaw: number, vel: THREE.Vector3, speed: number, p: StepParams, scale: number, ahead = -1): void {
    const f = this.feet[i];
    f.swinging = true;
    f.fresh = false;
    f.u = 0;
    f.yawE0 = 0;
    f.skew = 1;
    f.stride = false;
    f.offBeat = false;
    f.aim = null;
    f.late = false;
    f.ahead = ahead;
    f.from.copy(f.planted);
    f.fromYaw = f.plantedYaw;
    this.predict(ideal, vel, p.swingDur, p, speed, scale, f.to, ahead);
    f.toYaw = idealYaw;
    const dist = f.from.distanceTo(f.to) / scale;
    // Short adjustments are quicker and lower than full strides; a step that turns the foot a lot
    // takes a little longer (the foot turns at most ~17 rad/s).
    f.dur = Math.max(0.06, p.swingDur * Math.min(1, 0.45 + dist * 1.4), Math.abs(wrap(idealYaw - f.fromYaw)) * 0.06);
    f.lift = Math.max(0.03, p.lift * Math.min(1, 0.5 + dist * 1.6));
  }
}

/** Highest pelvis height at which both ankles are within leg reach (knees never lock straight). */
export function fitPelvisY(pose: Pose, bulk = 1, useL = true, useR = true): number {
  if (Math.abs(wrap(pose.bodyPitch)) > 0.25 || Math.abs(wrap(pose.bodyRoll)) > 0.25) return pose.pelvis.y;
  const cy = Math.cos(pose.pelvisYaw);
  const sy = Math.sin(pose.pelvisYaw);
  let maxY = pose.pelvis.y;
  for (let k = 0; k < 2; k++) {
    if (!(k === 0 ? useL : useR)) continue;
    const foot = k === 0 ? pose.footL : pose.footR;
    const hx = (k === 0 ? 1 : -1) * 0.1 * bulk;
    _hip.set(pose.pelvis.x + hx * cy, 0, pose.pelvis.z - hx * sy);
    const yaw = k === 0 ? pose.footYawL : pose.footYawR;
    ankleOffset(k === 0 ? pose.footPitchL : pose.footPitchR, _ank);
    const h = Math.hypot(foot.x + _ank.f * Math.sin(yaw) - _hip.x, foot.z + _ank.f * Math.cos(yaw) - _hip.z);
    const reach = LEG * 0.975;
    if (h >= reach) continue;
    const y = foot.y + _ank.y + Math.sqrt(reach * reach - h * h) + 0.02;
    maxY = Math.min(maxY, y);
  }
  // Never drop more than 22 cm (beyond that the planter steps instead).
  return Math.max(pose.pelvis.y - 0.22, maxY);
}

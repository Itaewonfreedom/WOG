import * as THREE from 'three';

const fwd3 = (yaw: number, pitch: number, out = new THREE.Vector3()) => out.set(Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
const rightOf = (yaw: number, out = new THREE.Vector3()) => out.set(-Math.cos(yaw), 0, Math.sin(yaw));

export type CineStyle = 'finisher' | 'issen' | 'standoff' | 'killcam' | 'flow';

interface Cine {
  a: THREE.Vector3;
  b: THREE.Vector3;
  /** Framing axis / side fixed when the shot starts (subjects may pass through each other). */
  axis: THREE.Vector3;
  perp: THREE.Vector3;
  style: CineStyle;
  t: number;
  /** Nominal shot length (drives the camera move) … */
  dur: number;
  /** … and the hard limit after which the shot ends on its own (safety net). */
  maxDur: number;
  /** Shot progress 0..1 supplied by the action being filmed (overrides t / dur). */
  progress: number | null;
  side: number;
}

const _mid = new THREE.Vector3();
const _p2 = new THREE.Vector3();
const _camPos = new THREE.Vector3();
const _lookAt = new THREE.Vector3();
const _fin = new THREE.Vector3();
const _finLook = new THREE.Vector3();
const _v = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);
const _f = new THREE.Vector3();
const _r = new THREE.Vector3();
const _eye = new THREE.Vector3();
/** 도트 3D framing: a raised three-quarter view … */
export const COMBAT_PITCH = 0.29;
/** … whose view sits off the ranger→enemy line, so both fighters (and the enemy's whole
 *  wind-up) are seen side by side instead of the enemy hiding behind the ranger. */
const DUEL_YAW_OFFSET = 0.55;
/** Over-the-shoulder aim: the eye's offset to the side / back from the look-at point above the
 *  ranger, that point's height, and the height the reticle is laid on. */
const AIM_SHOULDER = 0.8;
const AIM_BACK = 2.2;
const TARGET_Y = 1.45;
const CHEST_Y = 1.15;
/** Frame-rate independent exponential approach factor. */
const approach = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

/**
 * Third-person camera with an over-the-shoulder aim mode, cinematic framing for
 * finishers / issen / standoffs (profile shots like a samurai film), and trauma shake.
 */
export class CameraRig {
  readonly camera: THREE.PerspectiveCamera;
  yaw = 0;
  pitch = COMBAT_PITCH;
  private dist = 4.7;
  private wasAiming = false;
  private aimLevel = 0;
  /** Where the camera looks from (the control heading `yaw` plus duel framing / catch-up). */
  private viewYaw = 0;
  /** `yaw` at the end of the last update (to tell the player's own turns apart). */
  private lastYaw = 0;
  private following = false;
  /** After lowering the bow: the view is left alone this long, so dodging out of an aim and back
   *  in (or a stagger) does not lose what the player was aiming at. */
  private aimGrace = 0;
  private readonly target = new THREE.Vector3(0, 1.4, 0);
  private readonly pos = new THREE.Vector3(0, 3, -5);
  private readonly look = new THREE.Vector3();
  private aimBlend = 0;
  private cine: Cine | null = null;
  private cineBlend = 0;
  private readonly cinePos = new THREE.Vector3();
  private readonly cineLook = new THREE.Vector3();
  private readonly focus = new THREE.Vector3();
  private focusW = 0;
  private cineFov = 44;
  private trauma = 0;
  private time = 0;
  private sinceManual = 99;
  fovKick = 0;
  sensitivity = 0.0024;

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(58, aspect, 0.05, 900);
  }

  get aiming(): boolean {
    return this.aimBlend > 0.5;
  }

  get inCinematic(): boolean {
    return this.cine !== null;
  }

  /** Style of the running shot (null when none). */
  get style(): CineStyle | null {
    return this.cine ? this.cine.style : null;
  }

  /** Mouse / right stick look. */
  look2(dx: number, dy: number): void {
    if (dx === 0 && dy === 0) return;
    this.yaw -= dx * this.sensitivity;
    this.pitch = Math.max(-0.55, Math.min(1.1, this.pitch + dy * this.sensitivity));
    this.sinceManual = 0;
    if (dy !== 0) this.aimLevel = 0;
  }

  shake(amount: number): void {
    this.trauma = Math.min(1, this.trauma + amount);
  }

  cinematic(a: THREE.Vector3, b: THREE.Vector3, style: CineStyle, dur: number, maxDur = dur): void {
    a = a.clone().setY(0);
    b = b.clone().setY(0);
    // Keep an ongoing shot of the same style (standoff is re-issued every frame).
    if (this.cine && this.cine.style === style && style === 'standoff') {
      const c = this.cine;
      c.a.copy(a);
      c.b.copy(b);
      c.t = Math.min(c.t, 0.5);
      c.dur = Math.max(c.dur, 1);
      c.maxDur = Math.max(c.maxDur, 1);
      // A chained standoff moves on to another enemy: re-frame on the new pair (profile again),
      // staying on the side the camera is already on.
      _v.subVectors(b, a).setY(0);
      if (_v.lengthSq() > 1e-4) {
        _v.normalize();
        if (Math.abs(_v.dot(c.axis)) < Math.cos(0.35)) {
          c.axis.copy(_v);
          const mid = _mid.copy(a).add(b).multiplyScalar(0.5);
          c.perp.set(-_v.z, 0, _v.x);
          const toCam = _p2.copy(this.cinePos).sub(mid).setY(0);
          if (toCam.dot(c.perp) < 0) c.perp.multiplyScalar(-1);
        }
      }
      return;
    }
    // Choose the profile side closest to the current view so the cut isn't jarring.
    const mid = a.clone().add(b).multiplyScalar(0.5);
    const axis = b.clone().sub(a).setY(0);
    if (axis.lengthSq() < 1e-6) axis.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    axis.normalize();
    const perp = new THREE.Vector3(-axis.z, 0, axis.x);
    const toCam = this.camera.position.clone().sub(mid).setY(0);
    const side = toCam.dot(perp) >= 0 ? 1 : -1;
    this.cine = { a: a.clone(), b: b.clone(), axis, perp: perp.multiplyScalar(side), style, t: 0, dur, maxDur: Math.max(dur, maxDur), progress: null, side };
    this.focusW = 0;
  }

  /**
   * Follow the live subjects of the current shot (called every frame while it runs). `focus` is
   * the contact point the shot should drift toward with weight `focusW` (0..1).
   */
  track(a: THREE.Vector3, b: THREE.Vector3, focus: THREE.Vector3 | null, focusW: number, progress: number | null = null): void {
    if (!this.cine) return;
    this.cine.a.copy(a).setY(0);
    this.cine.b.copy(b).setY(0);
    this.cine.progress = progress;
    if (focus) this.focus.copy(focus);
    this.focusW = focus ? focusW : 0;
  }

  /** End the shot now and hand back to the follow camera, looking the way the shot looked. */
  releaseCinematic(): void {
    if (!this.cine) return;
    this.cine = null;
    _v.subVectors(this.cineLook, this.cinePos);
    if (_v.x * _v.x + _v.z * _v.z > 1e-6) {
      // Keep looking the way the shot looked.
      this.yaw = this.viewYaw = this.lastYaw = Math.atan2(_v.x, _v.z);
      this.following = false;
      this.sinceManual = 0;
    }
  }

  /** New game: face `yaw` from the raised combat view, nothing carried over. */
  reset(yaw: number, player?: THREE.Vector3): void {
    this.yaw = this.viewYaw = this.lastYaw = yaw;
    // Start on the ranger instead of flying in from where the last game ended.
    if (player) this.target.copy(player).setY(player.y + 1.45);
    this.dist = 4.7;
    this.aimBlend = 0;
    this.aimGrace = 0;
    this.trauma = 0;
    this.fovKick = 0;
    this.sinceManual = 99;
    this.pitch = COMBAT_PITCH;
    this.following = false;
    this.aimLevel = 0;
    this.wasAiming = false;
    this.endCinematic();
  }

  /** 0 on wide screens … 1 on a phone held upright. */
  private tallness(): number {
    return Math.max(0, Math.min(1, (1.15 - this.camera.aspect) / 0.6));
  }

  /** Hard cut back (new game / title). */
  endCinematic(): void {
    this.cine = null;
    this.cineBlend = 0;
  }

  update(dt: number, player: THREE.Vector3, opts: { aiming: boolean; lockTarget: THREE.Vector3 | null; crowd: number; moveDir: THREE.Vector3 | null; slowmo: boolean; threat?: THREE.Vector3 | null }): void {
    this.time += dt;
    this.sinceManual += dt;

    // `yaw` is the control heading: "forward" on the stick walks along it and the bow aims along
    // it. `viewYaw` is where the camera looks from. Normally they are the same (free camera).
    // Whatever the player turned by hand since the last frame (look2):
    const manualTurn = wrap(this.yaw - this.lastYaw);
    // (Raising the bow again within the grace continues the same aim.)
    const aimStart = opts.aiming && !this.wasAiming && this.aimGrace <= 0;
    this.aimGrace = opts.aiming ? 0.7 : Math.max(0, this.aimGrace - dt);
    const holdView = opts.aiming || this.aimGrace > 0;
    // Following a target: locked on — or, unlocked, an enemy the ranger is already facing (the
    // heading is only ever nudged toward what is in front; it is never yanked around to an enemy
    // behind, and a focus that jumps elsewhere simply ends the follow).
    let follow: THREE.Vector3 | null = null;
    if (!opts.aiming) {
      if (opts.lockTarget) follow = opts.lockTarget;
      else if (opts.threat && this.sinceManual > 1.2 && !holdView) {
        const d = _v.subVectors(opts.threat, player);
        if (Math.abs(wrap(Math.atan2(d.x, d.z) - this.yaw)) < (this.following ? 1.4 : 1.0)) follow = opts.threat;
      }
    }
    let framed = false;
    let levelled = false;
    let bearing = 0;
    let apart = 9;
    if (follow) {
      const d = _v.subVectors(follow, player);
      apart = Math.hypot(d.x, d.z);
      // (Standing on top of the target gives no direction: keep the current heading.)
      if (d.x * d.x + d.z * d.z > 0.36) {
        // The heading points AT the target almost at once (no lag: holding forward closes in
        // instead of orbiting) …
        bearing = Math.atan2(d.x, d.z);
        this.yaw += wrap(bearing - this.yaw) * approach(opts.lockTarget ? 12 : 8, dt);
        framed = true;
      }
      if (opts.lockTarget) this.pitch += (COMBAT_PITCH - this.pitch) * approach(2, dt);
    }
    this.following = framed;
    if (framed) {
      // … while the VIEW turns at its own, slower pace (always the short way round) to a spot a
      // little off the ranger→enemy line (duel framing): the enemy stands beside the ranger on
      // screen, yet forward still closes in and left / right still circle evenly.
      // (It heads straight for the target's own bearing, not along the path the heading took.)
      // (blade to blade it swings out further, so the ranger's own back does not cover the opponent)
      const near = 1 + 0.55 * Math.max(0, Math.min(1, (3.4 - apart) / 1.6));
      this.viewYaw += wrap(bearing + near * DUEL_YAW_OFFSET * (1 - 0.74 * this.tallness()) - this.viewYaw) * approach(opts.lockTarget ? 4 : 1.6, dt);
    } else {
      // Free camera (the player took the view, is aiming, or nobody is in front to frame): the
      // picture stays where it is, plus the player's own turn …
      this.viewYaw += manualTurn;
      if (opts.aiming && opts.lockTarget && this.sinceManual > 0.25) {
        // … or, bow drawn while locked on, it keeps the reticle on the target's chest (the eye
        // sits beside the ranger, so that is not simply the target's bearing). Any look input
        // hands the reticle to the player.
        const d = _v.subVectors(opts.lockTarget, player);
        const dist = Math.max(1.2, Math.hypot(d.x, d.z));
        const side = Math.asin(Math.min(0.9, AIM_SHOULDER / dist));
        const k = approach(16, dt);
        this.viewYaw += wrap(Math.atan2(d.x, d.z) + side - this.viewYaw) * k;
        const h = dist * Math.cos(side) + AIM_BACK;
        let p = this.pitch;
        for (let n = 0; n < 3; n++) p = Math.atan((TARGET_Y + 0.1 + AIM_BACK * Math.sin(p) - CHEST_Y) / h) - 0.016;
        this.pitch += (p - this.pitch) * k;
        levelled = true;
      }
      if (opts.moveDir && this.sinceManual > 1.5 && !holdView) {
        const diff = wrap(Math.atan2(opts.moveDir.x, opts.moveDir.z) - this.viewYaw);
        if (Math.abs(diff) < 1.1) this.viewYaw += diff * approach(0.8, dt);
      }
      // … and the heading eases onto what is on screen (a held stick does not jump sideways).
      this.yaw += wrap(this.viewYaw - this.yaw) * approach(opts.aiming ? 24 : 8, dt);
    }
    this.yaw = wrap(this.yaw);
    this.viewYaw = wrap(this.viewYaw);
    this.lastYaw = this.yaw;
    // Drawing the bow levels the view (you aim along the arrow); lowering it returns to the
    // raised combat view. Only the player's own vertical look input cancels the levelling.
    if (aimStart) this.aimLevel = 0.35;
    this.wasAiming = opts.aiming;
    if (!opts.aiming || levelled) this.aimLevel = 0;
    if (this.aimLevel > 0) {
      this.aimLevel -= dt;
      this.pitch += (0.1 - this.pitch) * approach(14, dt);
    } else if (!holdView && this.sinceManual > 2) this.pitch += (COMBAT_PITCH - this.pitch) * approach(1.5, dt);

    this.aimBlend += ((opts.aiming ? 1 : 0) - this.aimBlend) * approach(12, dt);
    const wantDist = 4.25 + Math.min(1.1, Math.max(0, opts.crowd - 1) * 0.4) - (opts.slowmo ? 0.4 : 0) + 1.5 * this.tallness();
    this.dist += (wantDist - this.dist) * approach(2.5, dt);

    // Tall screens see a narrow slice sideways: a longer lens angle, more distance and a flatter
    // offset keep both fighters inside it.
    const tall = this.tallness();
    // Follow framing.
    const aimK = this.aimBlend;
    const viewYaw = this.viewYaw;
    const f = fwd3(viewYaw, this.pitch, _f);
    const r = rightOf(viewYaw, _r);
    this.target.lerp(_v.copy(player).setY(player.y + 1.45), approach(14, dt));
    const rest = 0.45 * (1 - 0.8 * tall);
    const shoulder = rest + aimK * (AIM_SHOULDER - rest);
    const d = this.dist * (1 - aimK) + AIM_BACK * aimK;
    const eye = _eye.copy(this.target).addScaledVector(r, shoulder).addScaledVector(f, -d);
    eye.y += aimK * 0.1;
    eye.y = Math.max(0.35, eye.y);
    this.pos.copy(eye);
    // Look a little past the ranger so the fight ahead sits mid-screen.
    this.look.copy(this.target).addScaledVector(r, shoulder).addScaledVector(f, 4);
    // (the thumbs cover the lower third of a tall screen: the fight sits above them)
    this.look.y -= (1 - aimK) * (0.3 + 0.55 * tall);

    // Cinematic override: the framing axis is fixed when the shot starts, the subjects are
    // followed live, and the view drifts to the contact point around the blow.
    if (this.cine) {
      const c = this.cine;
      c.t += dt;
      const mid = _mid.copy(c.a).add(c.b).multiplyScalar(0.5);
      const axis = c.axis;
      const perp = c.perp;
      const u = Math.min(1, c.progress ?? c.t / c.dur);
      const camPos = _camPos;
      const lookAt = _lookAt;
      switch (c.style) {
        case 'standoff':
          // Wide low profile shot, both fighters on screen.
          camPos.copy(mid).addScaledVector(perp, 7.5 - u * 1.5).setY(mid.y + 1.1);
          lookAt.copy(mid).setY(mid.y + 1.1);
          break;
        case 'issen':
          camPos.copy(mid).addScaledVector(perp, 3.6 + u * 0.8).addScaledVector(axis, -0.8 - u * 0.8).setY(mid.y + 0.9);
          lookAt.copy(mid).setY(mid.y + 1.1);
          break;
        case 'killcam':
          camPos.copy(c.b).addScaledVector(perp, 3.0).addScaledVector(axis, -1.5).setY(c.b.y + 1.0 + u * 0.4);
          lookAt.copy(c.b).setY(c.b.y + 0.9);
          break;
        default: {
          // Finisher: slow orbit around the pair, low and close.
          const orbit = (u - 0.5) * 0.7 * c.side;
          const p2 = _p2.copy(perp).applyAxisAngle(UP, orbit);
          camPos.copy(mid).addScaledVector(p2, 3.5).addScaledVector(axis, -0.9).setY(mid.y + 1.2 - u * 0.2);
          lookAt.copy(mid).setY(mid.y + 1.1);
        }
      }
      if (this.focusW > 0) lookAt.lerp(this.focus, Math.min(1, this.focusW) * 0.6);
      if (this.cineBlend === 0) {
        this.cinePos.copy(camPos);
        this.cineLook.copy(lookAt);
      }
      this.cinePos.lerp(camPos, approach(8, dt));
      this.cineLook.lerp(lookAt, approach(8, dt));
      if (c.t >= (c.progress === null ? c.dur : c.maxDur)) this.releaseCinematic();
    }
    this.cineBlend += ((this.cine ? 1 : 0) - this.cineBlend) * approach(this.cine ? 14 : 2.6, dt);
    if (this.cineBlend < 0.001) this.cineBlend = 0;
    const k = smooth(this.cineBlend);
    const finalPos = _fin.copy(this.pos).lerp(this.cinePos, k);
    const finalLook = _finLook.copy(this.look).lerp(this.cineLook, k);

    // Trauma shake.
    this.trauma = Math.max(0, this.trauma - dt * 1.6);
    const s = this.trauma * this.trauma;
    const n = (o: number) => Math.sin(this.time * 37 + o) * 0.5 + Math.sin(this.time * 61 + o * 2.3) * 0.5;
    finalPos.x += n(1) * 0.22 * s;
    finalPos.y += n(2) * 0.18 * s;
    finalPos.z += n(3) * 0.22 * s;

    this.camera.position.copy(finalPos);
    this.camera.lookAt(finalLook);
    this.camera.rotateZ(n(4) * 0.03 * s);

    // Keep the shot's lens while blending back out (the blend weight k takes it to the follow FOV).
    if (this.cine) this.cineFov = this.cine.style === 'standoff' ? 38 : 44;
    const cineFov = this.cineFov;
    const fov = (50 * (1 - aimK) + 46 * aimK) + 17 * this.tallness();
    this.fovKick *= Math.pow(0.02, dt);
    this.camera.fov = fov * (1 - k) + cineFov * k - this.fovKick;
    this.camera.updateProjectionMatrix();
  }

  /** Ray through the screen centre (reticle) for bow aiming. */
  aimRay(origin: THREE.Vector3, dir: THREE.Vector3): void {
    origin.copy(this.camera.position);
    this.camera.getWorldDirection(dir);
  }
}

function wrap(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function smooth(x: number): number {
  x = Math.max(0, Math.min(1, x));
  return x * x * (3 - 2 * x);
}

// Presentation-layer regression tests: timelines shared by core / poses / trails, finisher victims
// completing their death, foot planting, IK constraints and frame-rate independence.
// Runs the real Animator + CharacterView (three.js math only, no WebGL).
import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { World } from '../src/core/world';
import { emptyInput, type Button, type InputFrame } from '../src/core/input';
import type { CombatEvent, MoveDef } from '../src/core/types';
import type { Fighter } from '../src/core/fighter';
import { T } from '../src/core/tuning';
import { getMove } from '../src/core/moves';
import { startEnemyAttack } from '../src/core/ai';
import { doIssen, startFinisher } from '../src/core/combat';
import { FINISHER_TL, ISSEN_TL, releaseTicks } from '../src/core/timeline';
import { Animator, __animTest, swingTl } from '../src/render/anim';
import { CharacterView, type CharKind } from '../src/render/character';
import { SwordTrail } from '../src/render/fx';
import { trailSpec, type TrailSpec } from '../src/render/trail-spec';
import { CameraRig } from '../src/render/camera';
import { TimingRings } from '../src/render/timing-ring';
import { contactClear } from '../src/core/ai';
import { ankleOffset, applyKey, BALL, basePose, HEEL, slerpDir, yariGrip, type Pose } from '../src/render/pose';
import { Driver, duel } from './helpers';

// ── Harness: the same per-frame path as Game.syncViews ─────────────────────
interface View {
  anim: Animator;
  char: CharacterView;
}

class Sim {
  readonly views = new Map<number, View>();
  readonly events: { frame: number; ev: CombatEvent }[] = [];
  private readonly queue: { ev: CombatEvent; tick: number }[] = [];
  readonly held = new Set<Button>();
  private pressed: Button[] = [];
  private released: Button[] = [];
  move = { x: 0, z: 0 };
  frameNo = 0;
  simTime = 0;
  private lastClock = 0;
  constructor(
    readonly w: World,
    readonly hz = 60,
  ) {
    this.lastClock = w.simClock;
  }

  press(b: Button): void {
    this.held.add(b);
    this.pressed.push(b);
  }
  release(b: Button): void {
    this.held.delete(b);
    this.released.push(b);
  }
  tap(b: Button): void {
    this.press(b);
    this.frame();
    this.release(b);
  }

  private input(): InputFrame {
    const f = emptyInput();
    f.move = this.move;
    for (const b of this.held) f.held[b] = true;
    for (const b of this.pressed) f.pressed[b] = true;
    for (const b of this.released) f.released[b] = true;
    this.pressed = [];
    this.released = [];
    return f;
  }

  view(f: Fighter): View {
    let v = this.views.get(f.id);
    if (!v) {
      const kind: CharKind = f.isPlayer ? 'player' : (f.arch!.id as CharKind);
      v = { anim: new Animator(kind), char: new CharacterView(kind, new THREE.Texture()) };
      this.views.set(f.id, v);
    }
    return v;
  }

  frame(after?: (f: Fighter, v: View, pose: Pose, simDt: number) => void): void {
    const dt = 1 / this.hz;
    const w = this.w;
    w.update(dt, this.input());
    // Like Game.frame: reactions play when the display reaches the tick the event happened on.
    for (const e of w.drainTimedEvents()) {
      this.events.push({ frame: this.frameNo, ev: e.ev });
      this.queue.push(e);
    }
    while (this.queue.length && this.queue[0].tick <= w.displayTick + 1e-6) {
      const ev = this.queue.shift()!.ev;
      if (ev.type === 'hit') {
        const tgt = w.get(ev.target);
        const att = w.get(ev.attacker);
        if (tgt && att) {
          const dx = tgt.pos.x - att.pos.x;
          const dz = tgt.pos.z - att.pos.z;
          const l = Math.hypot(dx, dz) || 1;
          const c = Math.cos(tgt.yaw);
          const s = Math.sin(tgt.yaw);
          this.view(tgt).anim.onHit(tgt, (dx * c - dz * s) / l, (dx * s + dz * c) / l, 0, ev.atkType, ev.heavy);
        }
      }
    }
    // Same clock as Game.frame: simulation time actually elapsed this frame.
    const clock = w.simClock;
    const simDt = Math.max(0, clock - this.lastClock);
    this.lastClock = clock;
    this.simTime += simDt;
    for (const f of w.fighters) {
      const v = this.view(f);
      const a = w.alpha;
      const x = f.prevPos.x + (f.pos.x - f.prevPos.x) * a;
      const z = f.prevPos.z + (f.pos.z - f.prevPos.z) * a;
      let dy = f.yaw - f.prevYaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      const yaw = f.prevYaw + dy * a;
      const pose = v.anim.update(f, w, a, simDt, new THREE.Vector3(x, 0, z), yaw);
      v.char.root.position.set(x, 0, z);
      v.char.root.rotation.y = yaw + pose.bodyYaw;
      v.char.root.scale.setScalar(f.size);
      v.char.applyPose(pose, f.speed, simDt);
      v.char.root.updateMatrixWorld(true);
      after?.(f, v, pose, simDt);
    }
    this.frameNo++;
  }

  run(n: number, after?: (f: Fighter, v: View, pose: Pose, simDt: number) => void): void {
    for (let i = 0; i < n; i++) this.frame(after);
  }
}

function soloWorld(): World {
  const w = new World(5);
  w.player.pos = { x: 0, z: 0 };
  w.player.prevPos = { x: 0, z: 0 };
  w.player.yaw = 0;
  w.player.prevYaw = 0;
  return w;
}

function duelWorld(arch: 'dummy' | 'ronin' | 'armored' | 'spear' | 'shield', dist: number): { w: World; e: Fighter } {
  const w = soloWorld();
  const e = w.spawn(arch, { x: 0, z: dist }, Math.PI);
  e.brain!.aware = false;
  e.brain!.cooldown = 1e9;
  return { w, e };
}

/** The footprint (where the flat foot stands), whatever the ankle is doing: found back from the
 *  drawn foot through the point it rolls on — the ball with the heel up, the heel with the toes up. */
const footWorld = (char: CharacterView, which: 'L' | 'R', out = new THREE.Vector3()) => {
  const m = (char as unknown as Record<string, THREE.Mesh>)[which === 'L' ? 'footLMesh' : 'footRMesh'];
  const e = new THREE.Euler().setFromQuaternion(m.quaternion, 'YXZ');
  const contact = Math.abs(e.x) > 1.3 ? 0 : e.x >= 0 ? BALL : -HEEL;
  out.set(0, 0, contact).applyQuaternion(m.quaternion).add(m.position);
  if (contact) out.sub(new THREE.Vector3(Math.sin(e.y), 0, Math.cos(e.y)).multiplyScalar(contact));
  return m.parent!.localToWorld(out);
};

function stanceKeyPose(kind: CharKind, key: Parameters<typeof applyKey>[1]): Pose {
  const fam = __animTest.FAMILY[kind];
  const stance = applyKey(basePose(), __animTest.STANCE[fam], basePose());
  return applyKey(stance, key, basePose());
}

// ── 1. Death of a finished victim (core) ────────────────────────────────────
describe('처치 연출: finished → 쓰러짐 → dead', () => {
  const cases: [string, (w: World, p: Fighter, e: Fighter) => void][] = [
    ['일섬', (w, p, e) => doIssen(w, p, e, false)],
    ['튕기기 일섬', (w, p, e) => doIssen(w, p, e, true)],
    ['일도양단', (w, p, e) => startFinisher(w, p, e, 'slash')],
    ['심장 관통', (w, p, e) => startFinisher(w, p, e, 'thrust')],
    ['흘려베기', (w, p, e) => startFinisher(w, p, e, 'flow')],
  ];
  for (const [name, start] of cases) {
    it(`${name}: 피해자는 연출을 끝까지 진행한 뒤 dead가 되고, 처치는 한 번만 집계된다`, () => {
      const { w, d, p, e } = duel('ronin', 2.0);
      if (name !== '일섬' && name !== '튕기기 일섬') e.set('broken', 400);
      start(w, p, e);
      const dur = e.act.dur;
      let prevT = -1;
      let maxT = -1;
      for (let i = 0; i < dur + 40; i++) {
        // Keep attacking: re-hits must be blocked while the victim is dying.
        if (i > 2 && i % 7 === 0) d.tap(i % 14 === 0 ? 'slash' : 'thrust');
        else d.tick();
        if (e.act.kind === 'finished') {
          // Always advancing (never stuck on a frame).
          expect(e.act.t).toBeGreaterThan(prevT);
          prevT = e.act.t;
          maxT = Math.max(maxT, e.act.t);
        }
      }
      expect(e.act.kind).toBe('dead');
      expect(maxT).toBeGreaterThanOrEqual(dur - 2);
      expect(w.stats.kills).toBe(1);
      expect(d.count('kill')).toBe(1);
      expect(d.events.filter((ev) => ev.type === 'hit' && ev.target === e.id).length).toBe(0);
      expect(e.hp).toBe(0);
    });
  }

  it('보스는 일섬으로 죽지 않으면 finished 후 경직으로 돌아온다 (처치 없음)', () => {
    const { w, d, p, e } = duel('ronin', 2.0);
    (e as { arch: unknown }).arch = { ...e.arch!, isBoss: true };
    doIssen(w, p, e, false);
    d.tick(80);
    expect(e.hp).toBeGreaterThan(0);
    expect(e.act.kind).not.toBe('dead');
    expect(w.stats.kills).toBe(0);
  });
});

// ── 2. One timeline for damage, sound, pose and trail ───────────────────────
describe('타이밍 통일', () => {
  it('흘려베기: 코어 impact · 공유 타임라인 · 공격 키 포즈 · 피해자 반응 · 트레일이 같은 틱(12)을 쓴다', () => {
    expect(FINISHER_TL.flow.contact).toBe(T.finisherImpact.flow);
    expect(FINISHER_TL.flow.contact).toBe(12);
    const keys = __animTest.finisherKeys('flow');
    const strikeKey = keys.find((k) => k.ease === 'in')!;
    expect(strikeKey.t).toBe(12);
    expect(FINISHER_TL.flow.trail[0]).toBeLessThan(12);
    expect(FINISHER_TL.flow.trail[1]).toBeGreaterThan(12);

    const { w, d, p, e } = duel('armored', 1.6);
    e.set('overextended', 60);
    startFinisher(w, p, e, 'flow');
    let impactAt = -1;
    for (let i = 0; i < 20 && impactAt < 0; i++) {
      d.step();
      if (d.events.some((ev) => ev.type === 'finisherImpact')) impactAt = p.act.t;
    }
    expect(impactAt).toBe(12);
  });

  it('모든 피니쉬 impact 틱이 공유 타임라인의 contact와 같다', () => {
    for (const kind of ['slash', 'thrust', 'flow'] as const) {
      const { w, d, p, e } = duel('ronin', 2.0);
      e.set('broken', 400);
      startFinisher(w, p, e, kind);
      let at = -1;
      for (let i = 0; i < 80 && at < 0; i++) {
        d.step();
        if (d.events.some((ev) => ev.type === 'finisherImpact')) at = p.act.t;
      }
      expect(at).toBe(FINISHER_TL[kind].contact);
    }
  });

  it('휘두름 소리는 release 틱, 피해·히트스톱은 첫 active 틱 — 입력 반응(startup)은 그대로', () => {
    for (const id of ['r_s1', 'r_t1', 'r_hs', 'r_ht', 'r_bash']) {
      const m = getMove(id);
      const { w, d, e } = duel('dummy', 2.0);
      e.hp = 9999;
      e.maxHp = 9999;
      e.maxPosture = 9999;
      // Heavy moves come from a charge; start the attack directly through the input path.
      if (m.heavy) {
        d.press(m.type === 'thrust' ? 'thrust' : 'slash');
        d.tick(T.chargeMax + 5);
        d.release(m.type === 'thrust' ? 'thrust' : 'slash');
      } else if (id === 'r_bash') {
        d.press('guard');
        d.tick(2);
        d.tap('slash');
      } else d.press(m.type === 'thrust' ? 'thrust' : 'slash');
      let swingT = -1;
      let hitT = -1;
      for (let i = 0; i < 40 && hitT < 0; i++) {
        const n0 = d.events.length;
        if (i === 1 && !m.heavy && id !== 'r_bash') d.release(m.type === 'thrust' ? 'thrust' : 'slash');
        else d.step();
        for (const ev of d.events.slice(n0)) {
          if (ev.type === 'swing' && swingT < 0) swingT = w.player.act.t;
          if (ev.type === 'hit' && ev.attacker === w.player.id) hitT = w.player.act.t;
        }
      }
      expect(w.player.act.move?.id).toBe(id);
      expect(hitT, id).toBe(m.startup);
      if (m.type !== 'blunt') expect(swingT, id).toBe(m.startup - releaseTicks(m));
      if (m.heavy) d.release('guard');
    }
  });

  it('첫 active 틱(피해가 들어가는 순간)의 포즈는 windup이 아니라 타격 키다', () => {
    const moves = ['r_s1', 'r_s2', 'r_s3', 'r_t1', 'r_t2', 'r_t3', 'r_st', 'r_ts', 'r_hs', 'r_ht'];
    for (const id of moves) {
      const m = getMove(id);
      const sw = __animTest.RANGER[id];
      const strike = stanceKeyPose('player', sw.strike);
      const wind = stanceKeyPose('player', sw.windup);
      const { w } = duelWorld('dummy', 6);
      const sim = new Sim(w);
      sim.frame();
      w.player.set('attack', m.startup + m.active + m.recovery, { move: m, lunge: 0 });
      // The frame that shows the contact tick (what hit-stop holds: alpha = 1).
      const anim = sim.view(w.player).anim;
      w.player.act.t = m.startup;
      const root = new THREE.Vector3();
      anim.update(w.player, w, 1, 1 / 60, root, 0);
      const pose = anim.rawPose;
      const dStrike = pose.handR.distanceTo(strike.handR);
      const dWind = pose.handR.distanceTo(wind.handR);
      expect(dStrike, id).toBeLessThan(0.02);
      expect(pose.bladeR.angleTo(strike.bladeR), id).toBeLessThan(0.05);
      if (wind.handR.distanceTo(strike.handR) > 0.1) expect(dWind, id).toBeGreaterThan(0.08);
      // One tick before contact the blade is already travelling (not parked at the windup).
      const tl = swingTl(m);
      expect(tl.release).toBeLessThan(tl.contact);
      expect(tl.contact).toBe(m.startup);
    }
  });
});

// ── 3. Feet ─────────────────────────────────────────────────────────────────
describe('발 접지', () => {
  function walk(hz: number, move: { x: number; z: number }, seconds: number) {
    const w = soloWorld();
    const sim = new Sim(w, hz);
    sim.move = move;
    let maxSlide = 0;
    let landings = 0;
    const prev = { L: new THREE.Vector3(), R: new THREE.Vector3() };
    const planted = { L: false, R: false };
    let maxAnkleStretch = 0;
    sim.run(Math.round(seconds * hz), (f, v) => {
      if (!f.isPlayer) return;
      landings += v.anim.landings.length;
      for (const [s, i] of [['L', 0], ['R', 1]] as const) {
        const now = footWorld(v.char, s);
        const isPlanted = v.anim.planter.isPlanted(i);
        if (isPlanted && planted[s]) maxSlide = Math.max(maxSlide, Math.hypot(now.x - prev[s].x, now.z - prev[s].z));
        planted[s] = isPlanted;
        prev[s].copy(now);
      }
      // A planted leg never has to be clamped: the pelvis is lowered to fit the planted feet.
      const pose = v.anim.pose;
      for (const [foot, side, i] of [[pose.footL, 1, 0], [pose.footR, -1, 1]] as const) {
        if (!v.anim.planter.isPlanted(i)) continue;
        const hip = new THREE.Vector3(pose.pelvis.x + side * 0.1, pose.pelvis.y - 0.02, pose.pelvis.z);
        const off = ankleOffset(i === 0 ? pose.footPitchL : pose.footPitchR, { f: 0, y: 0 });
        const yw = i === 0 ? pose.footYawL : pose.footYawR;
        const ank = foot.clone().add(new THREE.Vector3(Math.sin(yw) * off.f, off.y, Math.cos(yw) * off.f));
        maxAnkleStretch = Math.max(maxAnkleStretch, hip.distanceTo(ank));
      }
    });
    return { maxSlide, landings, maxAnkleStretch, sim };
  }

  it('걷기·횡이동·후진: 지지발은 월드 공간에 고정(미끄러짐 < 3mm/프레임), 발은 번갈아 착지한다', () => {
    for (const mv of [{ x: 0, z: 1 }, { x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: -1 }]) {
      const r = walk(60, mv, 2);
      expect(r.maxSlide, JSON.stringify(mv)).toBeLessThan(0.003);
      expect(r.landings, JSON.stringify(mv)).toBeGreaterThan(4);
      expect(r.maxAnkleStretch, JSON.stringify(mv)).toBeLessThan(0.876);
    }
  });

  it('회전베기: 앞발은 제자리에서 피벗하고, 다른 발은 땅에 끌리지 않고 돌아 나간 뒤 착지한다', () => {
    const { w, e } = duelWorld('dummy', 6);
    void e;
    const sim = new Sim(w, 60);
    sim.run(3);
    const m = getMove('r_s4');
    w.player.set('attack', m.startup + m.active + m.recovery, { move: m, lunge: 0 });
    let maxGroundSlide = 0;
    let pivotSlide = 0;
    let landedAfter = false;
    const prev = { L: new THREE.Vector3(), R: new THREE.Vector3() };
    let have = false;
    let spun = 0;
    sim.run(m.startup + m.active + m.recovery + 5, (f, v, pose) => {
      if (!f.isPlayer) return;
      spun = Math.max(spun, pose.bodyYaw);
      const L = footWorld(v.char, 'L');
      const R = footWorld(v.char, 'R');
      if (have) {
        const dL = Math.hypot(L.x - prev.L.x, L.z - prev.L.z);
        const dR = Math.hypot(R.x - prev.R.x, R.z - prev.R.z);
        // Only count frames where the foot is on the ground in both frames (a low step is not a slide).
        if (L.y < 0.005 && prev.L.y < 0.005) pivotSlide = Math.max(pivotSlide, dL);
        if (R.y < 0.005 && prev.R.y < 0.005) maxGroundSlide = Math.max(maxGroundSlide, dR);
      }
      prev.L.copy(L);
      prev.R.copy(R);
      have = true;
      if (f.act.kind === 'attack' && f.act.t > 25) for (const l of v.anim.landings) if (l.foot === 1) landedAfter = true;
    });
    expect(spun).toBeGreaterThan(Math.PI * 1.9);
    expect(pivotSlide).toBeLessThan(0.003);
    expect(maxGroundSlide).toBeLessThan(0.02);
    expect(landedAfter).toBe(true);
  });

  it('연격·일섬 돌진 중에도 땅에 닿은 발은 미끄러지지 않고, 발이 한 프레임에 튀지 않는다', () => {
    for (const scenario of ['combo', 'issen'] as const) {
      const { w, e } = duelWorld(scenario === 'combo' ? 'dummy' : 'ronin', 2.4);
      if (scenario === 'combo') {
        e.hp = 9999;
        e.maxHp = 9999;
        e.maxPosture = 9999;
      }
      const sim = new Sim(w, 60);
      sim.run(3);
      if (scenario === 'issen') doIssen(w, w.player, e, false);
      const prev = { L: new THREE.Vector3(), R: new THREE.Vector3() };
      const prevRoot = new THREE.Vector3();
      let have = false;
      let maxGroundSlide = 0;
      let maxPop = 0;
      const seq: Button[] = scenario === 'combo' ? ['slash', 'slash', 'thrust', 'slash', 'thrust', 'slash'] : [];
      const planted = { L: false, R: false };
      const step = (f: Fighter, v: View, _pose: Pose, simDt: number) => {
        if (!f.isPlayer) return;
        const root = v.char.root.position;
        for (const s of ['L', 'R'] as const) {
          const now = footWorld(v.char, s);
          const isP = v.anim.planter.isPlanted(s === 'L' ? 0 : 1);
          if (have) {
            const d = Math.hypot(now.x - prev[s].x, now.z - prev[s].z);
            // Planted in both frames: must not skid.
            if (isP && planted[s]) maxGroundSlide = Math.max(maxGroundSlide, d);
            // Relative to the displayed body, a stepping foot moves at most ~20 m/s (of simulation
            // time) — anything faster is a teleport.
            const rx = now.x - prev[s].x - (root.x - prevRoot.x);
            const rz = now.z - prev[s].z - (root.z - prevRoot.z);
            if (simDt > 0) maxPop = Math.max(maxPop, Math.hypot(rx, rz) / simDt);
          }
          prev[s].copy(now);
          planted[s] = isP;
        }
        prevRoot.copy(root);
        have = true;
      };
      if (seq.length) for (const b of seq) {
        sim.tap(b);
        sim.run(16, step);
      }
      else sim.run(90, step);
      expect(maxGroundSlide, scenario).toBeLessThan(0.006);
      // (the planted foot is left behind at the speed of the lunge: up to ~23 m/s)
      expect(maxPop, scenario).toBeLessThan(25);
    }
  });

  it('30/60/120Hz에서 같은 이동의 보폭 수가 같다 (프레임 독립)', () => {
    const counts = [30, 60, 120].map((hz) => walk(hz, { x: 0, z: 1 }, 2).landings);
    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1);
  });

  it('공격 돌진: 앞발이 들렸다가 contact 틱에 착지한다 (fumikomi)', () => {
    const { w, e } = duelWorld('dummy', 3.0);
    e.hp = 9999;
    e.maxHp = 9999;
    e.maxPosture = 9999;
    const sim = new Sim(w, 60);
    sim.run(3);
    const landT: number[] = [];
    sim.tap('slash');
    sim.run(30, (f, v) => {
      if (f.isPlayer && f.act.kind === 'attack') for (const l of v.anim.landings) if (l.foot === 0) landT.push(f.act.t);
    });
    const m = getMove('r_s1');
    expect(landT).toContain(m.startup);
  });
});

// ── 4. IK constraints ───────────────────────────────────────────────────────
describe('IK', () => {
  it('양손 무기: 도달거리 보정 후에도 두 손이 같은 그립을 잡는다', () => {
    for (const [kind, grip] of [['ronin', -0.2], ['armored', -0.25], ['spear', 0]] as const) {
      const char = new CharacterView(kind, new THREE.Texture());
      const p = basePose();
      const blade = new THREE.Vector3();
      for (let i = 0; i < 40; i++) {
        // Wild targets, far out of reach, in every direction.
        p.handR.set(Math.sin(i) * 1.4, 1.2 + Math.cos(i * 1.7) * 0.9, Math.cos(i) * 1.4);
        p.handL.set(-p.handR.x, p.handR.y * 0.5, -p.handR.z);
        p.bladeR.set(Math.sin(i * 0.7), Math.cos(i * 1.3), Math.sin(i * 2.1) + 0.2).normalize();
        char.applyPose(p, 0, 1 / 60);
        blade.copy(p.bladeR);
        // (the spear's shaft slides through the lead hand as it goes forward)
        const expected = char.jHandR.clone().addScaledVector(blade, kind === 'spear' ? yariGrip(p.handR.z) : grip);
        expect(char.jHandL.distanceTo(expected), kind).toBeLessThan(1e-3);
      }
    }
  });

  it('팔꿈치·무릎: 손이 pole 축을 지나가도 관절이 한 프레임에 뒤집히지 않는다', () => {
    const char = new CharacterView('player', new THREE.Texture());
    const p = basePose();
    const elbow = new THREE.Vector3();
    const last = new THREE.Vector3();
    let maxJump = 0;
    for (let i = 0; i <= 120; i++) {
      // Sweep the right hand from in front, over the shoulder, to behind (through the pole axis).
      const a = (i / 120) * Math.PI * 1.6;
      p.handR.set(-0.19 - 0.35 * Math.sin(a) * 0.4, 1.37 - 0.45 * Math.cos(a), 0.45 * Math.cos(a * 0.9));
      char.applyPose(p, 0, 1 / 60);
      (char as unknown as { joints: THREE.Mesh[] }).joints[0].getWorldPosition(elbow);
      if (i > 0) maxJump = Math.max(maxJump, elbow.distanceTo(last));
      last.copy(elbow);
    }
    expect(maxJump).toBeLessThan(0.08);
  });

  it('발목이 도달거리로 끌려와도 발은 발목에서 떨어지지 않는다', () => {
    const char = new CharacterView('player', new THREE.Texture());
    const p = basePose();
    p.footL.set(0.13, 0, 1.4); // far out of reach
    char.applyPose(p, 0, 1 / 60);
    const c = char as unknown as { footLMesh: THREE.Mesh; shinL: { mesh: THREE.Mesh } };
    const foot = c.footLMesh.position;
    const shin = c.shinL.mesh;
    const ankle = new THREE.Vector3(0, 1, 0).applyQuaternion(shin.quaternion).multiplyScalar(shin.scale.y).add(shin.position);
    expect(Math.abs(ankle.x - foot.x) + Math.abs(ankle.z - foot.z)).toBeLessThan(1e-4);
    expect(Math.abs(ankle.y - 0.07 - foot.y)).toBeLessThan(1e-4);
  });

  it('반대 방향 벡터 보간이 영벡터나 NaN을 만들지 않는다', () => {
    const pairs: [THREE.Vector3, THREE.Vector3][] = [
      [new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1)],
      [new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1, 0)],
      [new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0)],
      [new THREE.Vector3(0.3, 0.2, 0.9).normalize(), new THREE.Vector3(-0.3, -0.2, -0.9).normalize()],
    ];
    const out = new THREE.Vector3();
    for (const [a, b] of pairs) {
      for (let i = 0; i <= 10; i++) {
        slerpDir(a, b, i / 10, out);
        expect(Number.isFinite(out.x + out.y + out.z)).toBe(true);
        expect(out.length()).toBeCloseTo(1, 5);
      }
      slerpDir(a, b, 0.5, out);
      expect(Math.abs(out.dot(a))).toBeLessThan(1e-6);
      slerpDir(a, b, 1, out);
      expect(out.distanceTo(b)).toBeLessThan(1e-6);
    }
  });
});

// ── 5. Finisher contact & corpse continuity ─────────────────────────────────
describe('공격자·피해자 연출', () => {
  it('피니쉬 contact에서 칼날이 피해자 몸통에 닿는다 (적 크기·위치 반영)', () => {
    for (const arch of ['ronin', 'armored'] as const) {
      for (const kind of ['slash', 'thrust'] as const) {
        const { w, e } = duelWorld(arch, 2.2);
        const sim = new Sim(w, 60);
        sim.run(2);
        e.set('broken', 400);
        startFinisher(w, w.player, e, kind);
        let best = Infinity;
        const tl = FINISHER_TL[kind];
        sim.run(90, (f, v) => {
          if (!f.isPlayer || f.act.kind !== 'finisher' || f.act.t !== tl.contact) return;
          const base = new THREE.Vector3();
          const tip = new THREE.Vector3();
          v.char.bladeWorld(base, tip);
          // Distance from the victim's chest axis (vertical line through the torso) to the blade segment.
          const chest = new THREE.Vector3(e.pos.x, 1.2 * e.size, e.pos.z);
          const seg = new THREE.Line3(base, tip);
          const q = new THREE.Vector3();
          seg.closestPointToPoint(chest, true, q);
          // Horizontal gap to the torso axis, and the height must be on the torso too.
          const gap = Math.hypot(q.x - chest.x, q.z - chest.z) + Math.max(0, Math.abs(q.y - chest.y) - 0.3 * e.size);
          best = Math.min(best, gap);
        });
        // Within the torso radius (≈0.15–0.2 m) at torso height: the blade is in the body.
        expect(best, `${arch}/${kind}`).toBeLessThan(0.2 * e.size);
      }
    }
  });

  it('처치된 피해자는 쓰러진 자세로 dead에 들어가고 그 자세를 그대로 유지한다', () => {
    for (const kind of ['slash', 'thrust', 'flow', 'issen'] as const) {
      const { w, e } = duelWorld('ronin', 2.0);
      const sim = new Sim(w, 60);
      sim.run(2);
      if (kind === 'issen') doIssen(w, w.player, e, false);
      else {
        e.set(kind === 'flow' ? 'overextended' : 'broken', 400);
        startFinisher(w, w.player, e, kind);
      }
      let lastFinished: Pose | null = null;
      let firstDead: Pose | null = null;
      let final: Pose | null = null;
      let maxJump = 0;
      const prevHead = new THREE.Vector3();
      let havePrev = false;
      sim.run(200, (f, v, pose) => {
        if (f.id !== e.id) return;
        const head = (v.char as unknown as { head: THREE.Group }).head.getWorldPosition(new THREE.Vector3());
        if (havePrev) maxJump = Math.max(maxJump, head.distanceTo(prevHead));
        prevHead.copy(head);
        havePrev = true;
        const snap = JSON.parse(JSON.stringify(pose)) as Pose;
        if (f.act.kind === 'finished') lastFinished = snap;
        if (f.act.kind === 'dead' && !firstDead) firstDead = snap;
        final = snap;
      });
      expect(e.act.kind, kind).toBe('dead');
      const lf = lastFinished as unknown as Pose;
      const fd = firstDead as unknown as Pose;
      const fin = final as unknown as Pose;
      // The corpse continues the very same fall (no pop when 'finished' turns into 'dead')…
      expect(Math.abs(fd.bodyPitch - lf.bodyPitch) + Math.abs(fd.bodyRoll - lf.bodyRoll), kind).toBeLessThan(0.2);
      expect(Math.abs(fd.pelvis.y - lf.pelvis.y), kind).toBeLessThan(0.06);
      // …and ends lying on the ground.
      expect(Math.hypot(fin.bodyPitch, fin.bodyRoll), kind).toBeGreaterThan(1.2);
      expect(fin.pelvis.y, kind).toBeLessThan(0.3);
      // No teleporting head at any frame of the death (max ~0.25 m per 60 Hz frame).
      expect(maxJump, kind).toBeLessThan(0.25);
    }
  });

  it('피격 반응은 맞은 방향에 따라 달라진다 (앞에서 맞으면 뒤로, 뒤에서 맞으면 앞으로)', () => {
    const lean = (pushZ: number) => {
      const { w, e } = duelWorld('ronin', 2.0);
      const sim = new Sim(w, 60);
      sim.run(2);
      e.set('hitstun', T.hitstun);
      sim.view(e).anim.onHit(e, 0, pushZ, 0, 'slash', false);
      let peak = 0;
      sim.run(6, (f, _v, pose) => {
        if (f.id === e.id) peak = pose.lean;
      });
      return peak;
    };
    const fromFront = lean(-1);
    const fromBack = lean(1);
    expect(fromFront).toBeLessThan(fromBack - 0.2);
  });
});

// ── 6. Trails & frame independence ──────────────────────────────────────────
describe('트레일 · 프레임 독립', () => {
  function swingTrail(hz: number, freezeFrames = 0) {
    const tr = new SwordTrail(0xffffff);
    const base = new THREE.Vector3();
    const tip = new THREE.Vector3();
    const n = Math.round(0.2 * hz);
    let maxSamples = 0;
    for (let i = 0; i <= n; i++) {
      const t = i / hz;
      const a = t * 12;
      base.set(Math.sin(a) * 0.3, 1.2, Math.cos(a) * 0.3);
      tip.set(Math.sin(a) * 1.0, 1.2, Math.cos(a) * 1.0);
      tr.update(base, tip, true, i === 0 ? 0 : 1 / hz, 1);
      if (i === Math.floor(n / 2)) for (let k = 0; k < freezeFrames; k++) tr.update(base, tip, true, 0, 1);
      maxSamples = Math.max(maxSamples, tr.sampleCount);
    }
    const pos = (tr.mesh.geometry.getAttribute('position') as THREE.BufferAttribute).array as Float32Array;
    const alpha = (tr.mesh.geometry.getAttribute('alpha') as THREE.BufferAttribute).array as Float32Array;
    return { tr, pos: Array.from(pos), alpha: Array.from(alpha), maxSamples };
  }

  it('트레일 리본 모양이 30/60/120Hz에서 같다', () => {
    const r60 = swingTrail(60);
    const visible60 = r60.alpha.filter((a) => a > 0).length;
    expect(visible60).toBeGreaterThan(40);
    for (const hz of [30, 120]) {
      const r = swingTrail(hz);
      let maxD = 0;
      for (let v = 0; v < r.alpha.length; v++) {
        expect(r.alpha[v] > 0, `${hz}Hz vertex ${v}`).toBe(r60.alpha[v] > 0);
        if (r.alpha[v] <= 0) continue;
        const i = v * 3;
        maxD = Math.max(maxD, Math.hypot(r.pos[i] - r60.pos[i], r.pos[i + 1] - r60.pos[i + 1], r.pos[i + 2] - r60.pos[i + 2]));
      }
      expect(maxD, `${hz}Hz`).toBeLessThan(0.02);
    }
  });

  it('히트스톱·일시정지(dt=0) 동안 샘플이 쌓이지 않는다', () => {
    const a = swingTrail(60, 0);
    const b = swingTrail(60, 30);
    expect(b.maxSamples).toBe(a.maxSamples);
  });

  it('새 공격(키 변경)은 제자리에서 이어져도 이전 리본과 잇지 않는다', () => {
    const tr = new SwordTrail(0xffffff);
    const base = new THREE.Vector3(0, 1, 0);
    const tip = new THREE.Vector3(0, 1, 1);
    tr.update(base, tip, true, 1 / 60, 1);
    tr.update(base.set(0.02, 1, 0), tip.set(0.3, 1, 0.95), true, 1 / 60, 1);
    // Next strike, same place, other key: only its own (single-sample) ribbon — no quad yet.
    tr.update(base.set(0.03, 1, 0), tip.set(-0.3, 1.2, 0.9), true, 1 / 60, 2);
    const pos = (tr.mesh.geometry.getAttribute('position') as THREE.BufferAttribute).array as Float32Array;
    const idx = (tr.mesh.geometry.getIndex() as THREE.BufferAttribute).array as Uint16Array;
    // Any drawn quad may only join cross-sections of the first strike (tips with x >= 0).
    for (let i = 0; i < tr.drawnIndices; i++) expect(pos[idx[i] * 3], `vertex ${idx[i]}`).toBeGreaterThan(-0.01);
  });

  it('슬로모·고주사율(240Hz)에서도 트레일이 그려지고 모양이 같다', () => {
    const run = (hz: number, ts: number) => {
      const tr = new SwordTrail(0xffffff);
      const base = new THREE.Vector3();
      const tip = new THREE.Vector3();
      const simLen = 0.2;
      const n = Math.round((simLen / ts) * hz);
      let drawnFrames = 0;
      for (let i = 0; i <= n; i++) {
        const t = (i / hz) * ts;
        const a = t * 12;
        base.set(Math.sin(a) * 0.3, 1.2, Math.cos(a) * 0.3);
        tip.set(Math.sin(a), 1.2, Math.cos(a));
        tr.update(base, tip, true, i === 0 ? 0 : ts / hz, 1);
        if (tr.drawnIndices > 0) drawnFrames++;
      }
      const pos = Array.from((tr.mesh.geometry.getAttribute('position') as THREE.BufferAttribute).array as Float32Array);
      const alpha = Array.from((tr.mesh.geometry.getAttribute('alpha') as THREE.BufferAttribute).array as Float32Array);
      return { drawnFrames, n, pos, alpha };
    };
    const ref = run(60, 1);
    for (const [hz, ts] of [[60, 0.18], [60, 0.22], [120, 0.3], [240, 1], [360, 1]]) {
      const r = run(hz, ts);
      expect(r.drawnFrames / r.n, `${hz}Hz x${ts}`).toBeGreaterThan(0.8);
      let maxD = 0;
      for (let v = 0; v < r.alpha.length; v++) {
        if (r.alpha[v] <= 0 || ref.alpha[v] <= 0) continue;
        maxD = Math.max(maxD, Math.hypot(r.pos[v * 3] - ref.pos[v * 3], r.pos[v * 3 + 1] - ref.pos[v * 3 + 1], r.pos[v * 3 + 2] - ref.pos[v * 3 + 2]));
      }
      // Samples are ≥ 1/240 s apart, so the (arc-interpolated) ribbon differs by at most a few cm.
      expect(maxD, `${hz}Hz x${ts}`).toBeLessThan(0.03);
    }
  });

  it('돌진(고속 이동) 구간의 리본 분리가 주사율과 무관하다', () => {
    const run = (hz: number) => {
      const tr = new SwordTrail(0xffffff);
      const base = new THREE.Vector3();
      const tip = new THREE.Vector3();
      const n = Math.round(0.15 * hz);
      let bridged = 0;
      for (let i = 0; i <= n; i++) {
        const t = i / hz;
        // 0–0.05 s: 55 m/s dash; then a normal cut in place.
        const x = Math.min(t, 0.05) * 55;
        const a = Math.max(0, t - 0.05) * 14;
        base.set(x, 1.2, 0);
        tip.set(x + Math.sin(a) * 0.7, 1.2, Math.cos(a) * 0.7);
        tr.update(base, tip, true, i === 0 ? 0 : 1 / hz, 1);
        // No drawn cross-section may lie on the dash itself (base strictly between start and end).
        const pos = (tr.mesh.geometry.getAttribute('position') as THREE.BufferAttribute).array as Float32Array;
        const idx = (tr.mesh.geometry.getIndex() as THREE.BufferAttribute).array as Uint16Array;
        for (let k = 0; k < tr.drawnIndices; k++) {
          const v = idx[k];
          if (v % 2 === 0 && pos[v * 3] > 0.1 && pos[v * 3] < 2.65) bridged++;
        }
      }
      return { bridged, drawn: tr.drawnIndices };
    };
    for (const hz of [30, 60, 120]) {
      const r = run(hz);
      expect(r.bridged, `${hz}Hz`).toBe(0);
      expect(r.drawn, `${hz}Hz`).toBeGreaterThan(0);
    }
  });

  it('새 공격(키 변경)이나 순간이동 사이를 리본으로 잇지 않는다', () => {
    const tr = new SwordTrail(0xffffff);
    const base = new THREE.Vector3(0, 1, 0);
    const tip = new THREE.Vector3(0, 1, 1);
    tr.update(base, tip, true, 1 / 60, 1);
    tr.update(base.set(0.05, 1, 0), tip.set(0.3, 1, 1), true, 1 / 60, 1);
    const one = tr.drawnIndices;
    expect(one).toBeGreaterThan(0);
    // Next strike starts far away one frame later.
    tr.update(base.set(3, 1, 0), tip.set(3, 1, 1), true, 1 / 60, 2);
    tr.update(base.set(3.05, 1, 0), tip.set(3.3, 1, 1), true, 1 / 60, 2);
    // No drawn triangle may join the first strike (base x < 1) with the second (base x > 2).
    const pos = (tr.mesh.geometry.getAttribute('position') as THREE.BufferAttribute).array as Float32Array;
    const idx = (tr.mesh.geometry.getIndex() as THREE.BufferAttribute).array as Uint16Array;
    let joined = 0;
    for (let i = 0; i < tr.drawnIndices; i += 3) {
      const xs = [idx[i], idx[i + 1], idx[i + 2]].map((v) => pos[(v - (v % 2)) * 3]);
      if (Math.min(...xs) < 1 && Math.max(...xs) > 2) joined++;
    }
    expect(joined).toBe(0);
    // The second strike does draw its own ribbon.
    expect(tr.drawnIndices).toBeGreaterThan(0);
  });

  it('히트스톱이 시작되는 프레임에도 그때까지 흐른 시뮬레이션 시간이 반영돼 트레일이 접촉 지점을 담는다', () => {
    const { w, e } = duelWorld('dummy', 2.2);
    e.hp = 9999;
    e.maxHp = 9999;
    e.maxPosture = 9999;
    const sim = new Sim(w, 60);
    const trail = new SwordTrail(0xffffff);
    sim.run(2);
    sim.tap('slash');
    let checked = false;
    const base = new THREE.Vector3();
    const tip = new THREE.Vector3();
    for (let i = 0; i < 30 && !checked; i++) {
      const n0 = sim.events.length;
      sim.frame((f, v, _pose, simDt) => {
        if (!f.isPlayer) return;
        const a = f.act;
        const tr = a.kind === 'attack' && a.move ? swingTl(a.move).trail : null;
        const t = a.t + w.alpha;
        v.char.bladeWorld(base, tip);
        trail.update(base, tip, !!tr && t >= tr[0] && t < tr[1], simDt, f.serial);
        if (sim.events.slice(n0).some((x) => x.ev.type === 'hit') && w.hitstop > 0) {
          // The frame that starts the freeze still advanced to the contact tick…
          expect(simDt).toBeGreaterThan(0);
          expect(a.t).toBe(a.move!.startup);
          // …so the ribbon's newest cross-section is the blade at contact.
          const pos = (trail.mesh.geometry.getAttribute('position') as THREE.BufferAttribute).array as Float32Array;
          expect(new THREE.Vector3().fromArray(pos, 3).distanceTo(tip)).toBeLessThan(1e-4);
          checked = true;
        }
      });
    }
    expect(checked).toBe(true);
  });

  it('히트스톱: 화면은 접촉 틱까지 이어서 움직인 뒤 정확히 k틱 멈추고, 멈출 때·풀릴 때 포즈가 튀지 않는다', () => {
    for (const phase of [0.05, 0.3, 0.6, 0.9]) {
      const { w, e } = duelWorld('dummy', 2.0);
      e.hp = 9999;
      e.maxHp = 9999;
      e.maxPosture = 9999;
      const sim = new Sim(w, 600);
      w.update(phase / 60, emptyInput());
      sim.run(20);
      sim.tap('slash');
      let k = 0;
      let heldAt = -1;
      let hold = 0;
      let lastShown = -Infinity;
      let minStep = Infinity;
      let maxHandStep = 0;
      const last = new THREE.Vector3();
      let have = false;
      for (let i = 0; i < 900; i++) {
        let pose: Pose | null = null;
        sim.frame((f, v) => {
          if (f.isPlayer) pose = v.anim.rawPose;
        });
        const shown = w.displayTick;
        minStep = Math.min(minStep, shown - lastShown);
        lastShown = shown;
        if (w.hitstop > 0) k = Math.max(k, w.hitstop);
        if (w.hitstop > 0 && w.alpha >= 1) heldAt = shown;
        if (heldAt >= 0 && Math.abs(shown - heldAt) < 1e-9) hold++;
        const p = pose as Pose | null;
        if (p && w.player.act.kind === 'attack') {
          if (have) maxHandStep = Math.max(maxHandStep, p.handR.distanceTo(last));
          last.copy(p.handR);
          have = true;
        }
        if (heldAt >= 0 && w.hitstop === 0 && w.player.act.kind !== 'attack') break;
      }
      // The displayed moment never goes back…
      expect(minStep, `phase ${phase}`).toBeGreaterThanOrEqual(-1e-9);
      // …the impact frame is held for exactly k ticks (600 Hz frames: ±1 frame)…
      expect(Math.abs(hold / 10 - k), `phase ${phase}`).toBeLessThanOrEqual(0.11);
      // …and at 600 Hz the pose moves continuously through the freeze start and end: even the
      // whip into contact stays far below one tick of motion per 1/600 s frame (no pop).
      expect(maxHandStep, `phase ${phase}`).toBeLessThan(0.1);
    }
  });

  it('히트스톱 중 위치 보간(alpha)이 흔들리지 않는다', () => {
    const { w, e } = duelWorld('dummy', 2.0);
    e.hp = 9999;
    e.maxHp = 9999;
    e.maxPosture = 9999;
    const sim = new Sim(w, 60);
    sim.run(2);
    sim.tap('slash');
    const alphas: number[] = [];
    const xs: number[] = [];
    for (let i = 0; i < 40; i++) {
      // Irregular frame times.
      w.update([1 / 60, 1 / 144, 1 / 30, 1 / 90][i % 4], emptyInput());
      if (w.hitstop > 0) {
        alphas.push(w.alpha);
        xs.push(w.player.prevPos.z + (w.player.pos.z - w.player.prevPos.z) * w.alpha);
      }
    }
    expect(alphas.length).toBeGreaterThan(1);
    expect(Math.max(...alphas) - Math.min(...alphas)).toBe(0);
    expect(Math.max(...xs) - Math.min(...xs)).toBe(0);
  });

  it('한 공격의 포즈 진행은 30/60/120Hz에서 같은 시뮬레이션 시각에 같은 손 위치를 낸다', () => {
    const sample = (hz: number) => {
      const { w, e } = duelWorld('dummy', 6);
      void e;
      const sim = new Sim(w, hz);
      sim.run(Math.round(0.1 * hz));
      sim.tap('slash');
      const out: Record<number, number[]> = {};
      sim.run(Math.round(0.5 * hz), (f, v) => {
        const pose = v.anim.rawPose;
        if (!f.isPlayer || f.act.kind !== 'attack') return;
        const t = f.act.t + w.alpha;
        if (Math.abs(t - Math.round(t)) < 1e-6) out[Math.round(t)] = [pose.handR.x, pose.handR.y, pose.handR.z];
      });
      return out;
    };
    const a = sample(60);
    const b = sample(120);
    const c = sample(30);
    let n = 0;
    for (const k of Object.keys(a)) {
      for (const o of [b, c]) {
        if (!o[+k]) continue;
        const d = Math.hypot(a[+k][0] - o[+k][0], a[+k][1] - o[+k][1], a[+k][2] - o[+k][2]);
        expect(d, `t=${k}`).toBeLessThan(0.03);
        n++;
      }
    }
    expect(n).toBeGreaterThan(5);
  });
});

describe('피니쉬 카메라', () => {
  it('진행 중인 두 인물을 따라가고, 끝나면 위치·화각이 튀지 않고 조작 카메라로 돌아간다', () => {
    const cam = new CameraRig(16 / 9);
    const player = new THREE.Vector3(0, 0, 0);
    const victim = new THREE.Vector3(0, 0, 3);
    const opts = { aiming: false, lockTarget: null, crowd: 0, moveDir: null, slowmo: false };
    for (let i = 0; i < 30; i++) cam.update(1 / 60, player, opts);
    cam.cinematic(player, victim, 'finisher', 10);
    let maxMove = 0;
    let maxFov = 0;
    const last = new THREE.Vector3();
    let lastFov = 0;
    const mid0 = new THREE.Vector3();
    let lookErrAtDash = Infinity;
    for (let i = 0; i < 240; i++) {
      // The performer dashes in during the shot.
      if (i < 60) player.z = Math.min(1.6, player.z + 0.05);
      cam.track(player, victim, victim.clone().setY(1.2), i > 40 && i < 90 ? 1 : 0);
      if (i === 150) cam.releaseCinematic();
      cam.update(1 / 60, player, opts);
      const p = cam.camera.position;
      // (The cut *into* the shot is deliberately quick; the tracking and the return must be smooth.)
      if (i > 30) {
        maxMove = Math.max(maxMove, p.distanceTo(last));
        maxFov = Math.max(maxFov, Math.abs(cam.camera.fov - lastFov));
      }
      if (i === 20) mid0.copy(p);
      if (i === 70) {
        // Angle between the view direction and the direction to the pair's midpoint.
        const dir = new THREE.Vector3();
        cam.camera.getWorldDirection(dir);
        const mid = player.clone().add(victim).multiplyScalar(0.5).setY(1.1);
        lookErrAtDash = dir.angleTo(mid.sub(p).normalize());
      }
      last.copy(p);
      lastFov = cam.camera.fov;
    }
    expect(cam.inCinematic).toBe(false);
    // While the performer dashed in, the shot kept the pair centred (it follows live subjects).
    expect(lookErrAtDash).toBeLessThan(0.3);
    // Smooth: no cut on release (< 12 cm and < 1.5° per 60 Hz frame).
    expect(maxMove).toBeLessThan(0.12);
    expect(maxFov).toBeLessThan(1.5);
    // Back on the follow lens.
    expect(cam.camera.fov).toBeGreaterThan(48);
  });
});

// ── 8. Review findings ──────────────────────────────────────────────────────
describe('리뷰 회귀', () => {
  function frozenHands(hz: number, phase: number, id: string) {
    const { w, e } = duelWorld('dummy', 2.2);
    e.hp = 9999;
    e.maxHp = 9999;
    e.maxPosture = 9999;
    const sim = new Sim(w, hz);
    // Shift the frame phase against the 60 Hz tick.
    w.update(phase / 60, emptyInput());
    sim.run(2);
    sim.tap(getMove(id).type === 'thrust' ? 'thrust' : 'slash');
    const out: THREE.Vector3[] = [];
    sim.run(Math.round(hz * 0.6), (f, v) => {
      // The timeline pose (before the feet lower the body to fit the stance).
      // Hit-stop holds the impact frame (the display has reached the contact tick: alpha = 1).
      if (f.isPlayer && w.hitstop > 0 && w.alpha >= 1 && f.act.kind === 'attack') out.push(v.anim.rawPose.handR.clone());
    });
    return out;
  }

  it('히트스톱 동안의 포즈는 프레임 위상·주사율과 무관하게 정확히 타격 키다', () => {
    for (const id of ['r_s1', 'r_t1']) {
      // The strike key, reaching a little further or shorter to meet the target that is there.
      const strike = stanceKeyPose('player', __animTest.RANGER[id].strike);
      const ref = frozenHands(60, 0, id)[0];
      expect(Math.abs(ref.x - strike.handR.x) + Math.abs(ref.y - strike.handR.y), id).toBeLessThan(0.02);
      expect(Math.abs(ref.z - strike.handR.z), id).toBeLessThan(0.25);
      for (const hz of [30, 60, 75, 144]) {
        for (const phase of [0, 0.3, 0.7]) {
          const hands = frozenHands(hz, phase, id);
          expect(hands.length, `${id} ${hz}Hz φ${phase}`).toBeGreaterThan(0);
          for (const h of hands) expect(h.distanceTo(ref), `${id} ${hz}Hz φ${phase}`).toBeLessThan(0.01);
        }
      }
    }
  });

  it('일섬: 처치·히트스톱 프레임의 자세가 일섬 타격 키다', () => {
    const { w, e } = duelWorld('ronin', 2.0);
    const sim = new Sim(w, 60);
    sim.run(2);
    doIssen(w, w.player, e, false);
    const strike = stanceKeyPose('player', { hand: [-0.1, 1.1, 0.5], blade: [0.2, -0.1, 1], edge: [0, 1, 0], torso: 0.1, lean: 0.35, pelvisY: 0.8, step: 0.45 });
    let n = 0;
    sim.run(20, (f, v) => {
      if (f.isPlayer && w.hitstop > 0 && w.alpha >= 1) {
        expect(v.anim.rawPose.handR.distanceTo(strike.handR)).toBeLessThan(0.02);
        n++;
      }
    });
    expect(n).toBeGreaterThan(3);
  });

  it('쓰러진 시체는 플레이어가 주위를 돌아도, 시간이 지나도 자세가 바뀌지 않는다', () => {
    for (const mode of ['finisher', 'kill'] as const) {
      const { w, e } = duelWorld('ronin', 2.0);
      const sim = new Sim(w, 60);
      sim.run(2);
      if (mode === 'finisher') {
        e.set('broken', 400);
        startFinisher(w, w.player, e, 'thrust');
      } else {
        e.hp = 1;
        sim.tap('slash');
      }
      sim.run(200);
      expect(e.act.kind).toBe('dead');
      const ref = JSON.parse(JSON.stringify(sim.view(e).anim.pose)) as Pose;
      let maxD = 0;
      for (const [x, z] of [[2, 0], [0, 4], [-2, 2], [1, -1]]) {
        w.player.pos = { x, z };
        w.player.prevPos = { x, z };
        sim.run(40, (f, _v, pose) => {
          if (f.id === e.id) maxD = Math.max(maxD, Math.abs(pose.bodyPitch - ref.bodyPitch) + Math.abs(pose.bodyRoll - ref.bodyRoll));
        });
      }
      expect(maxD, mode).toBeLessThan(1e-6);
    }
  });

  it('반격으로 밀려난 적에게 피니쉬: 피해자는 제자리에 붙잡혀 contact 거리가 유지된다', () => {
    for (const kind of ['slash', 'thrust'] as const) {
      const { w, d, p, e } = duel('ronin', 2.0);
      e.set('broken', 400);
      e.kb = { x: 0, z: 4.5 };
      startFinisher(w, p, e, kind);
      let dist = -1;
      for (let i = 0; i < 60 && dist < 0; i++) {
        d.step();
        if (d.events.some((ev) => ev.type === 'finisherImpact')) dist = Math.hypot(e.pos.x - p.pos.x, e.pos.z - p.pos.z);
      }
      expect(dist, kind).toBeCloseTo(FINISHER_TL[kind].stand + e.radius * 0.6, 1);
    }
  });

  it('구르기가 끝나면(360° 회전 후 직립) 발이 다시 땅을 딛고 착지 이벤트가 난다', () => {
    const w = soloWorld();
    const sim = new Sim(w, 60);
    sim.move = { x: 0, z: 1 };
    sim.run(5);
    sim.tap('dodge');
    sim.run(3);
    sim.tap('dodge');
    let rolled = false;
    let landedAfterRoll = false;
    sim.run(50, (f, v, pose) => {
      if (!f.isPlayer) return;
      if (f.act.kind === 'dodge' && Math.abs(pose.bodyPitch) > 3) rolled = true;
      if (rolled && v.anim.landings.length) landedAfterRoll = true;
    });
    expect(rolled).toBe(true);
    expect(landedAfterRoll).toBe(true);
  });

  it('질풍참·허초: coil 구간이 없어도 손이 한 번에 튀지 않는다', () => {
    for (const [kind, id] of [['player', 'r_gale'], ['ronin', 'ro_feint']] as const) {
      const w = soloWorld();
      const e = w.spawn('ronin', { x: 0, z: 3 }, Math.PI);
      e.brain!.aware = false;
      const f = kind === 'player' ? w.player : e;
      const anim = new Animator(kind);
      if (id === 'r_gale') f.set('gale', 45, {});
      else f.set('attack', 40, { move: getMove(id) });
      const root = new THREE.Vector3();
      let last: THREE.Vector3 | null = null;
      let maxStep = 0;
      // Fine sampling: fast but continuous motion moves < 1 cm per 0.01 tick; a pop does not.
      for (let i = 0; i <= 3000; i++) {
        const t = i / 100;
        f.act.t = Math.floor(t);
        w.alpha = t - Math.floor(t);
        anim.update(f, w, w.alpha, 0.01 / 60, root, 0);
        const pose = anim.rawPose;
        if (last) maxStep = Math.max(maxStep, pose.handR.distanceTo(last));
        last = pose.handR.clone();
      }
      expect(maxStep, id).toBeLessThan(0.015);
    }
  });
});

describe('시네마틱 · 재타격', () => {
  it('연쇄 대치에서 다음 적으로 넘어가면 측면 구도로 다시 잡는다 (한 명이 다른 명을 가리지 않음)', () => {
    const cam = new CameraRig(16 / 9);
    const player = new THREE.Vector3(0, 0, 0);
    const opts = { aiming: false, lockTarget: null, crowd: 0, moveDir: null, slowmo: false };
    const view = (leader: THREE.Vector3) => {
      for (let i = 0; i < 90; i++) {
        cam.cinematic(player, leader, 'standoff', 0.2);
        cam.update(1 / 60, player, opts);
      }
      const dir = new THREE.Vector3();
      cam.camera.getWorldDirection(dir);
      const line = leader.clone().sub(player).normalize();
      return Math.abs(dir.setY(0).normalize().dot(line));
    };
    expect(view(new THREE.Vector3(0, 0, 6))).toBeLessThan(0.35);
    // The next enemy stands at 90° to the first: the shot must turn to profile it too.
    expect(view(new THREE.Vector3(6, 0, 0))).toBeLessThan(0.35);
  });

  it('일섬으로 쓰러지는 중인 적에게 바로 앞에서 공격해도 맞지 않고 처치도 늘지 않는다', () => {
    const { w, d, p, e } = duel('ronin', 2.0);
    doIssen(w, p, e, false);
    // Wait for the performer's pass-through to end while the victim is still 'finished'.
    while (p.act.kind === 'issen') d.tick();
    expect(e.act.kind).toBe('finished');
    // Stand right in front of the dying victim, facing it, and attack with everything.
    p.pos = { x: e.pos.x, z: e.pos.z - 1.3 };
    p.prevPos = { ...p.pos };
    p.yaw = 0;
    const hitsBefore = d.events.filter((ev) => ev.type === 'hit' && ev.target === e.id).length;
    let active = 0;
    for (let i = 0; i < 24 && e.act.kind === 'finished'; i++) {
      if (i % 8 === 0) d.tap(i % 16 === 0 ? 'slash' : 'thrust');
      else d.tick();
      if (p.act.kind === 'attack' && p.act.move && p.act.t >= p.act.move.startup && p.act.t < p.act.move.startup + p.act.move.active) active++;
    }
    expect(active).toBeGreaterThan(0); // the attacks really reached their active frames
    expect(d.events.filter((ev) => ev.type === 'hit' && ev.target === e.id).length).toBe(hitsBefore);
    expect(w.stats.kills).toBe(1);
    expect(d.count('kill')).toBe(1);
  });
});

// ── 9. Review round 2 ───────────────────────────────────────────────────────
describe('리뷰 회귀 2', () => {
  function holdFrames(setup: (w: World, sim: Sim, e: Fighter) => void, who: (w: World, e: Fighter) => Fighter, arch: 'ronin' | 'shield', hz = 60) {
    const { w, e } = duelWorld(arch, 2.2);
    const sim = new Sim(w, hz);
    sim.run(3);
    setup(w, sim, e);
    const hands: THREE.Vector3[] = [];
    sim.run(Math.round(hz * 1.2), (f, v) => {
      if (f === who(w, e) && w.hitstop > 0 && w.alpha >= 1) hands.push(v.anim.rawPose.handR.clone());
    });
    return hands;
  }

  it('튕기기·흘리기·방패에 튕김: 공격이 막혀 동작이 바뀌어도 히트스톱 동안 공격자는 타격 키다', () => {
    const ro = getMove('ro_cut2');
    const roStrike = stanceKeyPose('ronin', __animTest.swingFor('katana', ro)!.strike);
    // Deflect (buckler right before the blow) and flow (buckler + dodge).
    for (const kind of ['deflect', 'flow'] as const) {
      const hands = holdFrames(
        (w, sim, e) => {
          startEnemyAttack(w, e, ro);
          e.brain!.aware = false;
          sim.run(ro.startup - 5);
          sim.press('guard');
          if (kind === 'flow') {
            sim.frame();
            sim.tap('dodge');
          }
        },
        (_w, e) => e,
        'ronin',
      );
      expect(hands.length, kind).toBeGreaterThan(0);
      // The attacker was replaced on its contact tick (recoil / overextended) — its first held
      // frame is still the blow at contact.
      // (the strike key, plus the reach correction toward the body that is there: forward only)
      expect(Math.hypot(hands[0].x - roStrike.handR.x, hands[0].y - roStrike.handR.y), kind).toBeLessThan(0.02);
      expect(Math.abs(hands[0].z - roStrike.handR.z), kind).toBeLessThan(0.25);
    }
    // The player's slash bounced off a shield.
    const s1 = getMove('r_s1');
    const strike = stanceKeyPose('player', __animTest.RANGER.r_s1.strike);
    const hands = holdFrames((_w, sim) => sim.tap('slash'), (w) => w.player, 'shield');
    expect(hands.length).toBeGreaterThan(0);
    expect(Math.hypot(hands[0].x - strike.handR.x, hands[0].y - strike.handR.y)).toBeLessThan(0.02);
    expect(Math.abs(hands[0].z - strike.handR.z)).toBeLessThan(0.25);
    void s1;
  });

  it('피격·사운드 이벤트의 틱 = 화면이 접촉 틱을 보여주는 순간', () => {
    const { w, e } = duelWorld('dummy', 2.2);
    e.hp = 9999;
    e.maxHp = 9999;
    e.maxPosture = 9999;
    const sim = new Sim(w, 60);
    sim.run(2);
    const strike = stanceKeyPose('player', __animTest.RANGER.r_s1.strike);
    sim.tap('slash');
    let hitTick = -1;
    let checked = false;
    for (let i = 0; i < 40 && !checked; i++) {
      const n0 = sim.events.length;
      sim.frame((f, v) => {
        if (!f.isPlayer) return;
        // The frame the game would dispatch the hit (display reached the event's tick) shows the strike key.
        if (hitTick >= 0 && w.displayTick >= hitTick - 1e-6) {
          expect(v.anim.rawPose.handR.distanceTo(strike.handR)).toBeLessThan(0.02);
          checked = true;
        }
      });
      if (hitTick < 0 && sim.events.slice(n0).some((x) => x.ev.type === 'hit')) hitTick = w.tick;
    }
    expect(checked).toBe(true);
  });

  it('활: 화살이 날아가는 프레임에 시위에 걸린 화살이 동시에 보이지 않는다', () => {
    const w = soloWorld();
    const e = w.spawn('archer', { x: 0, z: 12 }, Math.PI);
    e.brain!.aware = false;
    e.brain!.cooldown = 1e9;
    const sim = new Sim(w, 144);
    sim.run(3);
    const shot = getMove('ac_shot');
    startEnemyAttack(w, e, shot);
    e.brain!.aware = false;
    let both = 0;
    sim.run(Math.round(((shot.startup + 10) / 60) * 144), (f, v) => {
      if (f.id !== e.id) return;
      if (w.projectiles.some((pr) => pr.ownerId === e.id && pr.alive && !pr.stuck) && v.anim.rawPose.bowDraw > 0.3) both++;
    });
    expect(both).toBe(0);
  });

  it('일반 사망 쓰러짐은 슬로모·고주사율에서도 매 프레임 부드럽게 진행된다', () => {
    const { w, e } = duelWorld('ronin', 2.0);
    e.hp = 1;
    const sim = new Sim(w, 144);
    sim.run(3);
    sim.tap('slash');
    w.slowmo(0.22, 5);
    let frames = 0;
    let still = 0;
    let last = -1;
    let lastSig = 0;
    sim.run(400, (f, v) => {
      if (f.id !== e.id || f.act.kind !== 'dead') return;
      const q = v.anim.rawPose;
      const p = q.pelvis.y;
      // Whole-body signature (the pelvis alone may rest a beat at the kneel while the torso tips).
      const sig = p + q.lean + q.roll + q.handR.x + q.handR.y + q.handR.z + q.headPitch;
      // The kill's hit-stop holds the whole frame on purpose; the fall must move on every other frame.
      if (last >= 0 && p > 0.25 && w.hitstop === 0) {
        frames++;
        if (Math.abs(sig - lastSig) < 1e-7) still++;
      }
      last = p;
      lastSig = sig;
    });
    expect(frames).toBeGreaterThan(20);
    expect(still).toBe(0);
  });

  it('튕기기 일섬: 멈춘 순간 일섬 주인공은 아직 제자리(돌진은 멈춤이 풀린 뒤)', () => {
    const { w, e } = duelWorld('ronin', 2.2);
    const sim = new Sim(w, 60);
    sim.run(3);
    const z0 = w.player.pos.z;
    doIssen(w, w.player, e, true);
    // Emulate the input path: the next tick's action pass runs with the issen already set.
    sim.frame();
    let moved = 0;
    sim.run(20, (f) => {
      if (f.isPlayer && w.hitstop > 0) moved = Math.max(moved, Math.abs(f.pos.z - z0));
    });
    expect(moved).toBeLessThan(1e-6);
  });

  it('카메라: 일시정지 중에는 시네마틱 안전 타이머가 흐르지 않는다', () => {
    const cam = new CameraRig(16 / 9);
    const a = new THREE.Vector3(0, 0, 0);
    const b = new THREE.Vector3(0, 0, 2);
    const opts = { aiming: false, lockTarget: null, crowd: 0, moveDir: null, slowmo: false };
    cam.cinematic(a, b, 'finisher', 1, 2);
    cam.track(a, b, null, 0, 0.2);
    for (let i = 0; i < 600; i++) cam.update(0, a, opts); // 10 s paused
    expect(cam.inCinematic).toBe(true);
    for (let i = 0; i < 200; i++) {
      cam.track(a, b, null, 0, 0.2);
      cam.update(1 / 60, a, opts);
    }
    expect(cam.inCinematic).toBe(false); // the safety net still works once time runs
  });

  it('카메라: 초점이 없을 때도 샷은 움직이는 두 인물의 중점을 따라간다', () => {
    const cam = new CameraRig(16 / 9);
    const perf = new THREE.Vector3(0, 0, 0);
    const vic = new THREE.Vector3(0, 0, 4);
    const opts = { aiming: false, lockTarget: null, crowd: 0, moveDir: null, slowmo: false };
    cam.cinematic(perf, vic, 'finisher', 5, 5);
    for (let i = 0; i < 90; i++) {
      perf.z = Math.min(3, perf.z + 0.05); // performer dashes in; no focus weight
      cam.track(perf, vic, null, 0, i / 180);
      cam.update(1 / 60, perf, opts);
    }
    const dir = new THREE.Vector3();
    cam.camera.getWorldDirection(dir);
    const p = cam.camera.position;
    const live = perf.clone().add(vic).multiplyScalar(0.5).setY(1.1).sub(p).normalize();
    const stale = new THREE.Vector3(0, 1.1, 2).sub(p).normalize();
    expect(dir.angleTo(live)).toBeLessThan(0.05);
    expect(dir.angleTo(stale)).toBeGreaterThan(0.1);
  });

  it('발: 달리다 공격하면 디딤발이 스케이트 없이 contact 무렵 디딘다', () => {
    for (const hz of [60, 144]) {
      const { w, e } = duelWorld('dummy', 8);
      e.hp = 9999;
      e.maxHp = 9999;
      e.maxPosture = 9999;
      const sim = new Sim(w, hz);
      sim.move = { x: 0, z: 1 };
      sim.run(Math.round(0.35 * hz));
      sim.move = { x: 0, z: 0 };
      sim.tap('slash');
      let skid = 0;
      const prev = new THREE.Vector3();
      let have = false;
      sim.run(Math.round(0.4 * hz), (f, v) => {
        if (!f.isPlayer) return;
        const L = footWorld(v.char, 'L');
        if (have && L.y < 0.005 && prev.y < 0.005) skid = Math.max(skid, Math.hypot(L.x - prev.x, L.z - prev.z));
        prev.copy(L);
        have = true;
      });
      expect(skid, `${hz}Hz`).toBeLessThan(0.02);
    }
  });

  it('발: 달리다 급반전해도 디딘 발이 몸과 반대로 꺾인 채 남지 않는다', () => {
    const w = soloWorld();
    const sim = new Sim(w, 60);
    sim.move = { x: 0, z: 1 };
    sim.run(40);
    sim.move = { x: 0, z: -1 };
    let worst = 0;
    sim.run(40, (f, v) => {
      if (!f.isPlayer) return;
      const p = v.anim.pose;
      for (const i of [0, 1] as const) if (v.anim.planter.isPlanted(i)) worst = Math.max(worst, Math.abs(i === 0 ? p.footYawL : p.footYawR));
    });
    expect(worst).toBeLessThan(1.75);
  });

  it('발: 첫 발은 주사율과 무관하게 같은 발이다', () => {
    const first = [30, 60, 120, 144, 240].map((hz) => {
      const w = soloWorld();
      const sim = new Sim(w, hz);
      sim.run(3);
      sim.move = { x: 0, z: 1 };
      let foot = -1;
      sim.run(hz, (f, v) => {
        if (f.isPlayer && foot < 0 && v.anim.landings.length) foot = v.anim.landings[0].foot;
      });
      return foot;
    });
    expect(new Set(first).size).toBe(1);
  });

  it('활 조준 중 옆걸음: 활 든 손 높이가 흔들리지 않는다', () => {
    const w = soloWorld();
    const sim = new Sim(w, 144);
    sim.run(3);
    sim.press('aim');
    sim.run(40);
    sim.move = { x: 1, z: 0 };
    let lo = Infinity;
    let hi = -Infinity;
    sim.run(200, (f, v) => {
      if (!f.isPlayer) return;
      const y = v.char.jHandL.y;
      lo = Math.min(lo, y);
      hi = Math.max(hi, y);
    });
    expect(hi - lo).toBeLessThan(0.02);
  });
});

// ── 7. Combo continuity ─────────────────────────────────────────────────────
describe('연격 연결', () => {
  it('베기→찌르기→베기 연격 중 손·칼끝이 순간이동하지 않고 기본 자세로 돌아가지 않는다', () => {
    const { w, e } = duelWorld('dummy', 2.4);
    e.hp = 9999;
    e.maxHp = 9999;
    e.maxPosture = 9999;
    const sim = new Sim(w, 60);
    sim.run(3);
    const stance = stanceKeyPose('player', {});
    let maxJump = 0;
    let maxTransitionJump = 0;
    const last = new THREE.Vector3();
    const hand = new THREE.Vector3();
    let lastSerial = -1;
    let have = false;
    let backToStance = 0;
    let moves: string[] = [];
    const seq: Button[] = ['slash', 'thrust', 'slash', 'thrust'];
    for (const b of seq) {
      sim.tap(b);
      sim.run(14, (f, v, pose) => {
        if (!f.isPlayer) return;
        // Sword hand in world space (the root turns / lunges too).
        hand.copy(v.char.jHandR).applyMatrix4(v.char.root.matrixWorld);
        if (have && sim.w.hitstop === 0) {
          const j = hand.distanceTo(last);
          maxJump = Math.max(maxJump, j);
          if (f.serial !== lastSerial) maxTransitionJump = Math.max(maxTransitionJump, j);
        }
        last.copy(hand);
        lastSerial = f.serial;
        have = true;
        if (f.act.kind === 'attack') {
          if (!moves.includes(f.act.move!.id)) moves = [...moves, f.act.move!.id];
          // Between chained moves the hand never parks at the neutral stance.
          if (f.act.t <= 2 && moves.length > 1 && pose.handR.distanceTo(stance.handR) < 0.03) backToStance++;
        }
      });
    }
    expect(moves.length).toBeGreaterThanOrEqual(3);
    // The next move starts exactly where the previous one was (no pop on the transition frame)…
    expect(maxTransitionJump).toBeLessThan(0.3);
    // …and the hand never teleports (a fast cut + lunge moves it well under 0.45 m per 60 Hz frame).
    expect(maxJump).toBeLessThan(0.45);
    expect(backToStance).toBe(0);
  });
});

void startEnemyAttack;
void Driver;
void ISSEN_TL;
void (null as unknown as MoveDef);

// ── 10. Review round 3 ──────────────────────────────────────────────────────
describe('리뷰 회귀 3', () => {
  it('쓰러지는 피해자(일섬·일반 사망)의 발이 땅 아래로 파고들지 않는다', () => {
    for (const how of ['issen', 'kill'] as const) {
      const { w, e } = duelWorld('ronin', how === 'issen' ? 2.2 : 2.0);
      const sim = new Sim(w, 60);
      sim.run(3);
      if (how === 'issen') {
        e.hp = 1;
        doIssen(w, w.player, e, false);
      } else {
        e.hp = 1;
        sim.tap('slash');
      }
      let lowest = Infinity;
      let falling = 0;
      sim.run(240, (f, v) => {
        if (f.id !== e.id || (f.act.kind !== 'finished' && f.act.kind !== 'dead')) return;
        falling++;
        for (const s of ['L', 'R'] as const) lowest = Math.min(lowest, (v.char as unknown as Record<string, THREE.Mesh>)[`foot${s}Mesh`].getWorldPosition(new THREE.Vector3()).y);
      });
      expect(falling, how).toBeGreaterThan(30);
      expect(lowest, how).toBeGreaterThan(-0.005);
    }
  });

  it('일섬 돌진: 발이 몸과 함께 떠서 지나간다 (땅에 끌리지 않음, 30/60/144Hz)', () => {
    for (const hz of [30, 60, 144]) {
      const { w, e } = duelWorld('ronin', 2.2);
      const sim = new Sim(w, hz);
      sim.run(3);
      doIssen(w, w.player, e, false);
      let grounded = 0;
      let dashing = 0;
      sim.run(Math.round(hz * 1.2), (f, v) => {
        if (!f.isPlayer || f.act.kind !== 'issen') return;
        const t = f.act.t - 1 + w.alpha;
        if (t < 2 || t > ISSEN_TL.travel) return;
        dashing++;
        for (const s of ['L', 'R'] as const) if (footWorld(v.char, s).y < 0.02) grounded++;
      });
      expect(dashing, `${hz}Hz`).toBeGreaterThan(0);
      expect(grounded, `${hz}Hz`).toBe(0);
    }
  });

  it('튕기기 일섬: 히트스톱 동안 디딘 발이 움직이지 않는다', () => {
    const { w, e } = duelWorld('ronin', 2.2);
    const sim = new Sim(w, 144);
    sim.run(3);
    doIssen(w, w.player, e, true);
    // Feet planted on the first hit-stop frame stay put until the dash starts.
    const start = { L: new THREE.Vector3(), R: new THREE.Vector3() };
    const held = { L: false, R: false };
    let first = true;
    let moved = 0;
    sim.run(144, (f, v) => {
      if (!f.isPlayer || w.hitstop === 0) return;
      for (const s of ['L', 'R'] as const) {
        const p = footWorld(v.char, s);
        if (first) {
          held[s] = v.anim.planter.isPlanted(s === 'L' ? 0 : 1);
          start[s].copy(p);
        } else if (held[s]) moved = Math.max(moved, Math.hypot(p.x - start[s].x, p.z - start[s].z));
      }
      first = false;
    });
    expect(held.L || held.R).toBe(true);
    expect(moved).toBeLessThan(0.002);
  });
});

// ── 11. Review round 4 ──────────────────────────────────────────────────────
describe('리뷰 회귀 4', () => {
  it('달리다 공격: 공중에 있던 발이 한 프레임에 땅으로 떨어졌다 다시 뜨지 않는다 (144Hz)', () => {
    let worst = 0;
    for (let n = 60; n <= 120; n += 4) {
      const w = soloWorld();
      const sim = new Sim(w, 144);
      sim.run(3);
      sim.move = { x: 0, z: 1 };
      sim.run(n);
      sim.move = { x: 0, z: 0 };
      sim.tap('slash');
      const lastY = { L: -1, R: -1 };
      sim.run(40, (f, v) => {
        if (!f.isPlayer) return;
        for (const s of ['L', 'R'] as const) {
          const y = footWorld(v.char, s).y;
          if (lastY[s] >= 0) worst = Math.max(worst, lastY[s] - y);
          lastY[s] = y;
        }
      });
    }
    // A swing comes down at most ~3 cm per 144 Hz frame; dropping a raised foot is ~13 cm.
    expect(worst).toBeLessThan(0.05);
  });

  it('달리다 조준·속사: 손 높이가 한 프레임에 튀지 않는다 (bowInHand 경계)', () => {
    for (const hz of [60, 144]) {
      for (const how of ['aim', 'quickshot'] as const) {
        const w = soloWorld();
        const sim = new Sim(w, hz);
        sim.run(3);
        sim.move = { x: 0, z: 1 };
        sim.run(Math.round(hz * 0.6));
        sim.move = { x: 0, z: 0 };
        if (how === 'aim') sim.press('aim');
        else sim.tap('quickshot');
        let last = Number.NaN;
        let worst = 0;
        let lastP = Number.NaN;
        let pelvisJump = 0;
        sim.run(Math.round(hz * 0.8), (f, v) => {
          if (!f.isPlayer) return;
          // The hands' lowering relative to the pelvis' (on top of the animation's own motion):
          // the body going down moves both; switching the hands in or out must not jump.
          const q = v.anim.pose;
          const r = v.anim.rawPose;
          const y = q.handL.y - r.handL.y - (q.pelvis.y - r.pelvis.y);
          if (!Number.isNaN(last)) worst = Math.max(worst, Math.abs(y - last) * (hz / 60));
          last = y;
          // The pelvis settles as the spread feet step in, without a drop on a foot's touchdown.
          if (!Number.isNaN(lastP)) pelvisJump = Math.max(pelvisJump, lastP - (q.pelvis.y - r.pelvis.y) - 0.03 * (60 / hz));
          lastP = q.pelvis.y - r.pelvis.y;
        });
        expect(pelvisJump, `${how} ${hz}Hz pelvis`).toBeLessThan(0.02);
        // Per 60 Hz frame: eased in and out, never the whole pelvis drop (10-20 cm) at once.
        expect(worst, `${how} ${hz}Hz`).toBeLessThan(0.08);
      }
    }
  });

  it('조준한 채 움직이기 시작·멈춤: 골반이 한 프레임에 튀지 않는다', () => {
    for (const hz of [30, 60]) {
      const w = soloWorld();
      const sim = new Sim(w, hz);
      sim.run(3);
      sim.press('aim');
      sim.run(Math.round(hz * 0.6));
      let last = Number.NaN;
      let worst = 0;
      const track = (f: Fighter, v: View) => {
        if (!f.isPlayer) return;
        const y = v.anim.rawPose.pelvis.y;
        if (!Number.isNaN(last)) worst = Math.max(worst, Math.abs(y - last));
        last = y;
      };
      sim.move = { x: 1, z: 0 };
      sim.run(Math.round(hz * 0.5), track);
      sim.move = { x: 0, z: 0 };
      sim.run(Math.round(hz * 0.5), track);
      expect(worst, `${hz}Hz`).toBeLessThan(0.025);
    }
  });

  it('도약 베기가 공중에서 끊겨도 몸이 한 프레임에 떨어지지 않는다', () => {
    const w = soloWorld();
    const e = w.spawn('duelist', { x: 0, z: 4 }, Math.PI);
    e.brain!.aware = false;
    e.brain!.cooldown = 1e9;
    const sim = new Sim(w, 60);
    sim.run(3);
    startEnemyAttack(w, e, getMove('du_leap'));
    e.brain!.aware = false;
    let last = Number.NaN;
    let jump = 0;
    let cut = false;
    sim.run(40, (f, v) => {
      if (f.id !== e.id) return;
      const y = v.anim.rawPose.pelvis.y;
      if (!Number.isNaN(last) && f.act.kind !== 'attack') jump = Math.max(jump, Math.abs(y - last));
      last = y;
      if (!cut && f.act.kind === 'attack' && f.act.t >= 18) {
        f.set('hitstun', 20);
        cut = true;
      }
    });
    expect(cut).toBe(true);
    // The hit reaction brings the body down over ~10 frames (≈0.11 m/frame); the bug dropped 0.55 m at once.
    expect(jump).toBeLessThan(0.2);
  });

  it('연격 교체: 이전 공격이 실제로 멈춘 틱에서 다음 공격이 시작한다 (30Hz = 60Hz)', () => {
    const run = (hz: number, atLeast: number) => {
      const w = soloWorld();
      const sim = new Sim(w, hz);
      sim.run(3);
      sim.tap('slash');
      for (let i = 0; i < 200 && !(w.player.act.kind === 'attack' && w.player.act.t >= atLeast); i++) sim.frame();
      const oldT = w.player.act.t;
      const serial = w.player.serial;
      sim.tap('slash');
      const v = sim.view(w.player);
      expect(w.player.serial).toBeGreaterThan(serial);
      expect(w.player.replaced?.t).toBe(oldT);
      return { t: oldT, hand: (v.anim as unknown as { entry: Pose }).entry.handR.clone() };
    };
    const a30 = run(30, 20);
    const a60 = run(60, a30.t);
    expect(a60.t).toBe(a30.t);
    expect(a60.hand.distanceTo(a30.hand)).toBeLessThan(1e-3);
  });

  it('튕겨진 공격자: 히트스톱에 도달할 때까지 공격을 이어 그리고, 트레일은 멈춘 칼끝에서 끝난다', () => {
    const ro = getMove('ro_cut2');
    for (const hz of [60, 144]) {
      const { w, e } = duelWorld('ronin', 2.2);
      const sim = new Sim(w, hz);
      sim.run(3);
      startEnemyAttack(w, e, ro);
      e.brain!.aware = false;
      sim.run(Math.round(((ro.startup - 5) / 60) * hz));
      sim.press('guard');
      const trail = new SwordTrail(0xffffff);
      const spec: TrailSpec = { active: false, key: 0, color: 0, intensity: 1, maxSpeed: 45 };
      const base = new THREE.Vector3();
      const tip = new THREE.Vector3();
      let held = 0;
      let gap = 0;
      let approached = 0;
      sim.run(Math.round(hz * 0.6), (f, v, _p, simDt) => {
        if (f.id !== e.id) return;
        // The game's own ribbon rule (Game.updateTrail).
        if (v.anim.approach) approached++;
        const sp = trailSpec(f, w, v.anim, spec);
        v.char.bladeWorld(base, tip);
        trail.update(base, tip, sp.active, simDt, sp.key, sp.maxSpeed);
        if (w.hitstop > 0 && w.alpha >= 1 && f.act.kind !== 'attack') {
          held++;
          const st = (trail as unknown as { st: Float32Array; head: number });
          const i = st.head * 3;
          gap = Math.max(gap, Math.hypot(st.st[i] - tip.x, st.st[i + 1] - tip.y, st.st[i + 2] - tip.z));
        }
      });
      expect(held, `${hz}Hz`).toBeGreaterThan(0);
      if (hz === 144) expect(approached, `${hz}Hz`).toBeGreaterThan(0);
      expect(gap, `${hz}Hz`).toBeLessThan(0.05);
    }
  });

  it('준비 동작 중에 맞아 끊긴 공격: 멈춘 틱까지 이어 그리는 동안 손이 튀지 않는다 (30/60/144Hz)', () => {
    const m = getMove('ro_lunge');
    for (const hz of [30, 60, 144]) {
      const { w, e } = duelWorld('ronin', 2.2);
      const sim = new Sim(w, hz);
      sim.run(3);
      startEnemyAttack(w, e, m);
      e.brain!.aware = false;
      const tl = swingTl(m);
      let last: THREE.Vector3 | null = null;
      let worst = 0;
      let approached = 0;
      const cb = (f: Fighter, v: View, _p: Pose, simDt: number) => {
        if (f.id !== e.id) return;
        const h = v.anim.rawPose.handR.clone();
        if (v.anim.approach) {
          approached++;
          // Per tick of display time: no faster than the windup itself moves (~3 cm / tick).
          if (last && simDt > 0) worst = Math.max(worst, h.distanceTo(last) / (simDt * 60));
        }
        last = h;
      };
      sim.run(Math.round((6 / 60) * hz), cb);
      expect(e.act.kind === 'attack' && e.act.t < tl.windupEnd, `${hz}Hz still in windup`).toBe(true);
      sim.press('thrust');
      sim.frame(cb);
      sim.release('thrust');
      sim.run(Math.round(hz * 0.5), cb);
      expect(approached, `${hz}Hz`).toBeGreaterThan(0);
      expect(worst, `${hz}Hz`).toBeLessThan(0.06);
    }
  });

  it('공격 중에 죽은 적: 쓰러짐은 죽은 틱에 화면이 닿자마자 시작된다 (공격을 계속 그리지 않음)', () => {
    const ro = getMove('ro_cut2');
    const { w, e } = duelWorld('ronin', 2.0);
    const sim = new Sim(w, 60);
    sim.run(3);
    startEnemyAttack(w, e, ro);
    e.brain!.aware = false;
    e.hp = 1;
    sim.run(4);
    sim.tap('thrust');
    let deadFrames = 0;
    let drawingAttack = 0;
    sim.run(90, (f, v) => {
      if (f.id !== e.id || f.act.kind !== 'dead') return;
      deadFrames++;
      // The kill's hit-stop holds the blow at contact on purpose; after it, the body falls.
      if (v.anim.approach && w.hitstop === 0) drawingAttack++;
    });
    expect(deadFrames).toBeGreaterThan(30);
    expect(drawingAttack).toBeLessThanOrEqual(1);
  });
});

// ── 12. Review round 5 ──────────────────────────────────────────────────────
describe('리뷰 회귀 5', () => {
  it('달리다 옆의 적을 공격: 공중에서 시작한 디딤 스텝의 발 방향이 한 프레임에 돌지 않는다', () => {
    let worst = 0;
    for (const hz of [60, 144]) {
      for (let n = Math.round(hz * 0.3); n <= Math.round(hz * 0.85); n += Math.max(1, Math.round(hz / 30))) {
        const w = soloWorld();
        w.player.pos = { x: 0, z: -2 };
        w.player.prevPos = { x: 0, z: -2 };
        const e = w.spawn('ronin', { x: 1.6, z: 0 }, Math.PI);
        e.brain!.aware = false;
        e.brain!.cooldown = 1e9;
        const sim = new Sim(w, hz);
        sim.run(2);
        sim.move = { x: 0, z: 1 };
        sim.run(n);
        sim.move = { x: 0, z: 0 };
        const last = [Number.NaN, Number.NaN];
        const track = (f: Fighter, v: View) => {
          if (!f.isPlayer) return;
          const feet = (v.anim.planter as unknown as { feet: { curYaw: number }[] }).feet;
          for (const i of [0, 1]) {
            const y = feet[i].curYaw;
            if (!Number.isNaN(last[i])) {
              let d = y - last[i];
              while (d > Math.PI) d -= Math.PI * 2;
              while (d < -Math.PI) d += Math.PI * 2;
              worst = Math.max(worst, Math.abs(d) * (hz / 60));
            }
            last[i] = y;
          }
        };
        sim.press('slash');
        sim.frame(track);
        sim.release('slash');
        sim.run(Math.round(hz * 0.3), track);
      }
    }
    // Per 60 Hz frame. Attacking a target at the side snaps the body ~110° in one tick and the
    // stepping feet follow within ~0.1 s (≈0.6 rad per frame at the peak); a step started in the
    // air used to jump by half of the turn at once (≈2.5).
    expect(worst).toBeLessThan(0.7);
  });

  it('방패 치기 중 일섬: 방패 치기를 이어 그리는 동안 일섬 리본이 미리 그려지지 않는다', () => {
    const ro = getMove('ro_cut2');
    let checked = 0;
    for (const hz of [60, 144]) {
      for (const lead of [2, 3, 4]) {
        const { w, e } = duelWorld('ronin', 2.2);
        const sim = new Sim(w, hz);
        sim.run(3);
        startEnemyAttack(w, e, ro);
        e.brain!.aware = false;
        while (e.act.kind === 'attack' && e.act.t < ro.startup - lead) sim.frame();
        sim.press('guard');
        sim.tap('slash');
        const spec: TrailSpec = { active: false, key: 0, color: 0, intensity: 1, maxSpeed: 45 };
        let bad = 0;
        sim.run(Math.round(hz * 0.4), (f, v) => {
          if (!f.isPlayer || !v.anim.approach) return;
          checked++;
          const sp = trailSpec(f, w, v.anim, spec);
          if (v.anim.approach.move?.type === 'blunt' && sp.active) bad++;
          expect(sp.key).toBe(v.anim.approach.serial);
        });
        sim.release('guard');
        expect(bad, `${hz}Hz lead ${lead}`).toBe(0);
      }
    }
    expect(checked).toBeGreaterThan(0);
  });
});

// ── 13. Review round 6: 도트 3D · 타이밍 링 · 결투 시점 ─────────────────────────
describe('리뷰 회귀 6', () => {
  const camOpts = (o: Partial<Parameters<CameraRig['update']>[2]> = {}) => ({ aiming: false, lockTarget: null, crowd: 0, moveDir: null, slowmo: false, ...o });

  it('락온: 조작 방향(yaw)은 적을 향하고, 화면만 그 선에서 비켜 본다 (전진 = 접근, 좌우 대칭)', () => {
    const cam = new CameraRig(16 / 9);
    const player = new THREE.Vector3(0, 0, 0);
    const target = new THREE.Vector3(3, 0, 4);
    for (let i = 0; i < 240; i++) cam.update(1 / 60, player, camOpts({ lockTarget: target }));
    const toTarget = Math.atan2(target.x, target.z);
    // The control heading points at the target: "forward" walks straight at it.
    expect(Math.abs(cam.yaw - toTarget)).toBeLessThan(0.02);
    // The view is rotated off that line (duel framing): the camera is NOT on the line behind the ranger.
    const back = new THREE.Vector3(-Math.sin(toTarget), 0, -Math.cos(toTarget));
    const camFlat = cam.camera.position.clone().setY(0).normalize();
    expect(camFlat.angleTo(back)).toBeGreaterThan(0.3);
    // Both fighters are on screen, side by side.
    cam.camera.updateMatrixWorld();
    const a = player.clone().setY(1).project(cam.camera);
    const b = target.clone().setY(1).project(cam.camera);
    expect(Math.abs(a.x)).toBeLessThan(0.9);
    expect(Math.abs(b.x)).toBeLessThan(0.9);
    expect(Math.abs(a.x - b.x)).toBeGreaterThan(0.15);
  });

  it('활 조준: 비켜 보던 화면이 조작 방향으로 돌아오고(조준선 = 락온한 적), 가로 시점 입력이 수평 맞춤을 끊지 않는다', () => {
    const cam = new CameraRig(16 / 9);
    const player = new THREE.Vector3(0, 0, 0);
    const target = new THREE.Vector3(0, 0, 6);
    for (let i = 0; i < 240; i++) cam.update(1 / 60, player, camOpts({ lockTarget: target }));
    for (let i = 0; i < 90; i++) {
      if (i < 24) cam.look2(0.5, 0); // sweeping the view sideways while drawing
      cam.update(1 / 60, player, camOpts({ lockTarget: target, aiming: true }));
    }
    const o = new THREE.Vector3();
    const d = new THREE.Vector3();
    cam.aimRay(o, d);
    // The reticle looks along the control heading (no leftover framing offset) …
    expect(Math.abs(Math.atan2(d.x, d.z) - cam.yaw)).toBeLessThan(0.03);
    // … and the view has levelled out (the ray does not dive into the ground a few metres ahead).
    expect(cam.pitch).toBeLessThan(0.16);
  });

  it('락온 없이도 조작 방향은 가까운 적을 향한다 — 전진을 누르고 있으면 맴돌지 않고 적에게 닿고, 화면은 천천히 따라온다', () => {
    const cam = new CameraRig(16 / 9);
    const player = new THREE.Vector3(0, 0, 0);
    const enemy = new THREE.Vector3(4, 0, 3);
    let minD = Infinity;
    let maxViewTurn = 0;
    const dir = new THREE.Vector3();
    let lastView = Number.NaN;
    for (let i = 0; i < 360; i++) {
      cam.update(1 / 60, player, camOpts({ threat: enemy }));
      cam.camera.getWorldDirection(dir);
      const view = Math.atan2(dir.x, dir.z);
      if (!Number.isNaN(lastView)) {
        let dv = view - lastView;
        while (dv > Math.PI) dv -= Math.PI * 2;
        while (dv < -Math.PI) dv += Math.PI * 2;
        maxViewTurn = Math.max(maxViewTurn, Math.abs(dv));
      }
      lastView = view;
      // Hold "forward": camera-relative, like InputDevices.sample.
      const d = player.distanceTo(enemy);
      minD = Math.min(minD, d);
      if (d > 0.9) player.add(new THREE.Vector3(Math.sin(cam.yaw), 0, Math.cos(cam.yaw)).multiplyScalar(5.4 / 60));
    }
    // Arrives inside sword reach (r_s1 reaches 2.3 m) and stays there — no wide orbit.
    expect(minD).toBeLessThan(1.0);
    expect(player.distanceTo(enemy)).toBeLessThan(1.1);
    // The heading snapped to the enemy, the view did not: it turned smoothly (< 3° per frame).
    expect(maxViewTurn).toBeLessThan(0.05);
  });

  it('박자 규칙: 발동이 짧은 공격도 다른 적의 타격 직후 26틱 안에는 닿지 않는다', () => {
    const { w, e } = duelWorld('ronin', 2.2);
    const e2 = w.spawn('duelist', { x: 1.5, z: 2 }, Math.PI);
    e2.brain!.aware = false;
    e2.brain!.cooldown = 1e9;
    const first = getMove('ro_cut1');
    const fast = getMove('du_f1');
    startEnemyAttack(w, e, first);
    e.brain!.aware = false;
    let started = -1;
    const sim = new Sim(w, 60);
    for (let i = 0; i < first.startup + 20 && started < 0; i++) {
      sim.frame();
      if (e.act.kind === 'attack' && contactClear(w, e2, fast)) started = e.act.t;
    }
    expect(started).toBeGreaterThan(0);
    // Contact of the second blow relative to the first one's.
    expect(started + fast.startup - first.startup).toBeGreaterThanOrEqual(T.attackSpacing);
  });

  it('적을 따라보던 중 직접 시점을 돌리면 화면이 튀지 않고 그 화면 방향이 조작 방향이 된다', () => {
    const cam = new CameraRig(16 / 9);
    const player = new THREE.Vector3(0, 0, 0);
    const enemy = new THREE.Vector3(0, 0, 4);
    for (let i = 0; i < 300; i++) cam.update(1 / 60, player, camOpts({ threat: enemy }));
    const dir = new THREE.Vector3();
    cam.camera.getWorldDirection(dir);
    const before = Math.atan2(dir.x, dir.z);
    expect(Math.abs(before - cam.yaw)).toBeGreaterThan(0.4); // framed: view ≠ heading
    cam.look2(1, 0); // a nudge of the mouse / stick
    cam.update(1 / 60, player, camOpts({ threat: enemy }));
    cam.camera.getWorldDirection(dir);
    const after = Math.atan2(dir.x, dir.z);
    expect(Math.abs(after - before)).toBeLessThan(0.03); // no jump
    // Forward eases back to "into the screen" (no sideways jump under a held stick).
    for (let k = 0; k < 40; k++) {
      cam.look2(0.05, 0);
      cam.update(1 / 60, player, camOpts({ threat: enemy }));
    }
    cam.camera.getWorldDirection(dir);
    expect(Math.abs(Math.atan2(dir.x, dir.z) - cam.yaw)).toBeLessThan(0.03);
  });

  it('머리 텍스처: 얼굴은 좌우 대칭이고 앞쪽 한가운데에, 머리카락은 뒤통수에 있다', () => {
    const ch = new CharacterView('archer', new THREE.Texture());
    const mesh = (ch as unknown as { head: THREE.Group }).head.getObjectByName('face') as THREE.Mesh;
    const map = (mesh.material as THREE.MeshToonMaterial).map as THREE.DataTexture;
    const { width: w, height: h } = map.image;
    const at = (x: number, y: number) => Array.from((map.image.data as Uint8Array).slice((y * w + x) * 4, (y * w + x) * 4 + 3)).join(',');
    const eyeRow = h - 1 - 8;
    for (let x = 0; x < w / 2; x++) if (Math.abs(x - 15.5) < 7) expect(at(x, eyeRow)).toBe(at(w - 1 - x, eyeRow));
    expect(at(0, eyeRow)).not.toBe(at(15, eyeRow));
    // The front of the head mesh (largest z) is where the middle of the texture lies.
    const pos = mesh.geometry.getAttribute('position');
    const uv = mesh.geometry.getAttribute('uv');
    let best = 0;
    for (let i = 0; i < pos.count; i++) if (pos.getZ(i) > pos.getZ(best)) best = i;
    expect(uv.getX(best)).toBeCloseTo(0.5, 5);
  });

  it('맞으면 옷에 피가 배고(끝없이 늘지는 않는다), 빈사면 차림이 흐트러지고, 죽으면 눈을 감는다', () => {
    const ch = new CharacterView('ronin', new THREE.Texture());
    const c = ch as unknown as { torso: THREE.Group; hatMesh: THREE.Object3D; eyes: { mat: THREE.MeshToonMaterial; shut: THREE.Texture } };
    const map = (c.torso.children[0] as THREE.Mesh).material as THREE.MeshToonMaterial;
    const before = Array.from((map.map as THREE.DataTexture).image.data as Uint8Array);
    const changed = () => Array.from((map.map as THREE.DataTexture).image.data as Uint8Array).filter((v, i) => v !== before[i]).length;
    ch.bloody(1, 5);
    const one = changed();
    expect(one).toBeGreaterThan(0);
    for (let i = 0; i < 60; i++) ch.bloody(-1, 7);
    expect(changed()).toBeLessThan(before.length * 0.2);
    ch.setHealth(0.2);
    expect(Math.abs(c.hatMesh.rotation.z)).toBeGreaterThan(0.1);
    ch.setHealth(0);
    for (let i = 0; i < 30; i++) ch.applyPose(basePose(), 0, 1 / 60);
    expect(c.eyes.mat.map).toBe(c.eyes.shut);
  });

  it('인물을 치우면 만든 지오메트리·재질·텍스처가 모두 해제된다 (공유 자원 제외)', () => {
    for (const kind of ['player', 'ronin', 'shield', 'spear', 'armored', 'duelist', 'archer', 'boss'] as const) {
      const glint = new THREE.Texture();
      const ch = new CharacterView(kind, glint);
      let left = 0;
      let glintGone = false;
      glint.addEventListener('dispose', () => (glintGone = true));
      const watch = (o: { addEventListener: (t: 'dispose', f: () => void) => void }, seen: Set<unknown>) => {
        if (seen.has(o)) return;
        seen.add(o);
        left++;
        let done = false;
        o.addEventListener('dispose', () => {
          if (!done) left--;
          done = true;
        });
      };
      const seen = new Set<unknown>();
      ch.root.traverse((o) => {
        const m = o as THREE.Mesh;
        if (o.name === 'blob' || o.name === 'ink' || !m.material) return;
        if (!(o as unknown as THREE.Sprite).isSprite) watch(m.geometry, seen);
        for (const mm of Array.isArray(m.material) ? m.material : [m.material]) {
          watch(mm, seen);
          const map = (mm as THREE.MeshToonMaterial).map;
          if (map && map !== glint) watch(map, seen);
        }
      });
      expect(left).toBeGreaterThan(20);
      ch.dispose();
      expect(left, kind).toBe(0);
      expect(glintGone).toBe(false);
    }
  });

  it('조각한 몸: 모든 부위의 법선이 바깥을 향하고(안팎이 뒤집히지 않음), 외곽선 방향이 있다', () => {
    const v = new THREE.Vector3();
    const [a, b, c, n] = [0, 1, 2, 3].map(() => new THREE.Vector3());
    for (const kind of ['player', 'ronin', 'shield', 'spear', 'armored', 'duelist', 'archer', 'boss', 'dummy'] as const) {
      const ch = new CharacterView(kind, new THREE.Texture());
      ch.applyPose(basePose(), 0, 1 / 60);
      ch.applyPose(basePose(), 0, 1 / 60);
      ch.root.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh || m.name === 'ink' || m.name === 'blob') return;
        const g = m.geometry;
        const pos = g.getAttribute('position');
        const nor = g.getAttribute('normal');
        const idx = g.index;
        expect(g.getAttribute('inkDir') || m.children.length === 0, kind).toBeTruthy();
        const tri = idx ? idx.count / 3 : pos.count / 3;
        let bad = 0;
        for (let t = 0; t < tri; t++) {
          const [i, j, k] = [0, 1, 2].map((q) => (idx ? idx.getX(t * 3 + q) : t * 3 + q));
          a.fromBufferAttribute(pos, i);
          b.fromBufferAttribute(pos, j).sub(a);
          c.fromBufferAttribute(pos, k).sub(a);
          v.crossVectors(b, c);
          if (v.lengthSq() < 1e-14) continue;
          n.fromBufferAttribute(nor, i).add(new THREE.Vector3().fromBufferAttribute(nor, j)).add(new THREE.Vector3().fromBufferAttribute(nor, k));
          if (v.normalize().dot(n) < -0.05) bad++;
        }
        expect(bad / tri, `${kind} ${m.name}`).toBeLessThan(0.02);
        for (let i = 0; i < pos.count * 3; i++) if (!Number.isFinite((pos.array as Float32Array)[i])) throw new Error(`${kind}: NaN`);
      });
    }
  });

  it('갑옷 파쇄 뒤에는 팔꿈치 관절에도 미늘 무늬가 남지 않는다', () => {
    const ch = new CharacterView('boss', new THREE.Texture());
    ch.shatterArmor();
    const c = ch as unknown as { joints: THREE.Mesh[]; uArmR: { mesh: THREE.Mesh } };
    expect((c.joints[0].material as THREE.MeshToonMaterial).map).toBeNull();
    expect((c.joints[1].material as THREE.MeshToonMaterial).map).toBeNull();
    expect((c.uArmR.mesh.material as THREE.MeshToonMaterial).map).toBeNull();
  });

  it('타이밍 링: 화면 밖(등 뒤)에서 공격하는 적의 링은 화면 가장자리 안쪽에 그려진다', () => {
    for (const where of ['behind', 'side', 'front'] as const) {
      const w = soloWorld();
      const pos = where === 'behind' ? { x: 0.5, z: -12 } : where === 'side' ? { x: 14, z: 2 } : { x: 0, z: 3 };
      const e = w.spawn('ronin', pos, 0);
      e.brain!.aware = false;
      e.brain!.cooldown = 1e9;
      const sim = new Sim(w, 60);
      sim.run(2);
      startEnemyAttack(w, e, getMove('ro_lunge'));
      e.brain!.aware = false;
      sim.run(20);
      const cam = new THREE.PerspectiveCamera(50, 16 / 9, 0.05, 900);
      cam.position.set(0, 3.5, -5);
      cam.lookAt(0, 1, 2);
      cam.updateMatrixWorld();
      const rings = new TimingRings();
      rings.update(w, cam, 240, (id) => (id === e.id ? new THREE.Vector3(e.pos.x, 0, e.pos.z) : null));
      const mesh = rings.group.children[0] as THREE.Mesh;
      expect(mesh, where).toBeTruthy();
      expect(mesh.visible, where).toBe(true);
      const ndc = mesh.position.clone().project(cam);
      // Always inside the frame, and in front of the camera.
      expect(Math.abs(ndc.x), where).toBeLessThan(0.9);
      expect(Math.abs(ndc.y), where).toBeLessThan(0.9);
      expect(ndc.z, where).toBeLessThan(1);
      const local = mesh.position.clone().applyMatrix4(cam.matrixWorldInverse);
      expect(local.z, where).toBeLessThan(0);
      if (where === 'side') expect(ndc.x).toBeLessThan(-0.5); // +x world is screen-left for this camera
      if (where === 'front') expect(mesh.position.distanceTo(new THREE.Vector3(e.pos.x, 1.05, e.pos.z))).toBeLessThan(1e-6);
    }
  });
});

// ── 14. Review round 7: 카메라 추적 ───────────────────────────────────────────
describe('리뷰 회귀 7 (카메라)', () => {
  const opts = (o: Partial<Parameters<CameraRig['update']>[2]> = {}) => ({ aiming: false, lockTarget: null, crowd: 0, moveDir: null, slowmo: false, ...o });
  const viewYawOf = (cam: CameraRig) => {
    const d = new THREE.Vector3();
    cam.camera.getWorldDirection(d);
    return Math.atan2(d.x, d.z);
  };
  const wrapPi = (a: number) => {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  };

  it('적을 등지고 달아날 때 조작 방향이 뒤의 적 쪽으로 끌려가지 않는다 (전진을 누른 채 계속 멀어진다)', () => {
    const cam = new CameraRig(16 / 9);
    cam.reset(0);
    const player = new THREE.Vector3(0, 0, 0);
    const enemy = new THREE.Vector3(0.5, 0, -6);
    let maxHeading = 0;
    for (let i = 0; i < 240; i++) {
      cam.update(1 / 60, player, opts({ threat: enemy }));
      maxHeading = Math.max(maxHeading, Math.abs(wrapPi(cam.yaw)));
      player.add(new THREE.Vector3(Math.sin(cam.yaw), 0, Math.cos(cam.yaw)).multiplyScalar(4.5 / 60));
    }
    expect(maxHeading).toBeLessThan(0.05);
    expect(player.z).toBeGreaterThan(17);
    expect(Math.abs(wrapPi(viewYawOf(cam)))).toBeLessThan(0.05); // the picture did not turn either
  });

  it('추적 대상이 연달아 바뀌어도 화면은 짧은 쪽으로 돈다 (한 바퀴 가까이 휘돌지 않는다)', () => {
    const cam = new CameraRig(16 / 9);
    cam.reset(0);
    const player = new THREE.Vector3(0, 0, 0);
    const at = (bearing: number) => new THREE.Vector3(Math.sin(bearing) * 4, 0, Math.cos(bearing) * 4);
    for (let i = 0; i < 300; i++) cam.update(1 / 60, player, opts({ lockTarget: at(0) }));
    for (let i = 0; i < 20; i++) cam.update(1 / 60, player, opts({ lockTarget: at(2.9) }));
    let last = viewYawOf(cam);
    let swept = 0;
    let path = 0;
    for (let i = 0; i < 400; i++) {
      cam.update(1 / 60, player, opts({ lockTarget: at(-0.46) }));
      const v = viewYawOf(cam);
      swept += wrapPi(v - last);
      path += Math.abs(wrapPi(v - last));
      last = v;
    }
    // Settled on the framing of the last target, having turned less than half a turn to get there
    // (the old catch-up swept 278° the long way round in exactly this sequence).
    expect(Math.abs(wrapPi(last - (-0.46 + 0.55)))).toBeLessThan(0.05);
    expect(Math.abs(swept)).toBeLessThan(Math.PI);
    expect(path).toBeLessThan(3.6);
  });

  it('락온 없이 활을 들면 보고 있던 화면이 그대로 조준 화면이 된다 (가까운 적 쪽으로 휙 돌지 않는다)', () => {
    const cam = new CameraRig(16 / 9);
    cam.reset(0);
    const player = new THREE.Vector3(0, 0, 0);
    const enemy = new THREE.Vector3(1, 0, 4);
    for (let i = 0; i < 300; i++) cam.update(1 / 60, player, opts({ threat: enemy }));
    const before = viewYawOf(cam);
    expect(Math.abs(wrapPi(before - cam.yaw))).toBeGreaterThan(0.4); // framed: view ≠ heading
    let maxStep = 0;
    let last = before;
    for (let i = 0; i < 30; i++) {
      cam.update(1 / 60, player, opts({ threat: enemy, aiming: true }));
      const v = viewYawOf(cam);
      maxStep = Math.max(maxStep, Math.abs(wrapPi(v - last)));
      last = v;
    }
    expect(maxStep).toBeLessThan(0.03);
    expect(Math.abs(wrapPi(last - before))).toBeLessThan(0.1);
    expect(Math.abs(wrapPi(cam.yaw - last))).toBeLessThan(0.05); // the bow aims along what is on screen
  });

  it('새 게임: 이전 판의 화면 오프셋이 남지 않는다', () => {
    const cam = new CameraRig(16 / 9);
    const player = new THREE.Vector3(0, 0, 0);
    for (let i = 0; i < 600; i++) cam.update(1 / 60, player, opts({ threat: new THREE.Vector3(0, 0, 4) }));
    cam.reset(0);
    cam.update(1 / 60, player, opts());
    expect(Math.abs(cam.yaw)).toBeLessThan(1e-6);
    expect(Math.abs(wrapPi(viewYawOf(cam)))).toBeLessThan(0.02);
  });
});

const SHOW = false;
describe('걸음걸이 (절지 않는다)', () => {
  /** Steps of a fighter travelling straight ahead at `speed`: per foot, how far it lands ahead of
   *  the other foot; time with both feet / no foot on the ground; peak heel lift while planted. */
  function gait(kind: 'player' | 'ronin', speed: number) {
    const w = soloWorld();
    const e = kind === 'player' ? w.player : w.spawn('ronin', { x: 0, z: 12 }, Math.PI);
    if (kind === 'ronin') e.brain = null;
    const dir = kind === 'player' ? 1 : -1;
    const sim = new Sim(w, 60);
    // The analog stick is squared (fine control when walking).
    if (kind === 'player') sim.move = { x: 0, z: Math.sqrt(speed / T.runSpeed) };
    const step: [number[], number[]] = [[], []];
    let both = 0;
    let none = 0;
    let n = 0;
    let heel = 0;
    let pelvis = Infinity;
    for (let i = 0; i < 260; i++) {
      if (kind === 'ronin') e.vel = { x: 0, z: -speed };
      sim.frame((f, v, pose) => {
        if (f !== e || i < 60) return;
        const down = [v.anim.planter.isPlanted(0), v.anim.planter.isPlanted(1)];
        n++;
        if (down[0] && down[1]) both++;
        if (!down[0] && !down[1]) none++;
        if (down[0]) heel = Math.max(heel, pose.footPitchL);
        pelvis = Math.min(pelvis, pose.pelvis.y);
        for (const l of v.anim.landings) step[l.foot].push((v.anim.planter.worldFoot(l.foot).z - v.anim.planter.worldFoot(l.foot === 0 ? 1 : 0).z) * dir);
      });
    }
    const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
    return { l: avg(step[0]), r: avg(step[1]), count: [step[0].length, step[1].length], both: both / n, none: none / n, heel, pelvis };
  }

  it('좌우 보폭이 같고, 두 발이 서로를 앞질러 딛는다 (걷기·빠른 걸음·달리기, 레인저와 적)', () => {
    for (const [kind, v] of [['player', 0.9], ['player', 1.7], ['player', 3], ['player', 5.4], ['ronin', 1.6], ['ronin', 3.4]] as const) {
      const g = gait(kind, v);
      const label = `${kind} ${v}m/s ${JSON.stringify(g)}`;
      expect(g.l, label).toBeGreaterThan(0.2);
      expect(g.r, label).toBeGreaterThan(0.2);
      expect(Math.abs(g.l - g.r) / (g.l + g.r), label).toBeLessThan(0.08);
      expect(Math.abs(g.count[0] - g.count[1]), label).toBeLessThanOrEqual(1);
      expect(g.heel, label).toBeGreaterThan(0.4); // heel peels off before the foot leaves
      expect(g.pelvis, label).toBeGreaterThan(0.8); // no squatting along
    }
  });

  it('걷기에는 늘 한 발이 땅에 있고(양발 지지 구간 있음), 달리기에는 공중 구간이 있다', () => {
    const walk = gait('player', 1.6);
    expect(walk.none).toBe(0);
    expect(walk.both).toBeGreaterThan(0.08);
    const run = gait('player', 5.4);
    expect(run.none).toBeGreaterThan(0.1);
    expect(run.both).toBe(0);
  });

  /** Largest one-frame jump of the drawn hips (mm) and of the head while following a script. */
  function hips(script: (sim: Sim, i: number) => void, n: number, setup?: (w: World) => void) {
    const w = soloWorld();
    setup?.(w);
    const sim = new Sim(w, 60);
    sim.run(30);
    let last = NaN;
    let worst = 0;
    let at = 0;
    let lo = Infinity;
    let hi = -Infinity;
    let cross = 0;
    for (let i = 0; i < n; i++) {
      script(sim, i);
      sim.frame((f, v, pose) => {
        if (!f.isPlayer) return;
        if (!Number.isNaN(last) && Math.abs(pose.pelvis.y - last) > worst) {
          worst = Math.abs(pose.pelvis.y - last);
          at = i;
        }
        last = pose.pelvis.y;
        lo = Math.min(lo, last);
        hi = Math.max(hi, last);
        // How far a landing foot ends up on the wrong side of the body.
        for (const l of v.anim.landings) cross = Math.max(cross, l.foot === 0 ? -pose.footL.x : pose.footR.x);
      });
    }
    return { worst: +(worst * 1000).toFixed(1), at, lo: +lo.toFixed(3), hi: +hi.toFixed(3), cross: +cross.toFixed(3) };
  }
  const lockOn = (w: World) => {
    const e = w.spawn('dummy', { x: 0, z: 5 }, Math.PI);
    w.ps.lockTarget = e.id;
  };

  it('걸음마다·방향 전환·정지에도 골반이 덜컥이지 않고, 다리가 꼬이지 않는다', () => {
    const cases: Record<string, ReturnType<typeof hips>> = {
      walk: hips((s) => (s.move = { x: 0, z: 0.57 }), 150),
      run: hips((s) => (s.move = { x: 0, z: 1 }), 120),
      turn90: hips((s, i) => (s.move = i < 45 ? { x: 0, z: 1 } : { x: 1, z: 0 }), 110),
      turn180: hips((s, i) => (s.move = i < 45 ? { x: 0, z: 1 } : { x: 0, z: -1 }), 110),
      stop: hips((s, i) => (s.move = i < 45 ? { x: 0, z: 1 } : { x: 0, z: 0 }), 110),
      strafe: hips((s) => (s.move = { x: 1, z: 0 }), 110, lockOn),
      back: hips((s) => (s.move = { x: 0, z: -1 }), 110, lockOn),
    };
    for (const [k, v] of Object.entries(cases)) {
      if (SHOW) console.log('@@', k, JSON.stringify(v));
      expect(v.worst, `${k} ${JSON.stringify(v)}`).toBeLessThan(k === 'walk' ? 12.5 : 24);
      expect(v.cross, `${k} ${JSON.stringify(v)}`).toBeLessThan(k === 'turn180' ? 0.26 : 0.05);
      expect(v.lo, `${k} ${JSON.stringify(v)}`).toBeGreaterThan(0.74);
    }
  });

  it('달리다 어느 순간 어느 쪽으로 꺾어도 골반이 툭 떨어지지 않는다', () => {
    const bad: string[] = [];
    for (let t0 = 40; t0 < 58; t0 += 3)
      for (let d = 45; d < 360; d += 45) {
        const at = { x: Math.sin((d * Math.PI) / 180), z: Math.cos((d * Math.PI) / 180) };
        const r = hips((s, i) => (s.move = i < t0 ? { x: 0, z: 1 } : at), 100);
        if (r.worst > 28) bad.push(`${t0}/${d}: ${r.worst}mm`);
      }
    expect(bad).toEqual([]);
  });

  it('급히 돌거나, 구르거나, 섰다가 다시 달려도 곧 번갈아 딛는 걸음으로 돌아온다 (깡충걸음으로 굳지 않음)', () => {
    const at = (deg: number) => ({ x: Math.sin((deg * Math.PI) / 180), z: Math.cos((deg * Math.PI) / 180) });
    const scripts: Record<string, (s: Sim, t: number) => void> = {
      straight: (s) => (s.move = at(0)),
      ...Object.fromEntries([45, 90, 135, 180, 225, 270].flatMap((d) => [
        [`from-rest-${d}`, (s: Sim) => (s.move = at(d))],
        [`turn-${d}`, (s: Sim, t: number) => (s.move = t < 0.7 ? at(0) : at(d))],
      ])),
      dodge: (s, t) => {
        s.move = at(0);
        if (Math.abs(t - 0.7) < 0.5 / s.hz) s.tap('dodge');
      },
      stop: (s, t) => (s.move = t > 0.6 && t < 0.85 ? { x: 0, z: 0 } : at(0)),
      zigzag: (s, t) => (s.move = at(t < 1.5 ? (Math.floor(t * 4) % 2 ? 60 : -60) : 0)),
    };
    const bad: string[] = [];
    for (const hz of [60, 144])
      for (const [name, script] of Object.entries(scripts)) {
        const w = soloWorld();
        const sim = new Sim(w, hz);
        const lifts: { foot: number; t: number }[] = [];
        const was = [true, true];
        for (let i = 0; i < hz * 4; i++) {
          const t = i / hz;
          script(sim, t);
          sim.frame((f, v) => {
            if (!f.isPlayer) return;
            for (const k of [0, 1] as const) {
              const down = v.anim.planter.isPlanted(k);
              if (was[k] && !down && t > 2.6) lifts.push({ foot: k, t });
              was[k] = down;
            }
          });
        }
        let worst = 0.5;
        for (let k = 2; k < lifts.length; k++) {
          const cyc = lifts[k].t - lifts[k - 2].t;
          const off = (lifts[k].t - lifts[k - 1].t) / cyc;
          if (lifts[k].foot === lifts[k - 1].foot || Math.abs(off - 0.5) > Math.abs(worst - 0.5)) worst = lifts[k].foot === lifts[k - 1].foot ? 0 : off;
        }
        if (Math.abs(worst - 0.5) > 0.14) bad.push(`${name}@${hz}: ${worst.toFixed(2)} (${lifts.length})`);
      }
    expect(bad).toEqual([]);
  });

  it('출발·정지에 관성이 있다: 0.2초 안에 최고 속도, 순간이동하듯 멈추지 않는다', () => {
    const w = soloWorld();
    const sim = new Sim(w, 60);
    sim.move = { x: 0, z: 1 };
    sim.run(2);
    expect(w.player.speed).toBeLessThan(T.runSpeed * 0.6);
    sim.run(12);
    expect(w.player.speed).toBeCloseTo(T.runSpeed, 1);
    sim.move = { x: 0, z: 0 };
    sim.run(2);
    expect(w.player.speed).toBeGreaterThan(1);
    // A runner needs a couple of braking steps, a third of a second; not a skid either.
    const z0 = w.player.pos.z;
    sim.run(6);
    expect(w.player.speed).toBeGreaterThan(1);
    sim.run(16);
    expect(w.player.speed).toBeLessThan(0.01);
    expect(w.player.pos.z - z0).toBeLessThan(1.1);
  });

  it('상체도 절지 않는다: 가슴은 좌우 똑같이 비틀리고, 머리는 엉덩이보다 덜 흔들리며, 걷는 동안 두 발이 함께 닿는 순간이 있다', () => {
    for (const z of [0.57, 1]) {
      const w = soloWorld();
      const sim = new Sim(w, 60);
      sim.move = { x: 0, z };
      sim.run(100);
      const chest: number[] = [];
      const head: number[] = [];
      const hip: number[] = [];
      const hands: number[][] = [[], []];
      let both = 0;
      const n = 150;
      const at = new THREE.Vector3();
      sim.run(n, (f, v, pose) => {
        if (!f.isPlayer) return;
        chest.push(pose.pelvisYaw + pose.torsoYaw);
        v.char.root.getObjectByName('face')!.getWorldPosition(at);
        head.push(at.x - v.char.root.position.x);
        hip.push(pose.pelvis.x);
        hands[0].push(pose.handR.z);
        hands[1].push(pose.handL.z);
        if (v.anim.planter.isPlanted(0) && v.anim.planter.isPlanted(1)) both++;
      });
      const pp = (a: number[]) => Math.max(...a) - Math.min(...a);
      const mid = (a: number[]) => (Math.max(...a) + Math.min(...a)) / 2;
      const info = `${z}: chest ${mid(chest).toFixed(3)}±${(pp(chest) / 2).toFixed(3)} head ${pp(head).toFixed(3)} hip ${pp(hip).toFixed(3)} hands ${hands.map((h) => `${mid(h).toFixed(2)}±${(pp(h) / 2).toFixed(2)}`)} both ${(both / n).toFixed(2)} v ${w.player.speed.toFixed(2)}`;
      if (SHOW) console.log('@@', info);
      expect(Math.abs(mid(chest)), info).toBeLessThan(0.04);
      expect(pp(head), info).toBeLessThan(pp(hip) * 1.25);
      expect(Math.abs(mid(hands[0]) - mid(hands[1])), info).toBeLessThan(0.14);
      if (z < 1) expect(both / n, info).toBeGreaterThan(0.1);
    }
  });

  it('뒤에서 온 공격에 방패를 올려도 몸은 한 프레임에 돌지 않는다', () => {
    const w = soloWorld();
    const sim = new Sim(w, 60);
    sim.run(2);
    const anim = [...sim.views.values()][0].anim;
    let last = anim.drawYaw(0, 1 / 60);
    let frames = 0;
    for (; frames < 30 && Math.abs(last - 2) > 1e-6; frames++) {
      const y = anim.drawYaw(2, 1 / 60);
      expect(y - last).toBeLessThan(0.45);
      last = y;
    }
    expect(frames).toBeGreaterThan(3);
    expect(frames).toBeLessThan(8);
  });
});

describe('실제 전투의 움직임', () => {
  it('여러 적이 한 줄로 몰려 서 있지 않고 부채꼴로 벌려 서며, 서로 겹치지 않는다', () => {
    for (const seed of [3, 8, 21]) {
      const w = new World(seed);
      const p = w.player;
      p.pos = { x: 0, z: 0 };
      p.hp = p.maxHp = 1e9;
      w.settings.invincible = true;
      const es = (['ronin', 'spear', 'shield', 'duelist'] as const).map((a, i) => w.spawn(a, { x: -1.5 + i, z: 9 }, Math.PI));
      let spread = 0;
      let n = 0;
      let tight = 0;
      const still = new Array(4).fill(0) as number[];
      for (let t = 0; t < 600; t++) {
        w.update(1 / 60, emptyInput());
        w.drainEvents();
        if (t < 240) continue;
        const b = es.map((e) => Math.atan2(e.pos.x - p.pos.x, e.pos.z - p.pos.z));
        spread += Math.max(...b) - Math.min(...b);
        n++;
        for (let i = 0; i < 4; i++) {
          for (let j = i + 1; j < 4; j++) if (es[i].distTo(es[j]) < 0.95) tight++;
          if (es[i].is('free') && es[i].speed < 0.05) still[i]++;
        }
      }
      expect(spread / n, `seed ${seed}`).toBeGreaterThan(1.4);
      expect(tight / n, `seed ${seed}`).toBeLessThan(0.15);
      for (const k of still) expect(k / n, `seed ${seed} ${still}`).toBeLessThan(0.6);
    }
  });

  it('앞·옆으로 구르는 동안 머리가 땅속으로 들어가지 않는다', () => {
    for (const move of [{ x: 0, z: 1 }, { x: 1, z: 0 }, { x: 0, z: -1 }]) {
      const w = soloWorld();
      if (move.z !== 1) w.ps.lockTarget = w.spawn('dummy', { x: 0, z: 6 }, Math.PI).id;
      const sim = new Sim(w, 60);
      sim.move = move;
      sim.run(4);
      sim.tap('dodge');
      sim.run(3);
      sim.tap('dodge'); // a second press turns the step into a roll
      let low = 9;
      let rolled = false;
      const at = new THREE.Vector3();
      sim.run(40, (f, v) => {
        if (!f.isPlayer) return;
        rolled ||= f.is('dodge') && f.act.value === 1;
        low = Math.min(low, v.char.root.getObjectByName('face')!.getWorldPosition(at).y);
      });
      expect(rolled, JSON.stringify(move)).toBe(true);
      expect(low, JSON.stringify(move)).toBeGreaterThan(0.05);
    }
  });

  it('깊이 내디딘 공격 뒤에 발을 제자리에서 구르지 않는다', () => {
    for (const [kind, id] of [['ronin', 'ro_lunge'], ['armored', 'ar_crush'], ['shield', 'sh_charge'], ['boss', 'bo_red']] as const) {
      const w = soloWorld();
      w.settings.invincible = true;
      const e = w.spawn(kind, { x: 0, z: 2.6 }, Math.PI);
      e.brain!.aware = false;
      const sim = new Sim(w, 60);
      sim.run(5);
      startEnemyAttack(w, e, getMove(id));
      let stamps = 0;
      const from = [new THREE.Vector3(), new THREE.Vector3()];
      const down = [true, true];
      sim.run(getMove(id).startup + getMove(id).recovery + 10, (f, v) => {
        if (f !== e) return;
        for (const k of [0, 1] as const) {
          const now = v.anim.planter.isPlanted(k);
          const at = v.anim.planter.worldFoot(k);
          if (down[k] && !now) from[k].copy(at);
          if (!down[k] && now && Math.hypot(at.x - from[k].x, at.z - from[k].z) < 0.03) stamps++;
          down[k] = now;
        }
      });
      expect(stamps, id).toBeLessThan(2);
    }
  });

  it('한 인물을 그리는 횟수가 적다 (함께 움직이는 부품은 한 덩어리)', () => {
    for (const k of ['player', 'ronin', 'spear', 'shield', 'armored', 'duelist', 'archer', 'boss'] as const) {
      const ch = new CharacterView(k, new THREE.Texture());
      let n = 0;
      ch.root.traverse((o) => (n += (o as THREE.Mesh).isMesh ? 1 : 0));
      expect(n, k).toBeLessThan(78);
      ch.dispose();
    }
  });

  it('방패에 막힌 첫 칼에서 다음 칼로 이어질 때 칼 든 손이 튀지 않는다', () => {
    const w = soloWorld();
    const p = w.player;
    p.hp = p.maxHp = 1e9;
    const e = w.spawn('ronin', { x: 0, z: 1.9 }, Math.PI);
    e.brain!.cooldown = 99999;
    e.brain!.aware = false;
    const sim = new Sim(w, 60);
    p.set('guard', Infinity);
    w.ps.guardStartTick = -9999;
    sim.press('guard');
    const m = getMove('ro_cut1');
    e.set('attack', m.startup + m.active + m.recovery, { move: m, hit: new Set(), targetId: p.id, lunge: 0 });
    let worst = 0;
    let first = true;
    let chained = false;
    const h0 = new THREE.Vector3();
    let told = false;
    sim.run(m.startup + 40, (f, v, pose) => {
      if (f !== e) return;
      if (!told && sim.events.some((x) => x.ev.type === 'block')) {
        v.anim.onBlocked(e);
        told = true;
      }
      if (e.act.kind === 'attack' && e.act.move === m && e.act.t > m.startup + 12) {
        const n = getMove('ro_cut2');
        e.set('attack', n.startup + n.active + n.recovery, { move: n, hit: new Set(), targetId: p.id, lunge: 0 });
        chained = true;
      }
      if (!first && chained) worst = Math.max(worst, pose.handR.distanceTo(h0));
      first = false;
      h0.copy(pose.handR);
    });
    expect(told && chained).toBe(true);
    expect(worst).toBeLessThan(0.2);
  });

  it('달리다 멈춰도, 걷다 멈춰도 손과 칼끝이 한 프레임에 튀지 않는다', () => {
    for (const z of [1, 0.57]) {
      const w = soloWorld();
      const sim = new Sim(w, 60);
      sim.move = { x: 0, z };
      sim.run(70);
      sim.move = { x: 0, z: 0 };
      let hand = 0;
      let tip = 0;
      let first = true;
      const h0 = new THREE.Vector3();
      const b0 = new THREE.Vector3();
      sim.run(60, (f, _v, pose) => {
        if (!f.isPlayer) return;
        const b = pose.handR.clone().addScaledVector(pose.bladeR, 0.7);
        if (!first) {
          hand = Math.max(hand, pose.handR.distanceTo(h0), 0);
          tip = Math.max(tip, b.distanceTo(b0));
        }
        first = false;
        h0.copy(pose.handR);
        b0.copy(b);
      });
      expect(hand, `${z}`).toBeLessThan(0.07);
      expect(tip, `${z}`).toBeLessThan(0.3);
    }
  });
});

describe('칼이 몸에 닿는다', () => {
  /** Nearest distance (m) between the drawn blade and the victim's torso axis on the contact tick. */
  function contact(kind: 'player' | 'ronin' | 'armored' | 'spear' | 'shield' | 'duelist' | 'boss', move: string, dist: number): number {
    const w = soloWorld();
    const e = w.spawn(kind === 'player' ? 'dummy' : kind, { x: 0, z: dist }, Math.PI);
    if (e.brain) {
      e.brain.aware = false;
      e.brain.cooldown = 1e9;
    }
    e.hp = e.maxHp = 9999;
    const sim = new Sim(w, 60);
    sim.run(4);
    const att = kind === 'player' ? w.player : e;
    const vic = kind === 'player' ? e : w.player;
    const m = getMove(move);
    let best = Infinity;
    if (kind === 'player') sim.tap(m.type === 'thrust' ? 'thrust' : 'slash');
    else startEnemyAttack(w, e, m);
    const base = new THREE.Vector3();
    const tip = new THREE.Vector3();
    for (let i = 0; i < m.startup + 12; i++) {
      sim.frame((f, v) => {
        if (f !== att || f.act.kind !== 'attack' || f.act.t < m.startup || f.act.t > m.startup + 1) return;
        v.char.bladeWorld(base, tip);
        for (let k = 0; k <= 12; k++) {
          const q = base.clone().lerp(tip, k / 12);
          const y = q.y / vic.size;
          if (y < 0.75 || y > 1.7) continue;
          best = Math.min(best, Math.hypot(q.x - vic.pos.x, q.z - vic.pos.z));
        }
      });
    }
    return best;
  }

  it('싸우는 거리에서 친 공격은 칼날이 몸통 안쪽(중심에서 25cm 이내)까지 들어온다', () => {
    const bad: string[] = [];
    const cases: [Parameters<typeof contact>[0], string, number[]][] = [
      ['player', 'r_s1', [1.5, 2, 2.6]],
      ['player', 'r_t1', [1.7, 2.2, 2.8]],
      ['ronin', 'ro_cut1', [1.6, 2.2, 2.8]],
      ['ronin', 'ro_lunge', [2.8, 3.8]],
      ['armored', 'ar_cleave', [2.0, 2.8]],
      ['spear', 'sp_thrust', [2.6, 3.0]],
      ['shield', 'sh_stab', [2.0, 2.6]],
      ['duelist', 'du_f1', [1.6, 2.4]],
      ['boss', 'bo_c1', [2.0, 2.8]],
    ];
    for (const [k, m, ds] of cases) for (const d of ds) {
      const c = contact(k, m, d);
      if (SHOW) console.log('@@', k, m, d, c.toFixed(2));
      if (c > 0.25) bad.push(`${k} ${m} ${d}m: ${c.toFixed(2)}`);
    }
    expect(bad).toEqual([]);
  });
});

describe('움직임 회귀', () => {
  const pos = (o: THREE.Object3D) => o.getWorldPosition(new THREE.Vector3());

  it('가만히 서 있어도 상체가 숨을 쉰다 (손·골반이 미세하게 움직이고, 발은 고정)', () => {
    const w = soloWorld();
    const sim = new Sim(w, 60);
    sim.run(30);
    let lo = Infinity;
    let hi = -Infinity;
    const foot = footWorld(sim.view(w.player).char, 'L');
    let slip = 0;
    sim.run(240, (f, v, pose) => {
      if (!f.isPlayer) return;
      lo = Math.min(lo, pose.handR.y);
      hi = Math.max(hi, pose.handR.y);
      slip = Math.max(slip, footWorld(v.char, 'L').distanceTo(foot));
    });
    expect(hi - lo).toBeGreaterThan(0.008);
    expect(hi - lo).toBeLessThan(0.08);
    expect(slip).toBeLessThan(0.01);
  });

  it('달릴 때 팔이 다리와 반대로 흔들린다', () => {
    const w = soloWorld();
    const sim = new Sim(w, 60);
    sim.move = { x: 0, z: 1 };
    sim.run(40);
    let lo = Infinity;
    let hi = -Infinity;
    sim.run(60, (f, _v, pose) => {
      if (!f.isPlayer) return;
      lo = Math.min(lo, pose.handL.z);
      hi = Math.max(hi, pose.handL.z);
    });
    expect(hi - lo).toBeGreaterThan(0.12);
  });

  it('구르기: 한가운데서 몸을 말아 낮게 지나간다 (판자처럼 서서 돌지 않음)', () => {
    const w = soloWorld();
    const sim = new Sim(w, 60);
    sim.move = { x: 0, z: 1 };
    sim.run(5);
    sim.tap('dodge');
    sim.run(3);
    sim.tap('dodge');
    let low = Infinity;
    sim.run(40, (f, _v, pose) => {
      if (f.isPlayer && f.act.kind === 'dodge') low = Math.min(low, pose.pelvis.y);
    });
    expect(low).toBeLessThan(0.6);
  });

  it('보통 처치: 시체는 누워 있고, 쓰러지는 방향은 맞아 밀려난 쪽이다', () => {
    for (const hz of [60, 144]) {
      const { w, e } = duelWorld('ronin', 2.0);
      e.hp = 1;
      const sim = new Sim(w, hz);
      sim.run(2);
      sim.tap('slash');
      sim.run(hz * 5);
      expect(e.act.kind).toBe('dead');
      const c = sim.view(e).char as unknown as Record<string, THREE.Object3D>;
      const head = pos(c.head);
      const foot = footWorld(sim.view(e).char, 'L');
      expect(head.y, `${hz}`).toBeLessThan(0.55);
      // The blow came from −z, so the head ends up on the far side of the feet.
      expect(head.z - foot.z, `${hz}`).toBeGreaterThan(0.6);
    }
  });

  it('히트스톱은 실제 시간으로 흐른다 — 슬로모와 겹쳐도 길어지지 않는다', () => {
    const { w } = duelWorld('ronin', 2.0);
    const sim = new Sim(w, 60);
    sim.run(5);
    const frozen = (slow: number) => {
      if (slow < 1) w.slowmo(slow, 5);
      w.hitstop = 8;
      let n = 0;
      while (w.hitstop > 0 && n < 200) {
        sim.frame();
        n++;
      }
      return n;
    };
    const plain = frozen(1);
    expect(Math.abs(frozen(0.2) - plain)).toBeLessThanOrEqual(1);
  });

  it('슬로모 중 히트스톱: 소리·카메라가 따르는 timeScale은 멈춤 동안에도 그대로다', () => {
    const { w } = duelWorld('ronin', 2.0);
    const sim = new Sim(w, 60);
    sim.run(5);
    w.slowmo(0.3, 3);
    sim.run(3);
    w.hitstop = 8;
    for (let i = 0; i < 14; i++) {
      sim.frame();
      expect(w.timeScale).toBeCloseTo(0.3, 5);
    }
  });

  it('타이밍 링: 앞 공격이 끝나 다음 링이 주인공이 될 때 크기가 한 프레임에 튀지 않는다', () => {
    const w = soloWorld();
    const a = w.spawn('ronin', { x: -0.6, z: 2.2 }, Math.PI);
    const b = w.spawn('ronin', { x: 0.9, z: 2.4 }, Math.PI);
    for (const e of [a, b]) {
      e.brain!.aware = false;
      e.brain!.cooldown = 1e9;
    }
    const sim = new Sim(w, 60);
    const rings = new TimingRings();
    const cam = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 100);
    cam.position.set(0, 2, -5);
    cam.lookAt(0, 1, 2);
    cam.updateMatrixWorld();
    startEnemyAttack(w, a, getMove('ro_cut1'));
    let last = 0;
    let worst = 0;
    for (let i = 0; i < 90; i++) {
      if (i === 14) startEnemyAttack(w, b, getMove('ro_cut1'));
      sim.frame();
      rings.update(w, cam, 360, (id) => sim.view(w.get(id)!).char.root.position, 1 / 60);
      const m = (rings as unknown as { items: Map<number, { mesh: THREE.Mesh; used: boolean }> }).items.get(b.id);
      const size = m?.used ? m.mesh.scale.x : 0;
      if (last > 0 && size > 0) worst = Math.max(worst, Math.abs(size - last));
      last = size;
    }
    expect(worst).toBeGreaterThan(0);
    expect(worst).toBeLessThan(0.1);
  });

  it('망토: 30·60·144Hz에서 발산하지 않고, 멈추면 다시 늘어진다', () => {
    for (const hz of [30, 60, 144]) {
      const w = soloWorld();
      const sim = new Sim(w, hz);
      sim.move = { x: 0, z: 1 };
      sim.run(hz);
      const cape = (sim.view(w.player).char as unknown as { cape: { ang: Float64Array } }).cape;
      const run = cape.ang[0];
      expect(run, `${hz} 달리기`).toBeGreaterThan(0.4);
      sim.move = { x: 0, z: 0 };
      sim.run(hz * 2);
      expect(cape.ang[0], `${hz} 정지`).toBeLessThan(0.25);
      for (const a of cape.ang) expect(Number.isFinite(a)).toBe(true);
    }
  });

  it('연격: 칼이 닿는 순간 앞발은 이미 벌려 디딘 자리에 있다 (발을 모은 채 베지 않는다)', () => {
    const { w, e } = duelWorld('dummy', 2.2);
    e.hp = e.maxHp = 9999;
    e.maxPosture = 9999;
    const sim = new Sim(w, 60);
    sim.run(10);
    const gaps: number[] = [];
    let last = '';
    for (let i = 0; i < 90; i++) {
      if (i % 9 === 0 && i < 50) sim.tap('slash');
      else sim.frame();
      const a = w.player.act;
      if (a.kind === 'attack' && a.move && a.t >= a.move.startup && a.move.id !== last && a.move.id !== 'r_s4') {
        last = a.move.id;
        const p = sim.view(w.player).anim.pose;
        gaps.push(p.footL.z - p.footR.z);
      }
    }
    expect(gaps.length).toBeGreaterThanOrEqual(3);
    for (const g of gaps) expect(g, gaps.map((x) => x.toFixed(2)).join()).toBeGreaterThan(0.25);
  });
});

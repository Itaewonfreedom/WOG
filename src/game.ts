import * as THREE from 'three';
import { World } from './core/world';
import { WaveDirector } from './core/waves';
import { applyDifficulty } from './core/difficulty';
import type { Fighter } from './core/fighter';
import type { ArchetypeId, CombatEvent, FinisherKind, Projectile } from './core/types';
import { T } from './core/tuning';
import { drawInfo } from './core/bow';
import { MOVES } from './core/moves';
import { FINISHER_TL, ISSEN_TL, releaseTicks } from './core/timeline';
import { emptyInput } from './core/input';
import { startEnemyAttack } from './core/ai';
import { createEnvironment, type Environment } from './render/environment';
import { CharacterView, type CharKind } from './render/character';
import { ticksToContact } from './core/telegraph';
import { paint } from './render/sculpt';
import { box, toonMat } from './render/voxel';
import { Animator, actionTime } from './render/anim';
import type { Landing } from './render/feet';
import { trailSpec, type TrailSpec } from './render/trail-spec';
import { CameraRig } from './render/camera';
import { PixelPipeline } from './render/pixel';
import { TimingRings } from './render/timing-ring';
import { Decals, makeGlintTexture, Puffs, Rings, Sparks, SwordTrail } from './render/fx';
import { InputDevices } from './input/devices';
import { TouchControls } from './input/touch';
import { Sfx, type SfxHandle, type SfxName } from './audio/sfx';
import { Hud } from './ui/hud';
import { DEFAULT_SETTINGS, Menus, type Settings } from './ui/menus';

interface View {
  f: Fighter;
  char: CharacterView;
  anim: Animator;
  trail: SwordTrail;
  trailL: SwordTrail | null;
  flash: number;
  lastFlash: number;
  flashColor: number;
  /** 1 solid … see-through when blocking the camera. */
  fade: number;
}

type State = 'title' | 'play' | 'pause' | 'result';

/** An effect tied to a point on a fighter's action timeline (cancelled if that action ends early). */
interface ActionCue {
  id: number;
  serial: number;
  t: number;
  fire: () => void;
}

/** Who a running cinematic shot is following. */
interface CineSubjects {
  a: number;
  b: number;
  kind: 'finisher' | 'issen';
  serial: number;
  fk?: FinisherKind;
}

const _root = new THREE.Vector3();
const _ringAt = new THREE.Vector3();
const _base = new THREE.Vector3();
const _tip = new THREE.Vector3();
const _trail: TrailSpec = { active: false, key: 0, color: 0, intensity: 1, maxSpeed: 45 };
const _focus = new THREE.Vector3();

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly pixel: PixelPipeline;
  private readonly scene = new THREE.Scene();
  private env: Environment;
  private readonly cam: CameraRig;
  private readonly devices: InputDevices;
  private readonly sfx = new Sfx();
  private readonly hud: Hud;
  private readonly menus: Menus;
  private world: World;
  private readonly views = new Map<number, View>();
  private readonly arrowMeshes = new Map<number, THREE.Object3D>();
  private readonly sparks = new Sparks();
  private readonly embers = new Puffs(700, true);
  private readonly mist = new Puffs(900, false);
  private readonly rings = new Rings();
  private readonly timing = new TimingRings();
  private readonly starMeshes: THREE.Sprite[] = [];
  private starNext = 0;
  private readonly decals = new Decals();
  private readonly glintTex = makeGlintTexture();
  private state: State = 'title';
  private mode: 'campaign' | 'practice' = 'campaign';
  private settings: Settings;
  private last = performance.now();
  private time = 0;
  private resultTimer = -1;
  private resultWin = false;
  /** Defeats in a row in this run (offers an easier try). */
  private falls = 0;
  /** The first blow of the first act is shown in slow motion until the player answers it. */
  private coached = false;
  private helpTimer = 30;
  /** Effects scheduled on simulation timelines (pause / slow-mo / restart safe). */
  private readonly cues: ActionCue[] = [];
  private cineSubjects: CineSubjects | null = null;
  /** Whooshes started at a blow's release: cut short if the attacker is interrupted before contact. */
  private readonly whooshes: { id: number; serial: number; contactTick: number; h: SfxHandle }[] = [];
  /** Combat events waiting for the displayed moment to reach the tick they happened on. */
  private readonly eventQueue: { ev: CombatEvent; tick: number }[] = [];
  private clockWorld: World | null = null;
  private lastClock = 0;
  /** Contextual one-time lessons, shown the first time a situation comes up. */
  private readonly lessons = new Set<string>();
  /** Automation: freeze the simulation but keep animating / rendering. */
  debugHold = false;
  debugCam: { pos: THREE.Vector3; look: THREE.Vector3; fov?: number } | null = null;
  private readonly clickHint: HTMLElement;
  private readonly touch: TouchControls;

  constructor(container: HTMLElement) {
    this.settings = loadSettings();
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    this.pixel = new PixelPipeline(this.renderer);
    container.appendChild(this.renderer.domElement);
    this.env = createEnvironment(this.scene, this.renderer, { arenaRadius: T.arenaRadius, quality: this.settings.quality });
    this.envQuality = this.settings.quality;
    this.cam = new CameraRig(1);
    this.scene.add(this.sparks.mesh, this.embers.points, this.mist.points, this.rings.group, this.decals.mesh, this.timing.group);
    const starTex = paint(9, 9, (x, y) => (Math.abs(x - 4) + Math.abs(y - 4) < 2 || x === 4 || y === 4 ? 0xffffff : 0x000000));
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex, color: 0xfff0cc, blending: THREE.AdditiveBlending, depthTest: false, transparent: true }));
      sp.visible = false;
      sp.renderOrder = 40;
      this.starMeshes.push(sp);
      this.scene.add(sp);
    }
    this.devices = new InputDevices(this.renderer.domElement);
    this.touch = new TouchControls(document.body, () => {
      this.devices.lastDevice = 'touch';
      this.hud.setHelpVisible(false);
    });
    this.devices.touch = this.touch;
    this.touch.onPause = () => (this.devices.pausePressed.v = true);
    // Leaving the tab / app mid-fight pauses it.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.pause();
    });
    this.hud = new Hud(document.body);
    this.clickHint = document.createElement('div');
    this.clickHint.className = 'click-hint';
    this.clickHint.textContent = '화면을 클릭하면 마우스로 카메라를 돌릴 수 있습니다 · H: 조작 도움말 · Esc: 일시정지';
    document.body.appendChild(this.clickHint);
    this.menus = new Menus(document.body, {
      start: (m) => this.start(m),
      resume: () => this.resume(),
      restart: () => {
        this.falls = 0;
        this.start(this.mode);
      },
      retry: () => this.start(this.mode, Math.max(0, this.world.waves?.index ?? 0)),
      title: () => this.toTitle(),
      settingsChanged: (s) => this.applySettings(s),
      spawn: (id) => this.practiceSpawn(id),
      clearEnemies: () => this.practiceClear(),
      toggleInvincible: () => {
        this.world.settings.invincible = !this.world.settings.invincible;
        return this.world.settings.invincible;
      },
      click: () => {
        this.sfx.unlock();
        this.sfx.play('uiSelect');
      },
    }, this.settings);
    window.addEventListener('keydown', (e) => {
      this.sfx.unlock();
      if (e.code === 'KeyH' || e.code === 'F1') {
        e.preventDefault();
        this.hud.toggleHelp();
      }
    });
    window.addEventListener('pointerdown', () => this.sfx.unlock());
    window.addEventListener('resize', () => this.resize());
    this.resize();
    this.world = this.makeTitleWorld();
    this.applySettings(this.settings);
    this.hud.setHelpVisible(false);
    requestAnimationFrame(this.loop);
    // Debug / automation hook.
    (window as unknown as { __game: Game; __wog: unknown }).__game = this;
    (window as unknown as { __wog: unknown }).__wog = { MOVES, T, emptyInput, startEnemyAttack };
  }

  // ── Lifecycle ───────────────────────────────────────────────────────────
  private makeTitleWorld(): World {
    const w = new World(99);
    w.mode = 'intermission';
    w.player.pos = { x: -2.6, z: 0 };
    w.player.yaw = Math.PI / 2;
    w.player.set('standoff', Infinity);
    const r = w.spawn('ronin', { x: 2.6, z: 0 }, -Math.PI / 2);
    r.brain!.aware = false;
    this.resetViews();
    return w;
  }

  private resetViews(): void {
    for (const v of this.views.values()) this.removeView(v);
    this.views.clear();
    for (const m of this.arrowMeshes.values()) this.scene.remove(m);
    this.arrowMeshes.clear();
    this.hud.clear();
    this.cues.length = 0;
    this.whooshes.length = 0;
    this.eventQueue.length = 0;
    this.cineSubjects = null;
    this.focusId = null;
    this.timing.clear();
  }

  start(mode: 'campaign' | 'practice', fromAct = 0): void {
    this.sfx.unlock();
    this.mode = mode;
    this.resetViews();
    this.decals.clear();
    const w = new World(Math.floor(Math.random() * 1e9));
    w.player.pos = { x: 0, z: -7 };
    w.player.yaw = 0;
    this.world = w;
    this.applySettings(this.settings);
    if (mode === 'campaign') {
      w.waves = new WaveDirector();
      w.waves.start(w, fromAct);
    } else {
      const d = w.spawn('dummy', { x: 0, z: -3.5 }, Math.PI);
      d.brain!.aware = false;
      this.hud.showWave('수련장', '왼쪽 버튼으로 적을 불러내 연습하라', 3);
    }
    this.cam.reset(0, V3(w.player.pos.x, 0, w.player.pos.z));
    this.state = 'play';
    this.resultTimer = -1;
    this.menus.hide();
    this.menus.showPractice(mode === 'practice');
    if (mode === 'practice') this.falls = 0;
    this.devices.capture();
    this.hud.renderHelp(false);
    this.hud.setHelpVisible(true);
    this.helpTimer = mode === 'practice' ? 30 : 9;
    this.sfx.startAmbience();
    this.hud.showTip('타이밍 링', '적이 공격하면 링이 조여든다. <b>안쪽 원에 닿는 순간</b> 방패를 올리면 튕겨낸다. 계속 들고 있어도 막는다.', 8);
  }

  private resume(): void {
    this.state = 'play';
    this.menus.hide();
  }

  private toTitle(): void {
    this.state = 'title';
    this.falls = 0;
    this.cam.endCinematic();
    this.world = this.makeTitleWorld();
    this.menus.showTitle();
    this.menus.showPractice(false);
    this.hud.setHelpVisible(false);
    this.devices.releasePointer();
  }

  private pause(): void {
    if (this.state !== 'play') return;
    this.state = 'pause';
    this.menus.showPause();
    this.devices.releasePointer();
  }

  private applySettings(s: Settings): void {
    this.settings = { ...s };
    saveSettings(s);
    const w = this.world;
    applyDifficulty(w, s.difficulty);
    document.body.classList.toggle('kurosawa', s.kurosawa);
    this.cam.sensitivity = 0.0024 * s.sensitivity;
    this.sfx.setMasterVolume(s.volume);
    this.decals.mesh.visible = s.blood;
    if (this.envQuality !== s.quality) {
      this.env.dispose();
      this.env = createEnvironment(this.scene, this.renderer, { arenaRadius: T.arenaRadius, quality: s.quality });
      this.envQuality = s.quality;
      this.resize();
    }
    this.envQuality = s.quality;
  }
  private envQuality: 'low' | 'high' = DEFAULT_SETTINGS.quality;

  private practiceSpawn(id: ArchetypeId): void {
    if (this.mode !== 'practice') return;
    const p = this.world.player;
    const a = p.yaw + (Math.random() - 0.5) * 1.2;
    const pos = { x: p.pos.x + Math.sin(a) * 7, z: p.pos.z + Math.cos(a) * 7 };
    const l = Math.hypot(pos.x, pos.z);
    if (l > T.arenaRadius - 2) {
      pos.x *= (T.arenaRadius - 2) / l;
      pos.z *= (T.arenaRadius - 2) / l;
    }
    const e = this.world.spawn(id, pos);
    if (id === 'dummy') e.brain!.aware = false;
    this.world.emit({ type: 'text', text: e.arch!.name, sub: e.arch!.tip, style: 'info', id: e.id });
  }

  private practiceClear(): void {
    for (const e of this.world.enemies()) e.hp = 0;
    this.world.removeCorpses();
  }

  private resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // 도트 3D: fine dots on "high", chunkier (and cheaper) on "low".
    // Portrait screens get more rows, so a fighter is drawn with as many dots as on a wide one.
    const tall = Math.max(1, Math.min(1.7, (h / w) * 0.8));
    this.pixel.resize(w, h, (this.envQuality === 'high' ? 360 : 240) * tall);
    this.cam.camera.aspect = this.pixel.width / this.pixel.height;
    this.cam.camera.updateProjectionMatrix();
    this.embers.setViewportHeight(this.pixel.height);
    this.mist.setViewportHeight(this.pixel.height);
  }

  // ── Frame ────────────────────────────────────────────────────────────────
  private readonly loop = (now: number): void => {
    requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.time += dt;
    this.frame(dt);
  };

  /** One rendered frame (also callable from automation with a fixed dt). */
  frame(dt: number): void {
    let w = this.world;
    if (this.devices.pausePressed.v) {
      this.devices.pausePressed.v = false;
      if (this.state === 'play') this.pause();
      else if (this.state === 'pause') this.resume();
    }
    const { frame, lookDX, lookDY } = this.devices.sample(this.cam.yaw, dt);
    if (this.devices.menu) {
      const wasOpen = this.menus.anyOpen;
      if (this.menus.anyOpen) this.menus.nav(this.devices.menu);
      this.devices.menu = null;
      // The button that worked the menu is not also a dodge or a cut, and the world may be a new one.
      if (this.world !== w || wasOpen) {
        frame.pressed = {};
        frame.held = {};
        frame.released = {};
        w = this.world;
      }
    }
    if (this.hud.device !== this.devices.lastDevice) {
      this.hud.device = this.devices.lastDevice;
      this.hud.renderHelp();
    }
    const aimO = V3();
    const aimD = V3();
    this.cam.aimRay(aimO, aimD);
    frame.aimOrigin = { x: aimO.x, y: aimO.y, z: aimO.z };
    frame.aimDir = { x: aimD.x, y: aimD.y, z: aimD.z };

    if (this.state === 'play' && !this.debugHold) {
      this.cam.look2(lookDX, lookDY);
      this.coachFirstBlow(w, frame.pressed.guard === true || frame.held.guard === true);
      w.update(dt, frame);
      if (this.helpTimer > 0) {
        // The control sheet leaves as soon as the fight begins (H brings it back).
        const near = w.mode !== 'standoff' && w.enemies().some((e) => e.alive && e.arch?.id !== 'dummy' && e.distTo(w.player) < 6);
        this.helpTimer = near ? 0 : this.helpTimer - dt;
        if (this.helpTimer <= 0) this.hud.setHelpVisible(false);
      }
    } else if (this.state === 'title') {
      w.update(dt, { ...frame, pressed: {}, released: {}, held: {} });
    }

    // Presentation events (sound, sparks, shake, reactions, camera) play when the displayed moment
    // reaches the tick they happened on — the same moment the poses show it (≤ 1 tick later).
    for (const e of w.drainTimedEvents()) this.eventQueue.push(e);
    const shown = w.displayTick + 1e-6;
    while (this.eventQueue.length && this.eventQueue[0].tick <= shown) {
      const e = this.eventQueue.shift()!;
      this.onEvent(e.ev, e.tick);
    }

    if (this.resultTimer > 0 && (this.resultTimer -= dt) <= 0) {
      this.state = 'result';
      this.falls = this.resultWin ? 0 : this.falls + 1;
      this.menus.showResult(this.resultWin, w.stats, w.lastBlow, this.falls);
      this.devices.releasePointer();
    }

    // Presentation time follows the simulation clock exactly (includes the ticks that ran before a
    // hit-stop started this frame, nothing while frozen or paused, scaled in slow-mo).
    const clock = w.simClock;
    const simDt = this.debugHold ? dt : this.clockWorld === w ? Math.max(0, Math.min(0.1, clock - this.lastClock)) : 0;
    this.clockWorld = w;
    this.lastClock = clock;
    this.syncViews(simDt, dt);
    this.runCues();
    this.syncProjectiles();
    this.sparks.update(simDt);
    this.embers.update(simDt);
    this.mist.update(simDt);
    this.rings.update(simDt, this.cam.camera);
    for (const sp of this.starMeshes) {
      if (!sp.visible) continue;
      sp.userData.life -= dt;
      sp.visible = sp.userData.life > 0;
      sp.scale.setScalar(sp.userData.size * (0.45 + (sp.userData.life / 0.07) * 0.75));
    }
    this.decals.update(simDt);

    // Environment
    const pv = this.views.get(w.player.id);
    const focus = pv ? pv.char.root.position.clone() : V3();
    const benders = [...this.views.values()].slice(0, 8).map((v) => v.char.root.position);
    this.env.update(this.time, dt * Math.max(0.25, w.timeScale), focus, benders, this.cam.camera.position);

    // Camera
    if (this.state === 'title') this.titleCamera(dt);
    else {
      const lock = w.get(w.ps.lockTarget);
      const lockPos = lock && lock.targetable ? this.views.get(lock.id)?.char.root.position ?? null : null;
      const crowd = w.liveEnemies().filter((e) => e.distTo(w.player) < 9).length;
      const mv = frame.move.x || frame.move.z ? V3(frame.move.x, 0, frame.move.z) : null;
      const threat = this.duelFocus();
      // Tall and small screens show less to the sides: the enemies wait closer together there.
      w.settings.fan = 0.95 + 1.45 * Math.max(0, Math.min(1, (this.cam.camera.aspect - 0.5) / 0.9));
      if (w.mode === 'standoff') {
        const leader = w.get(w.standoff.leaderId);
        if (leader && pv) this.cam.cinematic(focus, this.views.get(leader.id)?.char.root.position ?? focus, 'standoff', 0.2);
      }
      this.trackCinematic();
      this.cam.update(this.state === 'pause' ? 0 : dt, focus, { aiming: w.player.is('aim'), lockTarget: lockPos, crowd, moveDir: mv, slowmo: w.timeScale < 0.9, threat });
    }
    if (this.debugCam) {
      const c = this.cam.camera;
      c.position.copy(this.debugCam.pos);
      c.lookAt(this.debugCam.look);
      c.fov = this.debugCam.fov ?? 45;
      c.updateProjectionMatrix();
    }
    document.body.classList.toggle('cine', this.cam.inCinematic || w.mode === 'standoff');
    document.body.classList.toggle('title', this.state === 'title');
    this.touch.setVisible(this.state === 'play');
    this.clickHint.style.display = this.state === 'play' && !this.devices.locked && this.devices.lastDevice === 'kbm' && !this.touch.active ? '' : 'none';

    // Audio state
    this.sfx.setTimeScale(w.timeScale);
    const ps = w.ps;
    this.sfx.setDrawTension(w.player.is('aim') && ps.draw > 0 ? drawInfo(ps.draw, ps.arrowType).amount : null);

    // Timing rings are placed with this frame's camera (rings of unseen attackers sit at the screen edge).
    this.cam.camera.updateMatrixWorld();
    this.timing.update(w, this.cam.camera, this.pixel.height, (id) => {
      const v = this.views.get(id);
      // A leaping attacker takes the ring along.
      return v ? _ringAt.copy(v.char.root.position).setY(Math.max(0, v.anim.pose.pelvis.y - 1) * v.char.root.scale.y) : null;
    }, dt);
    if (this.state !== 'title') this.hud.update(w, this.cam.camera, window.innerWidth, window.innerHeight, dt, (id) => this.timing.active(id));
    this.pixel.render(this.scene, this.cam.camera);
  }

  /**
   * The enemy the unlocked camera frames the duel around: the current one for as long as it stays
   * reasonable (no flip-flopping between enemies at similar distances), else the nearest.
   * (Attackers outside the view are announced by their timing ring at the screen edge instead of
   * by swinging the camera — the heading under the player's thumb stays put.)
   */
  private duelFocus(): THREE.Vector3 | null {
    const w = this.world;
    const p = w.player;
    let nearest: Fighter | null = null;
    let nearD = 9;
    for (const e of w.liveEnemies()) {
      if (!e.targetable || e.arch?.id === 'dummy') continue;
      const d = e.distTo(p);
      if (d < nearD) {
        nearD = d;
        nearest = e;
      }
    }
    const cur = this.focusId !== null ? w.get(this.focusId) : null;
    const curOk = !!cur && cur.alive && cur.targetable && cur.distTo(p) < 10;
    const pick = curOk && (!nearest || cur!.distTo(p) < nearD + 2.5) ? cur! : nearest;
    this.focusId = pick ? pick.id : null;
    return pick ? this.views.get(pick.id)?.char.root.position ?? null : null;
  }
  private focusId: number | null = null;

  private titleCamera(dt: number): void {
    const t = this.time * 0.05;
    const c = this.cam.camera;
    c.position.set(Math.sin(t) * 1.5 + 0.5, 1.25, -7.5 + Math.cos(t) * 0.5);
    c.lookAt(0, 1.2, 0);
    c.fov = 40;
    c.updateProjectionMatrix();
    void dt;
  }

  // ── Views ────────────────────────────────────────────────────────────────
  private viewFor(f: Fighter): View {
    let v = this.views.get(f.id);
    if (v) return v;
    const kind: CharKind = f.isPlayer ? 'player' : (f.arch!.id as CharKind);
    const char = new CharacterView(kind, this.glintTex);
    const trail = new SwordTrail(f.isPlayer ? 0xfff0d0 : 0xd8d8d8);
    const trailL = kind === 'duelist' ? new SwordTrail(0xd8d8d8) : null;
    this.scene.add(char.root, trail.mesh);
    if (trailL) this.scene.add(trailL.mesh);
    v = { f, char, anim: new Animator(kind), trail, trailL, flash: 0, lastFlash: 0, flashColor: 0xffffff, fade: 1 };
    this.views.set(f.id, v);
    return v;
  }

  private removeView(v: View): void {
    this.scene.remove(v.char.root, v.trail.mesh);
    v.char.dispose();
    v.trail.dispose();
    if (v.trailL) {
      this.scene.remove(v.trailL.mesh);
      v.trailL.dispose();
    }
  }

  private syncViews(simDt: number, dt: number): void {
    const w = this.world;
    const alpha = w.alpha;
    const alive = new Set<number>();
    for (const f of w.fighters) {
      alive.add(f.id);
      const v = this.viewFor(f);
      const x = f.prevPos.x + (f.pos.x - f.prevPos.x) * alpha;
      const z = f.prevPos.z + (f.pos.z - f.prevPos.z) * alpha;
      let dy = f.yaw - f.prevYaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      const yaw = v.anim.drawYaw(f.prevYaw + dy * alpha, Math.max(simDt, dt * 0.5), !f.is('free', 'guard', 'aim', 'dodge'));
      const pose = v.anim.update(f, w, alpha, simDt, _root.set(x, 0, z), yaw);
      v.char.root.position.set(x, 0, z);
      v.char.root.rotation.y = yaw + pose.bodyYaw;
      v.char.root.scale.setScalar(f.size);
      v.char.applyPose(pose, f.speed, simDt);
      if (f.phase === 2) v.char.shatterArmor();
      v.char.setHealth(f.isPlayer && f.alive ? 1 : f.hp / f.maxHp);
      // Hit flash
      // One short blink per blow — the body shows the rest.
      if (f.hitFlash > v.lastFlash) v.flash = 1;
      v.lastFlash = f.hitFlash;
      v.flash = Math.max(0, v.flash - dt * 20);
      const broken = f.is('broken');
      const parry = !f.isPlayer && f.is('guard') && f.act.value === 1;
      if (broken) v.char.setFlash(0.25 + Math.sin(this.time * 14) * 0.15, 0xff2200);
      else if (parry && v.flash < 0.2) v.char.setFlash(0.14 + Math.sin(this.time * 9) * 0.08, 0x7fc4ff);
      else v.char.setFlash(v.flash * 0.2, v.flashColor);
      // The kunai: the short blade stands in for it until it flies.
      const throwing = f.is('attack') && f.act.move?.id === 'du_kunai';
      v.char.weapon.scale.setScalar(throwing ? (f.act.t < f.act.move!.startup ? 0.42 : 0.001) : 1);
      v.char.setFade(this.seeThrough(f, v, dt));
      v.char.setGlint(f.glint?.color ?? null, f.glint ? f.glint.t + alpha : 0);
      // Fire
      if (f.burning > 0 && simDt > 0 && Math.random() < 0.7) {
        this.embers.emit(V3(x, 0.4 + Math.random() * 1.2, z), 2, { color: Math.random() < 0.5 ? 0xff7a1a : 0xffc04a, speed: 0.6, size: 0.09, life: 0.6, gravity: -2, up: 1, jitter: 0.5 });
      }
      this.updateTrail(v, f, simDt);
      // Footsteps and dust come from actual foot landings.
      for (const l of v.anim.landings) this.onLanding(f, l);
    }
    for (const [id, v] of this.views) {
      if (!alive.has(id)) {
        this.removeView(v);
        this.views.delete(id);
      }
    }
  }

  /** Trail windows come from the same timelines as the damage and the poses (core/timeline.ts). */
  private updateTrail(v: View, f: Fighter, dt: number): void {
    const sp = trailSpec(f, this.world, v.anim, _trail);
    v.trail.setColor(sp.color, sp.intensity);
    v.char.bladeWorld(_base, _tip);
    v.trail.update(_base, _tip, sp.active, dt, sp.key, sp.maxSpeed);
    if (v.trailL) {
      v.char.bladeWorld(_base, _tip, true);
      v.trailL.setColor(sp.color, sp.intensity);
      v.trailL.update(_base, _tip, sp.active, dt, sp.key, sp.maxSpeed);
    }
  }

  /** Enemies standing between the camera and the ranger turn see-through. */
  private seeThrough(f: Fighter, v: View, dt: number): number {
    let goal = 1;
    const pv = this.views.get(this.world.player.id);
    const pact = this.world.player.act;
    const shot = this.cam.inCinematic;
    // In a staged shot only the two people it is about stay solid.
    if (!f.isPlayer && pv && this.state === 'play' && !(shot && f.id === pact.targetId)) {
      const cam = this.cam.camera.position;
      const p = _focus.copy(pv.char.root.position);
      const other = shot && pact.targetId !== undefined ? this.views.get(pact.targetId) : undefined;
      if (other) p.lerp(other.char.root.position, 0.5);
      const e = v.char.root.position;
      const ax = p.x - cam.x;
      const az = p.z - cam.z;
      const L = Math.hypot(ax, az) || 1;
      const along = ((e.x - cam.x) * ax + (e.z - cam.z) * az) / L;
      const side = Math.abs((e.x - cam.x) * az - (e.z - cam.z) * ax) / L;
      if (along > -0.3 && along < L - 0.55 && side < (shot ? 1.3 : 0.75) + 0.5 * (1 - along / L)) goal = shot ? 0.15 : f.is('attack') ? 0.6 : 0.3;
    }
    v.fade += Math.max(-dt * (shot ? 14 : 6), Math.min(dt * 6, goal - v.fade));
    return v.fade;
  }

  private onLanding(f: Fighter, l: Landing): void {
    if (f.isPlayer) this.play('footstep', undefined, 0.25 + 0.5 * l.strength, 0.9 + Math.random() * 0.2);
    else if (l.strength > 0.6) this.play('footstep', l.pos, 0.3 * l.strength, 0.8 + Math.random() * 0.2);
    // Running feet flick up blades of grass.
    if (l.strength > 0.45) this.mist.emit(_focus.copy(l.pos).setY(0.05), 2, { color: Math.random() < 0.5 ? 0x93a85c : 0x5c7f42, speed: 1.3, size: 0.045, life: 0.45, gravity: 6, up: 1.2 });
    // A hard plant (stomp, dodge landing) kicks up a little dust — only where a foot actually landed.
    if (l.strength > 0.7) this.embers.emit(_focus.copy(l.pos).setY(0.04), 5, { color: 0xb8a878, speed: 0.7, size: 0.06, life: 0.3, up: 0.5, grow: 0.12, alpha: 0.8 });
  }

  /** Fire effects that were scheduled on a fighter's action timeline. */
  private runCues(): void {
    for (let i = this.whooshes.length - 1; i >= 0; i--) {
      const s = this.whooshes[i];
      const f = this.world.get(s.id);
      // Interrupted before its contact tick (the new action started earlier): the blow never came.
      if (!f || (f.serial !== s.serial && this.world.tick - f.act.t < s.contactTick)) s.h.stop();
      if (!f || f.serial !== s.serial || this.world.tick >= s.contactTick) this.whooshes.splice(i, 1);
    }
    for (let i = this.cues.length - 1; i >= 0; i--) {
      const c = this.cues[i];
      const f = this.world.get(c.id);
      if (!f || f.serial !== c.serial) {
        this.cues.splice(i, 1);
        continue;
      }
      if (actionTime(f, this.world) >= c.t) {
        this.cues.splice(i, 1);
        c.fire();
      }
    }
  }

  /** Keep finisher / issen shots on the live fighters and the contact point; hand back when done. */
  private trackCinematic(): void {
    const cs = this.cineSubjects;
    if (!cs) return;
    const w = this.world;
    const pa = w.get(cs.a);
    const pb = w.get(cs.b);
    const va = pa ? this.views.get(pa.id) : undefined;
    const vb = pb ? this.views.get(pb.id) : undefined;
    // Only steer a shot this tracker owns.
    const owns = this.cam.style === (cs.kind === 'issen' ? 'issen' : cs.fk === 'flow' ? 'flow' : 'finisher');
    if (!owns) {
      this.cineSubjects = null;
      return;
    }
    if (!pa || !pb || !va || !vb || !this.cam.inCinematic) {
      // A subject vanished (e.g. corpses cleared): hand the camera back instead of filming air.
      if (this.cam.inCinematic) this.cam.releaseCinematic();
      this.cineSubjects = null;
      return;
    }
    let weight = 0;
    let over = false;
    let progress: number | null = null;
    if (cs.kind === 'finisher') {
      over = pa.serial !== cs.serial;
      const tl = cs.fk === 'slash' || cs.fk === 'thrust' || cs.fk === 'flow' ? FINISHER_TL[cs.fk] : null;
      if (tl && !over) {
        const t = actionTime(pa, w);
        weight = smooth01((t - (tl.release - 8)) / 8) * (1 - smooth01((t - tl.holdEnd) / 10));
        progress = t / tl.dur;
      }
    } else {
      // Issen: hold on the victim until the cut has registered and it is going down.
      const vt = pb.act.kind === 'finished' ? actionTime(pb, w) : Infinity;
      const end = ISSEN_TL.victimFreeze + 12;
      over = pa.serial !== cs.serial && vt >= end;
      weight = Number.isFinite(vt) ? smooth01((vt - ISSEN_TL.victimFreeze + 6) / 6) * 0.7 : 0;
      progress = Number.isFinite(vt) ? Math.min(1, vt / end) : 1;
    }
    if (over) {
      this.cam.releaseCinematic();
      this.cineSubjects = null;
      return;
    }
    _focus.copy(vb.char.root.position).setY(1.15 * pb.size);
    this.cam.track(va.char.root.position, vb.char.root.position, _focus, weight, progress);
  }

  private syncProjectiles(): void {
    const w = this.world;
    const alive = new Set<number>();
    for (const pr of w.projectiles) {
      alive.add(pr.id);
      let m = this.arrowMeshes.get(pr.id);
      if (!m) {
        m = makeArrowMesh(pr);
        this.scene.add(m);
        this.arrowMeshes.set(pr.id, m);
      }
      if (pr.stuck && pr.stuckTo !== undefined && pr.stuckOffset) {
        const f = w.get(pr.stuckTo);
        const v = f ? this.views.get(f.id) : undefined;
        if (!f || !v) {
          m.visible = false;
          continue;
        }
        const o = pr.stuckOffset;
        const root = v.char.root;
        const yaw = root.rotation.y;
        const c = Math.cos(yaw);
        const s = Math.sin(yaw);
        // Dead bodies lie down; keep arrows near the ground.
        const y = f.alive ? o.y : Math.min(o.y, 0.35);
        m.position.set(root.position.x + o.x * c + o.z * s, y, root.position.z - o.x * s + o.z * c);
        m.rotation.set(0, yaw + o.yaw, 0);
        m.rotateX(0.25);
      } else if (!pr.stuck) {
        const a = w.alpha;
        m.position.set(pr.prevPos.x + (pr.pos.x - pr.prevPos.x) * a, pr.prevPos.y + (pr.pos.y - pr.prevPos.y) * a, pr.prevPos.z + (pr.pos.z - pr.prevPos.z) * a);
        const d = V3(pr.vel.x, pr.vel.y, pr.vel.z).normalize();
        m.quaternion.setFromUnitVectors(V3(0, 0, 1), d);
        if (pr.arrowType === 'fire' && Math.random() < 0.8) this.embers.emit(m.position, 1, { color: 0xff8a2a, speed: 0.3, size: 0.08, life: 0.35, gravity: -1 });
      } else {
        m.position.set(pr.pos.x, pr.pos.y, pr.pos.z);
      }
      m.visible = true;
    }
    for (const [id, m] of this.arrowMeshes) {
      if (!alive.has(id)) {
        this.scene.remove(m);
        this.arrowMeshes.delete(id);
      }
    }
  }

  // ── Events → FX / audio / camera / HUD ──────────────────────────────────
  private at(id: number | undefined, y = 1.2): THREE.Vector3 {
    const v = id !== undefined ? this.views.get(id) : undefined;
    return v ? v.char.root.position.clone().setY(y) : V3(0, y, 0);
  }

  private play(name: SfxName, pos?: THREE.Vector3, volume = 1, pitch = 1): SfxHandle | null {
    if (!pos) return this.sfx.play(name, { volume, pitch });
    const cam = this.cam.camera;
    const rel = pos.clone().sub(cam.position);
    const d = rel.length();
    const right = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const pan = Math.max(-1, Math.min(1, rel.dot(right) / Math.max(1, d))) * 0.8;
    return this.sfx.play(name, { volume: volume / (1 + Math.max(0, d - 4) / 9), pan, pitch });
  }

  /** Directional hit reaction: push direction and the blade's sweep, in the target's frame. */
  private reactHit(attackerId: number, targetId: number, type: 'slash' | 'thrust' | 'blunt', heavy: boolean, graze = false): void {
    const w = this.world;
    const tgt = w.get(targetId);
    const att = w.get(attackerId);
    const tv = tgt ? this.views.get(tgt.id) : undefined;
    if (!tgt || !att || !tv) return;
    const dx = tgt.pos.x - att.pos.x;
    const dz = tgt.pos.z - att.pos.z;
    const l = Math.hypot(dx, dz) || 1;
    const c = Math.cos(tgt.yaw);
    const s = Math.sin(tgt.yaw);
    let lat = 0;
    let vert = 0;
    const m = att.act.kind === 'gale' ? MOVES.r_gale : att.act.kind === 'attack' ? att.act.move : undefined;
    const av = this.views.get(att.id);
    if (m && av) {
      const sg = av.anim.sweepSign(m);
      vert = av.anim.liftSign(m);
      const wx = Math.cos(att.yaw) * sg;
      const wz = -Math.sin(att.yaw) * sg;
      lat = wx * c - wz * s;
    }
    if (this.settings.blood && !graze) tv.char.bloody(Math.sign(dx * c - dz * s) || (Math.random() < 0.5 ? -1 : 1), heavy ? 7 : 4);
    tv.anim.onHit(tgt, (dx * c - dz * s) / l, (dx * s + dz * c) / l, lat, type, heavy, vert);
  }

  /** A cross of light for three frames where the blade bites. */
  private star(at: THREE.Vector3, size: number): void {
    const m = this.starMeshes[(this.starNext = (this.starNext + 1) % this.starMeshes.length)];
    m.userData.life = 0.07;
    m.userData.size = size;
    m.position.copy(at);
    m.material.rotation = Math.random() * Math.PI;
    m.visible = true;
  }

  private blood(at: THREE.Vector3, n: number, dir?: THREE.Vector3, big = false): void {
    if (!this.settings.blood) {
      this.embers.emit(at, Math.ceil(n / 2), { color: 0xfff0d0, speed: 2.5, size: 0.05, life: 0.4 });
      return;
    }
    // Leaves the body along the cut; it does not hang in front of the face and chest.
    if (dir) at = at.clone().addScaledVector(dir, 0.16);
    this.mist.emit(at, n, { color: 0x7a0a08, speed: big ? 5.5 : 3.2, size: big ? 0.1 : 0.075, life: 0.7, gravity: 9, drag: 0.8, up: 0.4, dir, spread: dir ? 0.35 : 1, alpha: 0.95 });
    // A brighter core of drops right at the cut (no smoky cloud).
    this.mist.emit(at, Math.ceil(n / 2), { color: 0xc01e1a, speed: big ? 5.2 : 3.4, size: big ? 0.075 : 0.06, life: 0.26, gravity: 7, drag: 1.2, up: 0.3, dir, spread: 0.4, grow: -0.08 });
    if (big || Math.random() < 0.35) this.decals.add(at.x + (dir?.x ?? 0) * 0.8, at.z + (dir?.z ?? 0) * 0.8, big ? 1.5 : 0.7 + Math.random() * 0.5);
  }

  private lesson(key: string, title: string, body: string): void {
    if (this.lessons.has(key) || this.state !== 'play') return;
    this.lessons.add(key);
    this.hud.showTip(title, body, 8);
  }

  /** The first blow anyone ever sees slows down as its ring closes, and says what to press. */
  private coachFirstBlow(w: World, guard: boolean): void {
    this.hud.coach = false;
    if (this.coached || !w.waves || !w.settings.forgiving || w.waves.index > 0) return;
    if (w.stats.deflects > 0 || w.lastBlow) {
      this.coached = true;
      return;
    }
    for (const f of w.enemies()) {
      const left = ticksToContact(w, f);
      if (left === null || left > 15 || f.distTo(w.player) > 4) continue;
      if (guard) this.coached = true;
      else {
        w.slowmo(0.22, 0.04);
        this.hud.coach = true;
      }
      return;
    }
  }

  private teach(ev: CombatEvent): void {
    const pid = this.world.player.id;
    switch (ev.type) {
      case 'glint':
        if (ev.color === 'blue') this.lesson('blue', '파란 링', '막을 수 없는 공격. 링이 안쪽 원에 닿을 때 방패를 눌러 튕겨내라.');
        else this.lesson('red', '빨간 링', '막을 수도 튕길 수도 없다. 링이 닿을 때 방패를 든 채 회피 = 흘리기, 또는 옆으로 회피.');
        break;
      case 'deflect':
        if (ev.defender === pid && !ev.arrow) this.lesson('hajiki', '튕기기 일섬', '튕겨낸 직후 곧바로 공격하면 반동에 빠진 적을 일격에 벤다.');
        else if (ev.defender !== pid) this.lesson('parry', '적의 튕기기', '튕기기 자세의 적에게 가벼운 공격은 튕겨난다. 길게 눌러 강공격하거나 방패 치기로 깨라.');
        break;
      case 'postureBreak':
        this.lesson('finisher', '피니쉬', '무너진 적 앞에서 베기 = 일도양단, 찌르기 = 심장 관통. 약점 버튼으로 마무리하면 결의를 더 얻는다.');
        break;
      case 'flow':
        this.lesson('flow', '흘려베기', '흘려낸 적은 등을 드러낸다. 바로 공격하라.');
        break;
      case 'bounce':
      case 'haft':
      case 'evade':
        this.lesson('matchup', '상성', '적 머리 위의 약점 표시를 보라. 방패·갑주엔 찌르기, 창·쌍검엔 베기.');
        break;
      case 'resolve':
        if (ev.total >= 2) this.lesson('gale', '결의', '결의 2칸: 베기+찌르기 동시(질풍참)로 여럿을 한 번에 무너뜨린다. 1칸: 회복.');
        break;
      default:
        break;
    }
  }

  private onEvent(ev: CombatEvent, tick = this.world.tick): void {
    this.teach(ev);
    const w = this.world;
    const pid = w.player.id;
    const pos2 = (p: { x: number; z: number }, y = 1.25) => V3(p.x, y, p.z);
    switch (ev.type) {
      case 'swing': {
        const f = w.get(ev.id);
        const player = ev.id === pid;
        const m = ev.move;
        const name: SfxName = player ? (m.type === 'thrust' ? 'swingThrust' : m.heavy || m.finale ? 'swingHeavy' : m.type === 'blunt' ? 'dodge' : 'swingLight') : 'swingEnemy';
        // The whoosh starts as the blade is released (see timeline.ts). A blow interrupted before
        // its contact tick never whooshes / is cut short; one that reached contact plays on.
        const gale = f?.act.kind === 'gale';
        const contactTick = tick + (m.projectile || gale ? 0 : releaseTicks(m));
        const same = !!f && f.act.kind === 'attack' && f.act.move === m;
        if (f && !same && !gale && w.tick - f.act.t < contactTick) break;
        const h = this.play(name, f ? this.at(f.id) : undefined, player ? 0.9 : 0.8, 0.9 + Math.random() * 0.2);
        if (h && f && same && w.tick < contactTick) this.whooshes.push({ id: f.id, serial: f.serial, contactTick, h });
        break;
      }
      case 'hit': {
        this.reactHit(ev.attacker, ev.target, ev.atkType, ev.heavy);
        const at = pos2(ev.pos, 1.25);
        const target = w.get(ev.target);
        const dir = target ? this.at(target.id).sub(this.at(ev.attacker)).setY(0.2).normalize() : undefined;
        if (ev.target === pid) {
          this.play(ev.heavy ? 'hitHeavy' : 'hitFlesh', at, 1);
          this.hud.pulse('hurt', ev.heavy ? 0.9 : 0.6);
          this.cam.shake(ev.heavy ? 0.55 : 0.35);
          this.blood(at, 10, dir);
        } else {
          const eff = ev.result === 'effective';
          this.play(ev.lethal ? 'kill' : eff ? 'hitEffective' : ev.heavy ? 'hitHeavy' : 'hitFlesh', at, 1);
          if (ev.lethal) this.play('hitHeavy', at, 0.9);
          // (on the body, where the blade meets it)
          this.star(target && dir ? this.at(target.id).setY(1.25 * target.size).addScaledVector(dir, -0.2) : at, ev.lethal ? 0.95 : eff || ev.heavy ? 0.7 : 0.5);
          if (ev.result !== 'glance') this.blood(at, ev.lethal ? 26 : eff ? 16 : 10, dir, ev.lethal);
          this.cam.shake(ev.lethal ? 0.35 : eff || ev.heavy ? 0.25 : 0.14);
          if (eff) this.sparks.burst(at, 6, 0xfff2c0, 5, { life: 0.2 });
          if (ev.lethal) this.cam.fovKick = 2;
        }
        break;
      }
      case 'bounce':
        this.sparks.burst(pos2(ev.pos, 1.2), 26, 0xffc060, 7);
        this.play('bounce', pos2(ev.pos));
        this.cam.shake(0.35);
        break;
      case 'glance':
        this.sparks.burst(pos2(ev.pos, 1.2), 16, 0xffffff, 5);
        this.play('glance', pos2(ev.pos));
        break;
      case 'haft':
        this.mist.emit(pos2(ev.pos, 1.2), 10, { color: 0x6a4a2a, speed: 3, size: 0.05, life: 0.5, gravity: 8 });
        this.play('haft', pos2(ev.pos));
        this.cam.shake(0.2);
        break;
      case 'evade':
        this.embers.emit(this.at(ev.id, 0.2), 8, { color: 0xc9b894, speed: 1.2, size: 0.25, life: 0.5, grow: 0.6, alpha: 0.35 });
        this.play('dodge', this.at(ev.id));
        break;
      case 'graze': {
        // The blade only grazes someone still reeling: a flinch and a spark, no wound.
        this.reactHit(ev.attacker, ev.target, 'slash', false, true);
        this.sparks.burst(pos2(ev.pos, 1.3), 5, 0xffe0a0, 3, { life: 0.18 });
        this.play('block', pos2(ev.pos), 0.35);
        break;
      }
      case 'block':
        {
          const av = this.views.get(ev.attacker);
          const af = w.get(ev.attacker);
          if (av && af) av.anim.onBlocked(af);
        }
        this.sparks.burst(pos2(ev.pos, 1.3), ev.enemy ? 10 : 14, 0xffe0a0, 4);
        this.play('block', pos2(ev.pos));
        this.cam.shake(0.12);
        break;
      case 'guardBreak':
        this.sparks.burst(pos2(ev.pos, 1.3), 30, 0xffd080, 7);
        this.play('guardBreak', pos2(ev.pos));
        this.cam.shake(0.45);
        break;
      case 'deflect': {
        const at = pos2(ev.pos, 1.35);
        if (ev.arrow) {
          this.sparks.burst(at, 18, 0xfff4d0, 6);
          this.play('arrowBlock', at);
          this.play('deflect', at, 0.6, 1.3);
          break;
        }
        this.sparks.burst(at, 46, 0xfff4d0, 9, { life: 0.45 });
        this.sparks.burst(at, 20, 0xffb040, 5, { life: 0.3 });
        this.rings.spawn(at, 0xfff0c0, 0.3, 0.7, false);
        this.play('deflect', at, 1);
        this.cam.shake(0.3);
        this.cam.fovKick = 3;
        this.hud.pulse('flash', 0.18);
        break;
      }
      case 'flow': {
        const at = pos2(ev.pos, 1.3);
        this.embers.emit(at, 24, { color: 0x9fe8ff, speed: 3, size: 0.07, life: 0.5, drag: 3 });
        this.sparks.burst(at, 12, 0xbff0ff, 5);
        this.play('flow', at);
        this.cam.fovKick = 3;
        break;
      }
      case 'issen': {
        const at = pos2(ev.pos, 1.2);
        this.hud.pulse('flash', 0.85);
        this.rings.spawn(at.clone().setY(0.05), 0xffffff, 0.6, 4.5);
        this.rings.spawn(at, 0xfff6e0, 0.35, 1.2, false);
        this.play('issen', at);
        this.cam.shake(0.35);
        const a = this.at(ev.performer);
        const b = this.at(ev.victim);
        this.cam.cinematic(a, b, 'issen', 1.0, 3);
        const perf = w.get(ev.performer);
        // (A standoff win stays on the standoff shot, which is re-issued every frame.)
        if (perf && w.mode !== 'standoff') this.cineSubjects = { a: ev.performer, b: ev.victim, kind: 'issen', serial: perf.serial };
        this.env.gust(1);
        // The cut registers when the frozen victim starts to fall (victim timeline, not wall-clock:
        // pause, slow-mo, hit-stop and restarts all stay in sync).
        const victim = w.get(ev.victim);
        if (victim) this.cues.push({ id: victim.id, serial: victim.serial, t: ISSEN_TL.victimFreeze, fire: () => this.blood(this.at(ev.victim, 1.2), 30, undefined, true) });
        break;
      }
      case 'perfectDodge':
        this.embers.emit(this.at(ev.id, 1.0), 20, { color: 0xbfe8ff, speed: 1.2, size: 0.08, life: 0.6, jitter: 0.8 });
        this.play('perfectDodge', this.at(ev.id));
        break;
      case 'postureBreak': {
        const at = pos2(ev.pos, 1.3);
        this.rings.spawn(at, 0xff6a3a, 0.45, 1.0, false);
        this.sparks.burst(at, 24, 0xffa050, 6);
        this.play('postureBreak', at);
        this.cam.shake(0.3);
        break;
      }
      case 'finisherStart': {
        const a = this.at(ev.performer);
        const b = this.at(ev.victim);
        const dur = FINISHER_TL[ev.kind as 'slash' | 'thrust' | 'flow'].dur;
        // The camera move follows the finisher's own timeline (trackCinematic) and the shot ends
        // with it; the long limit is only a safety net.
        this.cam.cinematic(a, b, ev.kind === 'flow' ? 'flow' : 'finisher', (dur / 60) * 1.15, (dur / 60) * 4);
        const perf = w.get(ev.performer);
        if (perf) this.cineSubjects = { a: ev.performer, b: ev.victim, kind: 'finisher', serial: perf.serial, fk: ev.kind };
        this.play('finisher', b, 0.9);
        break;
      }
      case 'finisherImpact': {
        const at = pos2(ev.pos, 1.25);
        const dir = this.at(ev.victim).sub(this.at(ev.performer)).setY(0.3).normalize();
        this.blood(at, 44, ev.kind === 'thrust' ? dir : dir.clone().applyAxisAngle(V3(0, 1, 0), 1.2), true);
        this.play('finisherImpact', at);
        this.cam.shake(0.4);
        this.env.gust(0.8);
        this.hud.pulse('flash', 0.12);
        break;
      }
      case 'kill':
        if (w.liveEnemies().length === 0 && w.mode === 'combat' && this.mode === 'campaign' && !this.cam.inCinematic) this.cam.cinematic(this.at(ev.killer), this.at(ev.victim), 'killcam', 1.3);
        break;
      case 'cue':
        // The answer window just opened: a short tick, pitched by the kind of answer it needs.
        this.play('cue', this.at(ev.id), 1, ev.grade === 'red' ? 0.6 : ev.grade === 'blue' ? 1.25 : 1);
        break;
      case 'glint':
        this.play(ev.color === 'blue' ? 'glintBlue' : 'glintRed', this.at(ev.id), 1);
        break;
      case 'arrowFire':
        if (ev.owner === pid) this.play(ev.perfect ? 'bowPerfect' : 'bowRelease', undefined, 1);
        else this.play('arrowWhiz', this.at(ev.owner), 0.8);
        break;
      case 'arrowHit': {
        const at = V3(ev.pos.x, ev.pos.y, ev.pos.z);
        this.play(ev.blocked ? 'arrowBlock' : ev.headshot ? 'arrowHeadshot' : 'arrowHit', at);
        if (!ev.blocked && ev.dmg > 0) this.blood(at, ev.headshot ? 18 : 8);
        else this.mist.emit(at, 6, { color: 0x6a4a2a, speed: 2, size: 0.04, life: 0.4, gravity: 8 });
        if (ev.headshot) this.cam.fovKick = 2;
        break;
      }
      case 'arrowMiss':
        this.mist.emit(V3(ev.pos.x, 0.05, ev.pos.z), 5, { color: 0x8a7a5a, speed: 1, size: 0.12, life: 0.5, grow: 0.3, alpha: 0.4 });
        break;
      case 'fear':
        this.play('fear', this.at(ev.id), 0.7);
        break;
      case 'resolve':
        if (ev.amount >= 0.5) this.play('resolve', undefined, 0.6);
        break;
      case 'heal':
        this.embers.emit(this.at(ev.id, 1), 30, { color: 0xffe08a, speed: 0.8, size: 0.07, life: 1.0, gravity: -1.5, jitter: 0.8 });
        this.play('heal');
        break;
      case 'shieldOpen':
        this.mist.emit(this.at(ev.id, 1.2), 14, { color: 0x6a3a22, speed: 3.5, size: 0.05, life: 0.6, gravity: 8 });
        this.play('shieldOpen', this.at(ev.id));
        this.cam.shake(0.25);
        break;
      case 'armorShatter': {
        const at = pos2(ev.pos, 1.3);
        this.sparks.burst(at, 70, 0xffd070, 9, { life: 0.6 });
        this.mist.emit(at, 30, { color: 0x3a1010, speed: 5, size: 0.06, life: 1.0, gravity: 9 });
        this.rings.spawn(at.clone().setY(0.05), 0xffa050, 0.7, 4);
        this.play('armorShatter', at);
        this.cam.shake(0.6);
        this.hud.showWave('二幕', '갑옷이 부서졌다 — 이제 베기가 통한다', 2.5);
        break;
      }
      case 'standoff':
        if (ev.phase === 'begin') this.play('standoffTension');
        else if (ev.phase === 'feint') {
          this.play('swingEnemy', this.at(ev.id), 0.5, 0.8);
          this.cam.shake(0.12);
        } else if (ev.phase === 'strike') this.play('glintBlue', this.at(ev.id));
        else if (ev.phase === 'win') this.play('standoffStrike');
        break;
      case 'text':
        this.hud.popup(ev, w, this.cam.camera, window.innerWidth, window.innerHeight);
        break;
      case 'wave':
        this.hud.showWave(ev.title, ev.subtitle);
        this.play('waveStart');
        break;
      case 'waveClear':
        this.play('waveClear');
        this.hud.showWave('승', '막을 넘었다 · 화살과 체력을 추슬렀다', 2.4);
        break;
      case 'victory':
        this.play('victory');
        this.resultWin = true;
        this.resultTimer = 3.2;
        break;
      case 'defeat':
        this.play('defeat');
        this.resultWin = false;
        this.resultTimer = 2.6;
        break;
      case 'gale':
        this.play('issen', undefined, 0.6, 1.3);
        this.env.gust(1);
        this.embers.emit(this.at(ev.id, 1), 40, { color: 0xa8f0ff, speed: 4, size: 0.06, life: 0.6, jitter: 1 });
        break;
      case 'burn':
        this.play('fireIgnite', this.at(ev.id));
        break;
    }
  }
}

function makeArrowMesh(pr: Projectile): THREE.Object3D {
  // Chunky, self-lit box arrows: a projectile must stay readable as a few bright dots.
  const g = new THREE.Group();
  const part = (w: number, h: number, d: number, color: number, z: number, glow = 0x000000) => {
    const m = box(w, h, d, toonMat(color, { emissive: glow }));
    m.position.z = z;
    g.add(m);
    return m;
  };
  if (pr.kind === 'kunai') {
    part(0.06, 0.03, 0.2, 0xcfd6de, 0, 0x4a5564);
    part(0.035, 0.035, 0.08, 0x2c2622, -0.13);
    return g;
  }
  part(0.025, 0.025, 0.8, 0xf0e2bc, -0.4, 0x554a30);
  const headColor = pr.arrowType === 'heavy' ? 0xcfd6de : pr.arrowType === 'fire' ? 0xff7a2a : 0xaab2bc;
  const hw = pr.arrowType === 'heavy' ? 0.07 : 0.05;
  part(hw, hw * 0.6, 0.1, headColor, 0.03, pr.arrowType === 'fire' ? 0xff4400 : 0x30363e);
  part(0.09, 0.02, 0.14, pr.team === 'player' ? 0xf4eedc : 0x4a4448, -0.74);
  return g;
}


function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem('wog.settings');
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    /* storage unavailable */
  }
  // Phones and tablets start on the lighter preset.
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  return { ...DEFAULT_SETTINGS, quality: coarse || Math.min(window.innerWidth, window.innerHeight) < 600 ? 'low' : 'high' };
}

function saveSettings(s: Settings): void {
  try {
    localStorage.setItem('wog.settings', JSON.stringify(s));
  } catch {
    /* storage unavailable */
  }
}

function smooth01(x: number): number {
  x = Math.max(0, Math.min(1, x));
  return x * x * (3 - 2 * x);
}

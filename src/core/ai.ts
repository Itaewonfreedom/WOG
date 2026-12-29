// Enemy AI: a director hands out attack tokens (only a couple of enemies commit at once,
// the rest circle and pressure) – the classic samurai-movie "one at a time" crowd fight.

import type { Fighter } from './fighter';
import { add, fromYaw, len, norm, scale, sub, turnToward, type Vec2 } from './math';
import { getMove, contactGap } from './moves';
import { flightTicks, ticksToContact } from './telegraph';
import { T } from './tuning';
import type { Brain, EnemyMoveChoice, MoveDef } from './types';
import type { World } from './world';
import { rightOf } from './combat';

export function makeBrain(w: World, f: Fighter): Brain {
  const cd = f.arch?.ai.cooldown ?? [60, 120];
  return {
    token: false,
    cooldown: Math.round(w.rng.range(cd[0] * 0.5, cd[1])),
    strafeDir: w.rng.chance(0.5) ? 1 : -1,
    strafeTimer: Math.round(w.rng.range(60, 180)),
    plan: null,
    guardTimer: 0,
    pendingGuard: false,
    counter: false,
    aware: true,
    slot: 0,
    rangedCooldown: Math.round(w.rng.range(60, 140)),
    breakout: false,
    post: 0,
    held: 0,
    passed: 0,
    posted: false,
    drift: 0,
    reach: 0,
    gaitPace: w.rng.range(0.88, 1.1),
  };
}

/** Enemies hold back while the player performs a cinematic move (finisher / issen). */
function playerCinematic(w: World): boolean {
  return w.player.is('finisher', 'issen', 'gale');
}

/**
 * May this enemy start a melee attack right now? Every attack path (director, counters,
 * breakouts) goes through here so no more than `maxAttackers` ever swing at once.
 */
export function canCommit(w: World, e: Fighter): boolean {
  if (playerCinematic(w)) return false;
  if (e.arch?.ai.ranged || e.brain?.token) return true;
  const melee = w.fighters.filter((f) => f !== e && f.team === 'enemy' && f.targetable && f.brain && !f.arch!.ai.ranged);
  const max = melee.some((f) => f.arch!.isBoss) || e.arch?.isBoss ? 1 : T.maxAttackers;
  const busy = melee.filter((f) => f.brain!.token || (f.is('attack') && !f.act.move?.feint)).length;
  if (busy >= max) return false;
  e.brain!.token = true;
  return true;
}

/**
 * 박자 규칙: two enemies never land their blows at (nearly) the same moment. Would `m`, started
 * now by `e`, make contact within `attackSpacing` ticks of another enemy's pending blow?
 */
export function contactClear(w: World, e: Fighter, m: MoveDef): boolean {
  if (m.feint) return true;
  // Ticks from now until this blow (or shot) would reach the player. (Started now, a blow lands
  // on tick + startup − 1: the action advances in this same step.)
  const mine = m.startup + (m.projectile ? flightTicks(m, e.distTo(w.player)) : 0);
  // 숨 돌릴 틈: let the player get up first.
  if (w.tick + mine - 1 < w.ps.mercyUntil) return false;
  // The blow that landed last (its attacker may already be in recoil / hit-stun).
  const last = w.lastEnemyContact;
  const shot = !!m.projectile;
  const rest = w.blowCount > 0 && w.blowCount % 3 === 0 ? T.restBeat : 0;
  const lastShot = !!w.get(last.id)?.arch?.ai.ranged;
  if (last.id !== e.id && w.tick + mine - 1 - last.tick < (shot !== lastShot ? T.arrowSpacing : T.attackSpacing) + rest) return false;
  for (const f of w.fighters) {
    if (f === e || f.team !== 'enemy') continue;
    const left = ticksToContact(w, f) ?? (f.alive && f.act.kind === 'attack' && f.act.move && !f.act.move.feint && !f.act.move.projectile ? f.act.move.startup - f.act.t : null);
    if (left !== null && Math.abs(mine - left) < (shot !== !!f.arch?.ai.ranged ? T.arrowSpacing : T.attackSpacing)) return false;
  }
  return true;
}

/** Start `m` unless it would break the spacing rule. */
function tryAttack(w: World, e: Fighter, m: MoveDef): boolean {
  if (!contactClear(w, e, m)) return false;
  startEnemyAttack(w, e, m);
  return true;
}

export function updateAI(w: World): void {
  const p = w.player;
  const enemies = w.fighters.filter((f) => f.team === 'enemy' && f.targetable && f.brain);
  if (enemies.length === 0) return;

  if (w.mode === 'standoff') return; // the standoff script drives everyone
  if (w.mode !== 'combat') {
    for (const e of enemies) {
      e.vel = { x: 0, z: 0 };
      if (e.is('free')) w.faceToward(e, p.pos, e.arch!.turnRate);
    }
    return;
  }

  director(w, enemies);
  assignPosts(w, enemies);
  enemies.forEach((e, i) => {
    e.brain!.slot = i;
    think(w, e);
  });
  void p;
}

function director(w: World, enemies: Fighter[]): void {
  const p = w.player;
  const melee = enemies.filter((e) => !e.arch!.ai.ranged && e.brain!.aware);
  // An enemy mid-swing still counts as a committed attacker even after returning its token.
  const holders = melee.filter((e) => e.brain!.token || (e.is('attack') && !e.act.move?.feint));
  const boss = melee.find((e) => e.arch!.isBoss);
  const max = boss ? 1 : T.maxAttackers;
  if (boss) {
    if (!boss.brain!.token && boss.is('free') && boss.brain!.cooldown <= 0) boss.brain!.token = true;
    return;
  }
  if (holders.length >= max || !p.alive) return;
  const ready = melee
    .filter((e) => !e.brain!.token && e.brain!.cooldown <= 0 && e.is('free', 'guard'))
    // (the near ones first, but nobody is passed over for ever)
    .sort((a, b) => a.distTo(p) - a.brain!.passed * 0.02 - (b.distTo(p) - b.brain!.passed * 0.02));
  ready.forEach((e, i) => {
    if (i < max - holders.length) {
      e.brain!.token = true;
      e.brain!.held = 0;
      e.brain!.passed = 0;
    } else e.brain!.passed++;
  });
}

function think(w: World, e: Fighter): void {
  const b = e.brain!;
  const arch = e.arch!;
  const p = w.player;
  if (b.cooldown > 0) b.cooldown--;
  if (b.rangedCooldown > 0) b.rangedCooldown--;
  e.vel = { x: 0, z: 0 };

  if (arch.id === 'dummy') {
    if (e.hp < e.maxHp * 0.5) e.hp = e.maxHp;
    return;
  }

  const a = e.act;
  const d = e.distTo(p);
  const gap = e.gapTo(p);
  const speed = arch.speed * (arch.isBoss && e.phase === 2 ? 1.2 : 1);

  switch (a.kind) {
    case 'attack': {
      const m = a.move!;
      // Follow-up of a string (e.g. 내려베기 → 되베기).
      const followAt = m.startup + m.active + Math.floor(m.recovery * 0.35);
      if (a.t !== followAt) return;
      if (m.next?.slash) {
        if (p.targetable && gap < getMove(m.next.slash).shape.range + 0.8 && w.rng.chance(arch.ai.comboChance) && !playerCinematic(w) && tryAttack(w, e, getMove(m.next.slash))) {
          // string continues
        } else {
          b.token = false;
          // (on the gentler settings the general leaves more room after a string)
          b.cooldown = Math.round(w.rng.range(arch.ai.cooldown[0], arch.ai.cooldown[1]) * (1.4 - arch.ai.aggression)) + (arch.isBoss && w.settings.forgiving ? 26 : 0);
        }
      } else if (m.feint && b.token && gap < 3 && !playerCinematic(w)) {
        // Feint → real attack.
        const real = pickMove(w, e, gap, true);
        if (real) tryAttack(w, e, real);
      }
      return;
    }
    case 'guard':
      w.faceToward(e, p.pos, arch.turnRate);
      e.vel = scale(rightOf(e.yaw), b.strafeDir * speed * 0.25);
      if (--b.guardTimer <= 0) e.set('free', Infinity);
      // Counter out of guard once the player's attack is spent.
      else if (b.counter && (p.is('recoil') || p.attackPhase === 'recovery') && gap < 2.8 && canCommit(w, e)) {
        b.counter = false;
        const m = pickMove(w, e, gap, false);
        if (m) tryAttack(w, e, m);
      }
      return;
    case 'fear': {
      const away = norm(sub(e.pos, p.pos));
      e.vel = scale(away, speed * 0.55);
      w.faceToward(e, p.pos, arch.turnRate);
      return;
    }
    case 'free':
      break;
    default:
      return;
  }

  // ── Free: decide ──────────────────────────────────────────────────────────
  if (!p.targetable) {
    w.faceToward(e, p.pos, arch.turnRate * 0.5);
    return;
  }
  w.faceToward(e, p.pos, arch.turnRate);

  if (!b.aware) {
    // Walk in (pre-engagement). A standoff can be issued now.
    if (d > 7.5) e.vel = scale(norm(sub(p.pos, e.pos)), speed * 0.35);
    return;
  }

  if (b.breakout) {
    b.breakout = false;
    return breakOut(w, e, gap);
  }
  if (b.pendingGuard) {
    b.pendingGuard = false;
    e.set('guard', Infinity);
    b.guardTimer = Math.round(w.rng.range(50, 100));
    return;
  }
  // Reactive block when the player winds up close by. The boss answers with a parry stance.
  if (arch.ai.guardChance > 0 && (!b.token || arch.isBoss) && p.attackPhase === 'startup' && gap < 2.6 && w.rng.chance(arch.ai.guardChance * 0.25)) {
    e.set('guard', Infinity, { value: arch.isBoss && w.rng.chance(0.5) ? 1 : 0 });
    b.guardTimer = Math.round(w.rng.range(40, 80));
    return;
  }

  if (arch.ai.ranged) return rangedThink(w, e, gap, speed);

  const cinematic = playerCinematic(w);
  if (b.token && !cinematic) {
    // Counter-attack immediately after an evade / bounce.
    if (b.counter) {
      b.counter = false;
      const m = pickMove(w, e, gap, false);
      if (m && gap <= m.shape.range + 0.2 && tryAttack(w, e, m)) return;
    }
    if (!b.plan) {
      const m = pickMove(w, e, gap, false, true);
      b.plan = m?.id ?? null;
    }
    const plan = b.plan ? getMove(b.plan) : null;
    if (plan?.projectile) {
      // Thrown weapons fire from their own range band instead of walking into melee.
      const c = arch.moves.find((m) => m.move === plan.id)!;
      b.plan = null;
      if (gap >= c.minRange - 0.5 && gap <= c.maxRange && contactClear(w, e, plan)) return startEnemyAttack(w, e, plan);
    } else if (plan) {
      const reach = plan.shape.kind === 'line' ? plan.shape.range : plan.shape.range;
      const want = Math.max(0.3, reach * 0.8 + (plan.lunge > 2 ? plan.lunge * 0.6 : 0));
      // (once in reach, a small step back does not send him walking in again)
      if (gap <= want + (b.held > 0 ? 0.55 : 0)) {
        // In reach: strike — unless an ally's blow is about to land (wait a beat).
        if (gap <= want + 0.1 && tryAttack(w, e, plan)) {
          b.plan = null;
          b.held = 0;
          return;
        }
        if (++b.held > T.tokenPatience) {
          b.held = 0;
          b.plan = null;
          b.token = false;
          b.cooldown = Math.round(w.rng.range(30, 60));
          return;
        }
        // Circling on guard while waiting for that beat, near his own post (not round to the back).
        const off = wrapPi(Math.atan2(e.pos.x - p.pos.x, e.pos.z - p.pos.z) - b.post);
        if (off > 0.45) b.strafeDir = 1;
        else if (off < -0.45) b.strafeDir = -1;
        const back = Math.max(-1, Math.min(1, (gap - want * 0.8) * 2));
        e.vel = add(scale(rightOf(e.yaw), b.strafeDir * speed * 0.26), scale(norm(sub(p.pos, e.pos)), back * speed * 0.25));
        keepApart(w, e);
        return;
      }
      b.held = 0;
      // Someone running away is chased at a run.
      const chase = gap > 3.2 && p.speed > 3 ? Math.max(1, Math.min(w.settings.forgiving ? 5 : 5.8, speed * 1.6) / speed) : 1;
      e.vel = scale(norm(sub(p.pos, e.pos)), speed * b.gaitPace * chase);
      keepApart(w, e);
      return;
    }
  }

  // Wait for an opening at one's own post around the player: the group spreads into a fan, drifts,
  // stops, shifts its weight, and moves again — never a queue, never a row of statues.
  if (--b.strafeTimer <= 0) {
    b.strafeTimer = Math.round(w.rng.range(70, 190));
    b.strafeDir = b.strafeDir === 1 ? -1 : 1;
    b.drift = w.rng.range(-0.3, 0.3);
    b.reach = w.rng.range(-0.5, 0.7);
  }
  const ring = arch.ai.preferredRange + 1.7 + b.reach;
  const post = add(p.pos, scale(fromYaw(b.post + b.drift), ring));
  const to = sub(post, e.pos);
  const off = len(to);
  // Get there around the player, not through: far off-bearing, circle first.
  const now = Math.atan2(e.pos.x - p.pos.x, e.pos.z - p.pos.z);
  const turn = wrapPi(b.post + b.drift - now);
  const pace = speed * b.gaitPace * (d > ring + 3 ? 0.9 : off > 1.2 ? 0.55 : off > 0.35 ? 0.35 : 0);
  if (pace > 0) {
    const around = scale(rightOf(Math.atan2(-Math.sin(now), -Math.cos(now))), Math.sign(turn));
    const dir = Math.abs(turn) > 0.35 && d < ring + 2 ? add(scale(around, 1), scale(norm(sub(p.pos, e.pos)), Math.max(-1, Math.min(1, d - ring)))) : to;
    e.vel = scale(norm(dir), pace);
  }
  keepApart(w, e);
}

/** Steer away from allies: nobody fights shoulder to shoulder or stabs through a friend. */
function keepApart(w: World, e: Fighter): void {
  for (const o of w.fighters) {
    if (o === e || o.team !== 'enemy' || !o.targetable) continue;
    const off = sub(e.pos, o.pos);
    const l = len(off);
    if (l < 2.1 && l > 1e-3) e.vel = add(e.vel, scale(off, ((2.1 - l) / l) * 1.5));
  }
  const max = e.arch!.speed * 1.1;
  const v = len(e.vel);
  if (v > max) e.vel = scale(e.vel, max / v);
}

/**
 * Posts around the player: enemies keep their left-to-right order and take evenly spread bearings
 * around the middle of the group (never fully behind the player, who must be able to see them).
 */
function assignPosts(w: World, enemies: Fighter[]): void {
  const p = w.player;
  const melee = enemies.filter((e) => !e.arch!.ai.ranged && e.arch!.id !== 'dummy');
  if (melee.length === 0) return;
  let mx = 0;
  let mz = 0;
  for (const e of melee) {
    const d = e.distTo(p) || 1;
    mx += (e.pos.x - p.pos.x) / d;
    mz += (e.pos.z - p.pos.z) / d;
  }
  // The middle follows the group without jumps (surrounded evenly there is none: it stays put).
  const pull = Math.hypot(mx, mz) / melee.length;
  const now = Math.atan2(mx, mz);
  if (Number.isNaN(w.fanMid)) w.fanMid = pull > 0.2 ? now : p.yaw;
  else w.fanMid = wrapPi(w.fanMid + wrapPi(now - w.fanMid) * 0.1 * pull);
  const mid = w.fanMid;
  // Neighbours swap places only when they have clearly passed each other.
  const key = (e: Fighter) => wrapPi(Math.atan2(e.pos.x - p.pos.x, e.pos.z - p.pos.z) - mid) + (e.brain!.posted ? wrapPi(e.brain!.post - mid) * 0.7 : 0);
  const order = [...melee].sort((a, b) => key(a) - key(b) || a.id - b.id);
  const n = order.length;
  const step = n > 1 ? Math.min(0.95, w.settings.fan / (n - 1)) : 0;
  order.forEach((e, i) => {
    e.brain!.post = mid + (i - (n - 1) / 2) * step;
    e.brain!.posted = true;
  });
}

const wrapPi = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a));

/** Poise exhausted: stop being a punching bag. */
function breakOut(w: World, e: Fighter, gap: number): void {
  const b = e.brain!;
  const p = w.player;
  switch (e.arch!.ai.breakout) {
    case 'parry':
      // Onimusha-style reverse deflect: light hits into this stance get knocked away.
      e.set('guard', Infinity, { value: 1 });
      b.guardTimer = 50;
      b.counter = true;
      w.emit({ type: 'text', text: '튕기기 자세', sub: '강공격·방패 치기로 깨라', style: 'warn', id: e.id });
      return;
    case 'backstep': {
      const away = norm(sub(e.pos, p.pos));
      e.set('evade', 20, { from: { ...e.pos }, to: add(e.pos, scale(away, 2.2)), travel: 12, side: 1 });
      // Counter only if an attack slot is free.
      b.counter = canCommit(w, e);
      return;
    }
    case 'bash':
      if (gap < 4.5 && contactClear(w, e, getMove('sh_charge')) && canCommit(w, e)) startEnemyAttack(w, e, getMove('sh_charge'));
      return;
    default:
      return;
  }
}

function rangedThink(w: World, e: Fighter, gap: number, speed: number): void {
  const b = e.brain!;
  const p = w.player;
  const arch = e.arch!;
  const toP = norm(sub(p.pos, e.pos));
  if (gap < 2.0 && b.cooldown <= 0 && !playerCinematic(w) && contactClear(w, e, getMove('ac_knife'))) {
    b.cooldown = Math.round(w.rng.range(arch.ai.cooldown[0], arch.ai.cooldown[1]));
    return startEnemyAttack(w, e, getMove('ac_knife'));
  }
  if (gap < 6) {
    e.vel = scale(toP, -speed * 0.8);
    return;
  }
  const shooters = w.fighters.filter((f) => f.team === 'enemy' && f.targetable && f.is('attack') && f.act.move?.projectile === 'arrow').length;
  if (b.rangedCooldown <= 0 && shooters < T.maxShooters && !playerCinematic(w) && contactClear(w, e, getMove('ac_shot'))) {
    b.rangedCooldown = Math.round(w.rng.range(arch.ai.cooldown[0], arch.ai.cooldown[1]) + w.rng.range(0, 45));
    return startEnemyAttack(w, e, getMove('ac_shot'));
  }
  if (gap > arch.ai.preferredRange + 4) e.vel = scale(toP, speed * 0.6);
  else e.vel = scale(rightOf(e.yaw), b.strafeDir * speed * 0.3);
  if (--b.strafeTimer <= 0) {
    b.strafeTimer = Math.round(w.rng.range(90, 200));
    b.strafeDir = b.strafeDir === 1 ? -1 : 1;
  }
}

function pickMove(w: World, e: Fighter, gap: number, noFeint: boolean, anyRange = false): MoveDef | null {
  const arch = e.arch!;
  const opts: EnemyMoveChoice[] = arch.moves.filter((c) => {
    const m = getMove(c.move);
    if (m.projectile && c.move === 'ac_shot') return false;
    if ((noFeint || w.settings.forgiving) && m.feint) return false;
    if (m.feint && !w.rng.chance(arch.ai.feintChance * 4)) return false;
    // The unblockable lunge is not the first thing a newcomer meets.
    if (c.move === 'ro_lunge' && w.settings.forgiving && w.waves?.index === 0 && w.stats.deflects === 0 && w.stats.time < 25) return false;
    return anyRange ? gap >= c.minRange - 0.5 : gap >= c.minRange - 0.5 && gap <= c.maxRange + 0.5;
  });
  if (opts.length === 0) return null;
  // Prefer moves whose range fits the current gap.
  const weights = opts.map((c) => c.weight * (gap >= c.minRange && gap <= c.maxRange ? 2 : 1));
  return getMove(opts[w.rng.weighted(weights)].move);
}

export function startEnemyAttack(w: World, e: Fighter, m: MoveDef): void {
  const p = w.player;
  const b = e.brain!;
  const arch = e.arch!;
  e.yaw = turnToward(e.yaw, e.yawTo(p.pos), 0.6);
  const gap = e.gapTo(p);
  const lunge = Math.max(0, Math.min(m.lunge, gap - contactGap(m)));
  e.set('attack', m.startup + m.active + m.recovery, { move: m, hit: new Set(), targetId: p.id, lunge });
  if (!m.next?.slash && !m.feint) {
    b.token = false;
    b.cooldown = Math.round(w.rng.range(arch.ai.cooldown[0], arch.ai.cooldown[1]) * (1.4 - arch.ai.aggression));
  }
}

/** Direction helper for spawners. */
export function ringPos(center: Vec2, yaw: number, r: number): Vec2 {
  return add(center, scale(fromYaw(yaw), r));
}

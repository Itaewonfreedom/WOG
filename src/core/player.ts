// Ranger controller: turns buffered input into actions.
//
// Design goals (Ghost of Tsushima-like flow):
//  - Inputs are buffered; the next hit comes out on the first legal tick.
//  - Soft targeting: every swing picks the best enemy in the stick direction and lunges to it.
//  - Any string can branch between 베기 / 찌르기 at every step.
//  - Recovery can be cancelled into dodge / guard / bow, and into a finisher whenever one is available.

import { ticksToContact } from './telegraph';
import type { Fighter } from './fighter';
import type { InputFrame } from './input';
import { dist, len, norm, scale, sub, toYaw, turnToward, type Vec2 } from './math';
import { getMove, PLAYER_HEAVY, PLAYER_OPENERS, contactGap } from './moves';
import { T } from './tuning';
import type { ArrowType, MoveDef } from './types';
import type { World } from './world';
import { doIssen, findFinisherTarget, GALE_SEG, faceNextBlow, guardPressed, guardPressRefund, rightOf, startFinisher } from './combat';
import { fireArrow } from './bow';

type AtkBtn = 'slash' | 'thrust';

export function updatePlayer(w: World, inp: InputFrame): void {
  const p = w.player;
  const ps = w.ps;
  const buf = w.buffer;
  const tick = w.tick;

  {
    // Derived from the buffer so presses made during hit-stop still count.
    const pt = (b: 'slash' | 'thrust') => buf.pressTick.get(b) ?? -9999;
    const pv = (b: 'slash' | 'thrust') => buf.prevPressTick.get(b) ?? -9999;
    const ticks = [pt('slash'), pt('thrust'), pv('slash'), pv('thrust')].sort((a, b) => b - a);
    ps.attackPressTick = ticks[0];
    ps.prevAttackPressTick = ticks[1];
  }
  if (inp.pressed.arrow1) ps.arrowType = 'standard';
  if (inp.pressed.arrow2) ps.arrowType = 'heavy';
  if (inp.pressed.arrow3) ps.arrowType = 'fire';
  if (inp.pressed.arrowNext || inp.pressed.arrowPrev) {
    const order: ArrowType[] = ['standard', 'heavy', 'fire'];
    ps.arrowType = order[(order.indexOf(ps.arrowType) + (inp.pressed.arrowPrev ? 2 : 1)) % order.length];
  }
  if (inp.pressed.lock) {
    const cur = w.get(ps.lockTarget);
    if (cur && cur.targetable) ps.lockTarget = null;
    else ps.lockTarget = pickTarget(w, p, inp, 14)?.id ?? null;
  }
  if (ps.lockTarget !== null && !w.get(ps.lockTarget)?.targetable) ps.lockTarget = null;

  if (!p.alive || w.mode === 'victory') {
    p.vel = { x: 0, z: 0 };
    return;
  }

  // HUD hints
  const fin = findFinisherTarget(w, p);
  ps.finisherTarget = fin?.target.id ?? null;
  ps.finisherKindHint = fin?.kind ?? null;
  ps.softTarget = pickTarget(w, p, inp, T.softTargetRange)?.id ?? null;

  const B = T.inputBuffer;
  const a = p.act;
  p.vel = { x: 0, z: 0 };

  switch (a.kind) {
    case 'free':
      if (inp.pressed.standoff && w.waves?.standoffAvailable && w.standoff.begin(w)) return;
      if (tryFinisherOrCounter(w, p)) return;
      if (tryGale(w, p, inp)) return;
      // (A buckler or dodge input wins over a held heal key.)
      if (inp.held.heal && !inp.held.guard && !buf.peek('guard', tick, B) && !buf.peek('dodge', tick, B) && ps.resolve >= T.healCost && p.hp < p.maxHp) {
        p.set('heal', T.healDur);
        return;
      }
      if (inp.held.aim) return enterAim(w, p);
      if (buf.consume('quickshot', tick, B) && tryQuickshot(w, p)) return;
      if (buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
      if (inp.held.guard) return raiseGuard(w, p, takeGuardPress(w));
      if (buf.peek('slash', tick, B) || buf.peek('thrust', tick, B)) return startOpener(w, p, inp);
      locomotion(w, p, inp, T.runSpeed);
      return;

    case 'guard': {
      {
        const g = takeGuardPress(w);
        if (g !== null) {
          ps.prevGuardStartTick = ps.guardStartTick;
          ps.guardStartTick = g;
          guardPressed(w);
          faceNextBlow(w, p);
          ps.guardKeep = keepUntil(w, p);
        }
      }
      if (tryFinisherOrCounter(w, p)) return;
      // A tapped guard stays up for the whole deflect window (tap-to-deflect).
      // Forgiving rules: tapped a little early, it stays up for the blow it was meant for.
      if (!inp.held.guard && tick - ps.guardStartTick > w.win(T.deflectWindow) && tick > ps.guardKeep) {
        p.set('free', Infinity);
        locomotion(w, p, inp, T.runSpeed);
        return;
      }
      // Only the game is still holding the buckler up (the button is long released): the next input
      // means what it means with the buckler down.
      if (!inp.held.guard && tick - ps.guardStartTick > w.win(T.deflectWindow)) {
        if (buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
        if (buf.peek('slash', tick, B) || buf.peek('thrust', tick, B)) return startOpener(w, p, inp);
      }
      if (buf.consume('dodge', tick, B)) return startFlowStep(w, p, inp);
      if (buf.consume('slash', tick, B)) {
        guardPressRefund(w); // the press was a shield bash, not a deflect attempt
        return startAttack(w, p, inp, getMove('r_bash'), 'slash', false);
      }
      if (buf.peek('thrust', tick, B)) {
        buf.consume('thrust', tick, B);
        return startAttack(w, p, inp, getMove(PLAYER_OPENERS.thrust), 'thrust', true);
      }
      if (inp.held.aim) return enterAim(w, p);
      locomotion(w, p, inp, T.guardMoveSpeed, true);
      return;
    }

    case 'deflect':
      // Right after a deflect: attack → 튕기기 일섬, guard re-press → chain deflects.
      if (tryFinisherOrCounter(w, p)) return;
      {
        const g = takeGuardPress(w);
        if (g !== null) return raiseGuard(w, p, g);
      }
      if (a.t >= 6 && buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
      if (a.t >= 8 && (buf.peek('slash', tick, B) || buf.peek('thrust', tick, B))) return startOpener(w, p, inp);
      return;

    case 'blockstun':
      {
        const g = takeGuardPress(w);
        if (g !== null) return raiseGuard(w, p, g);
      }
      return;

    case 'flow':
      if (a.t >= 6 && tryFinisherOrCounter(w, p)) return;
      if (a.t >= 14 && buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
      return;

    case 'flowStep':
      if (a.t > w.win(T.flowWindow) + 4) {
        if (buf.peek('slash', tick, B) || buf.peek('thrust', tick, B)) return startOpener(w, p, inp);
        {
          const g = takeGuardPress(w);
          if (g !== null) return raiseGuard(w, p, g);
        }
      }
      return;

    case 'attack':
      return updateAttack(w, p, inp);

    case 'charge': {
      const btn = a.button ?? 'slash';
      const target = pickTarget(w, p, inp, T.softTargetRange);
      if (target) a.targetId = target.id;
      else if (len(inp.move) > 0.2) p.yaw = turnToward(p.yaw, toYaw(inp.move), 0.1);
      if (buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
      if ((!inp.held[btn] && a.t >= T.chargeMin) || a.t >= T.chargeMax) {
        const ratio = Math.min(1, a.t / T.chargeMax);
        const move = getMove(PLAYER_HEAVY[btn]);
        startAttack(w, p, inp, move, btn, false, ratio);
      }
      return;
    }

    case 'dodge':
      if (a.value !== 1 && a.t >= 3 && a.t <= 14 && buf.consume('dodge', tick, B)) {
        // Double tap: dodge → roll
        p.set('dodge', T.rollDur, { dir: a.dir, value: 1 });
        return;
      }
      if (a.t >= (a.value === 1 ? 22 : T.dodgeCancelFrom)) {
        if (tryFinisherOrCounter(w, p)) return;
        if (inp.held.aim) return enterAim(w, p);
        if (buf.peek('slash', tick, B) || buf.peek('thrust', tick, B)) return startOpener(w, p, inp);
        if (inp.held.guard && buf.peek('guard', tick, B)) return raiseGuard(w, p, takeGuardPress(w));
      }
      return;

    case 'aim':
      return updateAim(w, p, inp);

    case 'quickshot':
      if (a.t >= 12) {
        if (buf.peek('slash', tick, B) || buf.peek('thrust', tick, B)) return startOpener(w, p, inp);
        if (buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
      }
      return;

    case 'finisher':
      // Chain finishers: the next broken enemy is executed without a break in the flow.
      if (a.t >= T.finisherChainFrom) {
        const next = findFinisherTarget(w, p, a.targetId ?? -1);
        if (next && (buf.peek('slash', tick, B) || buf.peek('thrust', tick, B))) {
          const btn = consumeAttack(w);
          if (next.kind === 'hajiki') doIssen(w, p, next.target, true);
          else startFinisher(w, p, next.target, next.kind === 'flow' ? 'flow' : btn);
          w.emit({ type: 'text', text: '연쇄 피니쉬', sub: '連殺', style: 'finisher', id: p.id });
          return;
        }
        if (a.t >= a.dur - 12 && buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
      }
      return;

    case 'issen':
      if (a.t >= a.dur - 12) {
        if (tryFinisherOrCounter(w, p)) return;
        if (buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
        if (buf.peek('guard', tick, B)) return raiseGuard(w, p, takeGuardPress(w));
      }
      return;

    case 'recoil':
      // Knocked-away blade: recover in time to deflect or dodge the counter.
      if (a.t >= T.recoilCancel) {
        if (buf.peek('guard', tick, B)) return raiseGuard(w, p, takeGuardPress(w));
        if (buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
      }
      return;

    case 'hitstun':
      // Recovery roll out of light hit-stun keeps the flow going.
      if (a.t >= 10 && buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
      return;

    case 'heal':
      if (inp.pressed.dodge || inp.pressed.guard) p.set('free', Infinity);
      return;

    default:
      return;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
function locomotion(w: World, p: Fighter, inp: InputFrame, speed: number, guarding = false): void {
  const m = inp.move;
  const mag = Math.min(1, len(m));
  p.vel = scale(m, speed * mag);
  const lock = w.get(w.ps.lockTarget);
  if (lock && lock.targetable) {
    w.faceToward(p, lock.pos, T.playerTurnRate);
    // Nobody sprints sideways or backward.
    if (mag > 0.1) {
      const f = p.forward();
      const along = (m.x * f.x + m.z * f.z) / Math.max(1e-6, len(m));
      const k = along >= 0 ? T.strafeSpeed + (1 - T.strafeSpeed) * along : T.strafeSpeed + (T.backSpeed - T.strafeSpeed) * -along;
      p.vel = scale(p.vel, guarding ? Math.max(0.85, k) : k);
    }
  } else if (guarding) {
    const tgt = w.get(w.ps.softTarget);
    if (tgt) w.faceToward(p, tgt.pos, 0.2);
    else if (mag > 0.1) p.yaw = turnToward(p.yaw, toYaw(m), 0.15);
  } else if (mag > 0.1) {
    p.yaw = turnToward(p.yaw, toYaw(m), len(p.gait) > 3 ? T.runTurnRate : T.playerTurnRate);
  }
}

/** Best enemy in the input direction (or facing), for soft-lock lunges. */
export function pickTarget(w: World, p: Fighter, inp: InputFrame, range: number): Fighter | null {
  const lock = w.get(w.ps.lockTarget);
  if (lock && lock.targetable && p.distTo(lock) < range + 4) return lock;
  const dir: Vec2 = len(inp.move) > 0.25 ? norm(inp.move) : p.forward();
  let best: Fighter | null = null;
  let bestScore = Infinity;
  for (const e of w.fighters) {
    if (e.team !== 'enemy' || !e.targetable) continue;
    const to = sub(e.pos, p.pos);
    const d = len(to) - e.radius;
    if (d > range) continue;
    const ang = Math.abs(Math.atan2(dir.x * to.z - dir.z * to.x, dir.x * to.x + dir.z * to.z));
    if (ang > Math.PI * 0.6 && d > 1.8) continue;
    const score = d * (1 + ang * 1.3);
    if (score < bestScore) {
      bestScore = score;
      best = e;
    }
  }
  return best;
}

function consumeAttack(w: World): AtkBtn {
  const B = T.inputBuffer;
  const s = w.buffer.pressTick.get('slash') ?? -1;
  const t = w.buffer.pressTick.get('thrust') ?? -1;
  const slashFresh = w.buffer.peek('slash', w.tick, B);
  const thrustFresh = w.buffer.peek('thrust', w.tick, B);
  const btn: AtkBtn = slashFresh && thrustFresh ? (t > s ? 'thrust' : 'slash') : thrustFresh ? 'thrust' : 'slash';
  w.buffer.consume('slash', w.tick, B);
  w.buffer.consume('thrust', w.tick, B);
  return btn;
}

/** Finisher / flow riposte / hajiki issen take priority over normal attacks. */
function tryFinisherOrCounter(w: World, p: Fighter): boolean {
  const B = T.inputBuffer;
  if (!w.buffer.peek('slash', w.tick, B) && !w.buffer.peek('thrust', w.tick, B)) return false;
  const c = findFinisherTarget(w, p);
  if (!c) return false;
  const btn = consumeAttack(w);
  if (c.kind === 'hajiki') doIssen(w, p, c.target, true);
  else if (c.kind === 'flow') startFinisher(w, p, c.target, 'flow');
  else startFinisher(w, p, c.target, btn);
  return true;
}

function tryGale(w: World, p: Fighter, inp: InputFrame): boolean {
  const ps = w.ps;
  const ps0 = w.buffer.pressTick.get('slash') ?? -99;
  const pt0 = w.buffer.pressTick.get('thrust') ?? -999;
  const both = Math.abs(ps0 - pt0) <= 3 && w.tick - Math.max(ps0, pt0) <= 4;
  if (!(inp.pressed.gale || both)) return false;
  if (ps.resolve < T.galeCost) {
    if (inp.pressed.gale) w.emit({ type: 'text', text: '결의 부족', style: 'bad', id: p.id });
    return false;
  }
  const targets = w.fighters
    .filter((e) => e.team === 'enemy' && e.targetable && p.distTo(e) < 10)
    .sort((a, b) => p.distTo(a) - p.distTo(b))
    .slice(0, 3);
  if (targets.length === 0) return false;
  w.buffer.clear('slash');
  w.buffer.clear('thrust');
  ps.resolve -= T.galeCost;
  ps.galeTargets = targets.map((e) => e.id);
  p.set('gale', GALE_SEG * targets.length + 12);
  w.slowmo(0.5, 0.6);
  w.emit({ type: 'gale', id: p.id });
  w.emit({ type: 'text', text: '질풍참', sub: '疾風斬', style: 'issen', id: p.id });
  return true;
}

function startOpener(w: World, p: Fighter, inp: InputFrame): void {
  const btn = consumeAttack(w);
  startAttack(w, p, inp, getMove(PLAYER_OPENERS[btn]), btn, true);
}

export function startAttack(w: World, p: Fighter, inp: InputFrame, move: MoveDef, btn: AtkBtn, opener: boolean, chargeRatio = 0): void {
  const ps = w.ps;
  const target = pickTarget(w, p, inp, T.softTargetRange);
  let lunge = move.lunge * 0.3;
  // The body whips round over the first ticks of the wind-up instead of snapping to the target.
  const first = move.trackUntil ? 0.7 : 3.2;
  let dir: Vec2 | undefined;
  if (target) {
    p.yaw = turnToward(p.yaw, p.yawTo(target.pos), first);
    const gap = dist(p.pos, target.pos) - p.radius - target.radius;
    lunge = Math.max(0, Math.min(move.lunge, gap - contactGap(move)));
  } else if (len(inp.move) > 0.2) {
    p.yaw = turnToward(p.yaw, toYaw(inp.move), first);
    dir = norm(inp.move);
  }
  let postureBonus = 1;
  let dmgBonus = 1;
  if (w.tick <= ps.dodgeCounterUntil) {
    postureBonus *= 1.6;
    dmgBonus *= 1.25;
    ps.dodgeCounterUntil = -1;
    w.emit({ type: 'text', text: '회피 반격', style: 'info', id: p.id });
  }
  if (target && target.id === ps.riposteTarget && w.tick <= ps.riposteUntil) {
    postureBonus *= 2;
    ps.riposteUntil = -1;
  }
  p.set('attack', move.startup + move.active + move.recovery, {
    move,
    hit: new Set(),
    targetId: target?.id,
    dir,
    lunge,
    opener,
    button: btn,
    value: chargeRatio,
    postureBonus,
    dmgBonus,
  });
}

function updateAttack(w: World, p: Fighter, inp: InputFrame): void {
  const a = p.act;
  const m = a.move!;
  const buf = w.buffer;
  const tick = w.tick;
  const B = T.inputBuffer;

  // Slash and thrust pressed a few ticks apart: the opener turns into 질풍참.
  if (a.opener && a.t <= 4 && tryGale(w, p, inp)) return;

  // A fresh buckler press takes back a swing that has not been released yet: seeing a ring close
  // while the arm is still going up must not cost the answer.
  if (inp.pressed.guard && a.t < m.startup - 1 && m.id !== 'r_bash') return raiseGuard(w, p, takeGuardPress(w));

  // Keep holding after the light hit → wind up a charged heavy strike.
  if (a.button && !m.heavy && m.id !== 'r_bash' && a.t === m.startup + m.active + T.chargeCheck && inp.held[a.button] && !buf.peek(a.button, tick, B)) {
    p.set('charge', Infinity, { button: a.button, targetId: a.targetId });
    return;
  }

  if (a.t >= m.chainFrom) {
    if (tryFinisherOrCounter(w, p)) return;
    if (tryGale(w, p, inp)) return;
    const wantS = buf.peek('slash', tick, B);
    const wantT = buf.peek('thrust', tick, B);
    if (wantS || wantT) {
      const btn = wantS && wantT ? consumeAttack(w) : wantS ? 'slash' : 'thrust';
      const nextId = m.next?.[btn];
      if (nextId) {
        buf.consume(btn, tick, B);
        startAttack(w, p, inp, getMove(nextId), btn, false);
        return;
      }
      if (a.t >= m.cancelFrom + 4) {
        buf.consume(btn, tick, B);
        startAttack(w, p, inp, getMove(PLAYER_OPENERS[btn]), btn, true);
        return;
      }
    }
  }
  if (a.t >= m.cancelFrom) {
    if (buf.consume('dodge', tick, B)) return startDodge(w, p, inp);
    if (buf.peek('guard', tick, B) && inp.held.guard) return raiseGuard(w, p, takeGuardPress(w));
    if (inp.held.aim) return enterAim(w, p);
    if (buf.consume('quickshot', tick, B) && tryQuickshot(w, p)) return;
  }
}

/** Consume a buffered guard press; returns the tick it was pressed (deflect timing counts from the press). */
function takeGuardPress(w: World): number | null {
  const t = w.buffer.pressTick.get('guard');
  if (t === undefined || !w.buffer.consume('guard', w.tick, T.inputBuffer)) return null;
  return t;
}

/** Raise the buckler. A fresh press opens the deflect window; merely holding guard does not. */
/** The tick up to which a tapped buckler stays raised: just past the blow already on its ring. */
function keepUntil(w: World, p: Fighter): number {
  if (!w.settings.forgiving) return -1;
  let soon = Infinity;
  for (const f of w.fighters) {
    if (f.team !== 'enemy' || !f.alive) continue;
    const left = ticksToContact(w, f);
    const m = f.act.move;
    // (a swing that cannot reach is no reason to keep hiding behind the buckler)
    if (m && f.act.kind === 'attack' && !m.projectile && f.distTo(p) > m.shape.range + m.lunge + 1.5) continue;
    if (left !== null && left <= T.telegraphLead && left < soon && f.distTo(p) < 6) soon = left;
  }
  return soon === Infinity ? -1 : w.tick + Math.ceil(soon) + 2;
}

function raiseGuard(w: World, p: Fighter, pressTick: number | null): void {
  const ps = w.ps;
  ps.prevGuardStartTick = ps.guardStartTick;
  ps.guardStartTick = pressTick ?? -9999;
  if (pressTick !== null) {
    guardPressed(w);
    faceNextBlow(w, p);
    ps.guardKeep = keepUntil(w, p);
  } else ps.guardMashed = false;
  p.set('guard', Infinity);
}

function startDodge(w: World, p: Fighter, inp: InputFrame): void {
  const dir = len(inp.move) > 0.2 ? norm(inp.move) : scale(p.forward(), -1);
  w.ps.dodgePressTick = w.tick;
  p.set('dodge', T.dodgeDur, { dir });
  w.ps.draw = 0;
}

/** 흘리기 input: guard held + dodge. Side comes from the stick (default: right). */
function startFlowStep(w: World, p: Fighter, inp: InputFrame): void {
  guardPressRefund(w); // a flow attempt is its own timing test, not buckler mashing
  const r = rightOf(p.yaw);
  const lateral = inp.move.x * r.x + inp.move.z * r.z;
  const side: -1 | 1 = lateral < -0.2 ? -1 : 1;
  p.set('flowStep', T.flowStepDur, { side, dir: scale(r, side) });
}

function enterAim(w: World, p: Fighter): void {
  const ps = w.ps;
  if (w.tick - ps.lastDodgeEnd < 20 || p.is('dodge')) ps.dodgeAimSlowmo = T.dodgeAimSlowmoSec;
  ps.draw = 0;
  p.set('aim', Infinity);
}

function updateAim(w: World, p: Fighter, inp: InputFrame): void {
  const ps = w.ps;
  if (!inp.held.aim) {
    ps.draw = 0;
    ps.focusing = false;
    ps.dodgeAimSlowmo = 0;
    p.set('free', Infinity);
    return;
  }
  if (w.buffer.consume('dodge', w.tick, T.inputBuffer)) {
    ps.focusing = false;
    return startDodge(w, p, inp);
  }
  p.yaw = inp.camYaw;
  p.vel = scale(inp.move, T.aimMoveSpeed * Math.min(1, len(inp.move)));
  ps.focusing = !!(inp.held.focus || inp.held.guard) && ps.resolve > 0.02;
  const drawing = !!(inp.held.slash || inp.held.fire);
  if (drawing) {
    if (ps.arrows[ps.arrowType] > 0) ps.draw++;
    else if (inp.pressed.slash || inp.pressed.fire) w.emit({ type: 'text', text: '화살이 없다', style: 'bad', id: p.id });
  } else if (ps.draw > 0) {
    if (ps.draw >= 8) fireArrow(w, p, inp, ps.draw);
    ps.draw = 0;
  }
}

function tryQuickshot(w: World, p: Fighter): boolean {
  if (w.ps.arrows.standard <= 0) {
    w.emit({ type: 'text', text: '화살이 없다', style: 'bad', id: p.id });
    return false;
  }
  const tgt = pickTarget(w, p, w.input, 28);
  if (tgt) p.yaw = turnToward(p.yaw, p.yawTo(tgt.pos), 0.6);
  p.set('quickshot', T.quickshotDur, { targetId: tgt?.id });
  return true;
}

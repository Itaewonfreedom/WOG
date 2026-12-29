import type { Fighter } from './fighter';
import type { World } from './world';
import type { MoveDef } from './types';
import { T } from './tuning';

/** How an incoming blow may be answered (the ring's colour). */
export type TelegraphGrade = 'white' | 'blue' | 'red';

export interface Telegraph {
  grade: TelegraphGrade;
  /** Ticks until the blow lands (the first active tick). */
  left: number;
  /** 1 = ring fully open … 0 = contact. Closes at the same pace for every attack. */
  open: number;
  /** The part of `open` (0…band) during which the answer works: a fresh buckler press for
   *  white / blue (튕기기), buckler + dodge for red (흘리기). */
  band: number;
  /** The part of `open` (0…band) during which starting an attack is an issen. */
  issenBand: number;
}

/** Ticks an enemy projectile thrown from `from` metres away flies before it reaches the player. */
export const flightTicks = (m: MoveDef, metres: number): number => (Math.max(0, metres - 0.8) / T.enemyShotSpeed[m.projectile!]) * 60;

/**
 * Ticks until `f`'s pending blow or shot reaches the player (null: nothing on its way). Covers a
 * bow being drawn (draw + flight) and an arrow already in the air.
 */
export function ticksToContact(w: World, f: Fighter): number | null {
  if (f.isPlayer) return null;
  const p = w.player;
  for (const pr of w.projectiles) {
    if (pr.ownerId !== f.id || !pr.alive || pr.stuck || pr.team !== 'enemy') continue;
    const dx = p.pos.x - pr.pos.x;
    const dz = p.pos.z - pr.pos.z;
    const d = Math.hypot(dx, dz);
    const v = Math.hypot(pr.vel.x, pr.vel.z) || 1;
    // Past the player, or going wide: no longer a threat.
    if ((dx * pr.vel.x + dz * pr.vel.z) / v < 0 || Math.abs(dx * pr.vel.z - dz * pr.vel.x) / v > 0.9) continue;
    return (Math.max(0, d - 0.35) / v) * 60;
  }
  const m = f.act.move;
  if (!f.alive || f.act.kind !== 'attack' || !m || m.feint) return null;
  const left = m.startup - f.act.t;
  if (left < 0) return null;
  return m.projectile ? left + flightTicks(m, f.distTo(p)) : left;
}

/**
 * 타이밍 링: the one timing language for every enemy blow and shot. The ring starts closing
 * `telegraphLead` ticks before contact — always at the same pace, whatever the attack — and
 * touches the target circle on the contact tick. Feints have no ring.
 * `sub` is the fraction of the current tick already shown (render interpolation).
 */
export function attackTelegraph(w: World, f: Fighter, sub = 0, out?: Telegraph): Telegraph | null {
  const a = f.act;
  const m = a.kind === 'attack' ? a.move : undefined;
  const ticks = ticksToContact(w, f);
  if (ticks === null) return null;
  const left = ticks - sub;
  if (left < 0 || left > T.telegraphLead) return null;
  const t = out ?? ({} as Telegraph);
  t.grade = m?.unblockable === 'red' ? 'red' : m?.unblockable === 'blue' ? 'blue' : 'white';
  t.left = left;
  t.open = left / T.telegraphLead;
  t.band = w.win(t.grade === 'red' ? T.flowWindow : T.deflectWindow) / T.telegraphLead;
  t.issenBand = w.win(T.issenWindow) / T.telegraphLead;
  return t;
}

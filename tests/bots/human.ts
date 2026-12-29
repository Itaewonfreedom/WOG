import { Driver } from '../helpers';
import { World } from '../../src/core/world';
import { WaveDirector, type WaveDef } from '../../src/core/waves';
import { defenseOf } from '../../src/core/combat';
import type { Fighter } from '../../src/core/fighter';
import type { Button } from '../../src/core/input';

/** How good the simulated player is. */
export interface Skill {
  /** Timing error of an answer (std dev, ticks) and its mean. */
  sigma: number;
  bias: number;
  /** Chance that a blow gets no answer at all (not noticed, busy) … */
  miss: number;
  /** … or the wrong one (blocks a red, stands still for a blue). */
  wrong: number;
  /** Chance per opening that the player uses the enemy's weakness button. */
  smart: number;
  /** Ticks between the player's own attacks, and between noticing things. */
  pace: number;
  /** Chance to stop swinging when a blow is coming (else finishes the swing: greed). */
  calm: number;
}

/** First evening with the game: late and early answers, a third of the blows unanswered, slow hands. */
export const NOVICE: Skill = { sigma: 8, bias: 3, miss: 0.38, wrong: 0.25, smart: 0.45, pace: 45, calm: 0.4 };
export const CASUAL: Skill = { sigma: 5.5, bias: 1, miss: 0.2, wrong: 0.12, smart: 0.6, pace: 20, calm: 0.7 };
export const AVERAGE: Skill = { sigma: 4, bias: 0, miss: 0.1, wrong: 0.05, smart: 0.8, pace: 15, calm: 0.85 };

export interface Outcome {
  won: boolean;
  wave: number;
  deaths: number;
  ticks: number;
  damage: number;
  hits: number;
  hitsBy: Record<string, number>;
  blows: number;
  deflects: number;
  hp: number;
}

/** Plays through the real input layer with human-like limits. */
export function playHuman(seed: number, skill: Skill, opt: { waves?: WaveDef[]; maxTicks?: number; setup?: (w: World) => void } = {}): Outcome {
  const w = new World(seed);
  opt.setup?.(w);
  w.waves = opt.waves ? new WaveDirector(opt.waves) : new WaveDirector();
  w.waves.start(w);
  const d = new Driver(w);
  let s = (seed * 2654435761) >>> 0;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
  const plans = new Map<string, { at: number; act: 'guard' | 'dodge' | 'none' }>();
  let guardHold = 0;
  let cooldown = 0;
  let blows = 0;
  const hitsBy: Record<string, number> = {};
  let hits = 0;
  let seen = 0;
  const max = opt.maxTicks ?? 60 * 60 * 10;
  let i = 0;
  for (; i < max && w.mode !== 'victory' && w.mode !== 'defeat'; i++) {
    const p = w.player;
    const press: Button[] = [];
    const release: Button[] = [];
    d.move = { x: 0, z: 0 };
    if (guardHold > 0 && --guardHold === 0) {
      d.held.delete('guard');
      release.push('guard');
    }
    let threatened = false;
    for (const e of w.liveEnemies()) {
      const m = e.act.move;
      if (!e.is('attack') || !m || m.feint) continue;
      const until = m.startup - e.act.t;
      if (m.projectile || until < 0 || e.distTo(p) > m.shape.range + m.lunge + 1.2) continue;
      const key = `${e.id}:${e.serial}`;
      let plan = plans.get(key);
      if (!plan) {
        blows++;
        // Aim for the middle of the drawn window.
        const red = m.unblockable === 'red';
        const target = (red ? 7 : w.win(12) * 0.45) - skill.bias + gauss() * skill.sigma;
        let act: 'guard' | 'dodge' | 'none' = red ? 'dodge' : 'guard';
        if (rnd() < skill.miss) act = 'none';
        else if (rnd() < skill.wrong) act = red ? 'guard' : rnd() < 0.5 ? 'dodge' : 'none';
        plan = { at: Math.round(target), act };
        plans.set(key, plan);
      }
      if (until <= 24 && plan.act !== 'none' && rnd() < skill.calm) threatened = true;
      if (until !== Math.max(0, plan.at)) continue;
      if (plan.act === 'dodge') {
        press.push('dodge');
        const r = rnd() < 0.5 ? 1 : -1;
        const f = p.forward();
        d.move = { x: -f.z * r, z: f.x * r };
      } else if (plan.act === 'guard' && !d.held.has('guard')) {
        press.push('guard');
        guardHold = 14;
      }
    }
    if (!threatened && guardHold === 0 && press.length === 0) {
      const live = w.liveEnemies().filter((e) => e.targetable).sort((a, b) => a.distTo(p) - b.distTo(p));
      const tgt = live[0];
      const btn = (e: Fighter): 'slash' | 'thrust' => {
        const good = defenseOf(e, 'thrust').result === 'effective' ? 'thrust' : 'slash';
        return rnd() < skill.smart ? good : good === 'slash' ? 'thrust' : 'slash';
      };
      if (p.hp < p.maxHp * 0.45 && w.ps.resolve >= 1 && (!tgt || tgt.distTo(p) > 3.5)) d.held.add('heal');
      else {
        d.held.delete('heal');
        if (w.ps.finisherTarget !== null && cooldown <= 0) {
          press.push(btn(w.get(w.ps.finisherTarget)!));
          cooldown = skill.pace;
        } else if (tgt) {
          const gap = tgt.gapTo(p);
          if (tgt.arch?.ai.ranged && gap > 5 && w.ps.arrows.standard > 0 && cooldown <= 0) {
            press.push('quickshot');
            cooldown = 45;
          } else if (gap > 1.6) {
            const dx = tgt.pos.x - p.pos.x;
            const dz = tgt.pos.z - p.pos.z;
            const l = Math.hypot(dx, dz);
            d.move = { x: dx / l, z: dz / l };
          } else if (cooldown <= 0) {
            press.push(btn(tgt));
            cooldown = skill.pace + Math.round(rnd() * 10);
          }
        }
      }
    }
    cooldown--;
    for (const b of press) d.held.add(b);
    d.step(press, release);
    for (const b of press) if (b !== 'guard') d.held.delete(b);
    while (w.hitstop > 0) d.step();
    for (; seen < d.events.length; seen++) {
      const ev = d.events[seen];
      if (ev.type === 'hit' && ev.target === w.player.id) {
        hits++;
        const a = w.get(ev.attacker);
        const id = a?.act.move?.id ?? a?.arch?.id ?? '?';
        hitsBy[id] = (hitsBy[id] ?? 0) + 1;
      }
    }
  }
  return { won: w.mode === 'victory', wave: w.waves.index, deaths: w.mode === 'defeat' ? 1 : 0, ticks: i, damage: w.stats.damageTaken, hits, hitsBy, blows, deflects: w.stats.deflects, hp: w.player.hp };
}

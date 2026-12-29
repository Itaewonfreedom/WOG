// 사람이 할 수 있는 난이도: simulated players with human-like errors, and the rules that keep a
// mistake from snowballing.
import { describe, expect, it } from 'vitest';
import { World } from '../src/core/world';
import { WaveDirector } from '../src/core/waves';
import { applyDifficulty, type Difficulty } from '../src/core/difficulty';
import { startEnemyAttack } from '../src/core/ai';
import { attackTelegraph } from '../src/core/telegraph';
import { getMove } from '../src/core/moves';
import { T } from '../src/core/tuning';
import { duel } from './helpers';
import { CASUAL, NOVICE, playHuman, type Skill } from './bots/human';

const rate = (skill: Skill, d: Difficulty, n = 30) => {
  let won = 0;
  for (let s = 1; s <= n; s++) if (playHuman(s * 31, skill, { setup: (w) => applyDifficulty(w, d) }).won) won++;
  return won / n;
};

describe('사람이 할 수 있는 난이도', () => {
  it('보통: 타격의 절반 이상을 놓치거나 틀리는 초보도 대부분 5막을 한 번에 넘는다', () => {
    expect(rate(NOVICE, 'normal')).toBeGreaterThanOrEqual(0.8);
    expect(rate(CASUAL, 'normal')).toBeGreaterThanOrEqual(0.95);
  }, 60000);

  it('쉬움 ≥ 보통 > 어려움 (초보 기준)', () => {
    const [e, n, h] = (['easy', 'normal', 'hard'] as const).map((d) => rate(NOVICE, d, 20));
    expect(e).toBeGreaterThanOrEqual(n - 0.05);
    expect(n).toBeGreaterThan(h + 0.2);
  }, 60000);
});

describe('실수가 눈덩이처럼 불어나지 않는다', () => {
  it('맞은 직후에는 다른 타격에 또 맞지 않는다 (숨 돌릴 틈), 그 뒤에는 다시 맞는다', () => {
    const { w, d, e } = duel('ronin', 2.0);
    applyDifficulty(w, 'normal');
    const hit = () => d.count('hit');
    startEnemyAttack(w, e, getMove('ro_cut1'));
    d.tick(getMove('ro_cut1').startup + 2);
    expect(hit()).toBe(1);
    startEnemyAttack(w, e, getMove('ro_cut2')); // lands inside the grace period
    d.tick(getMove('ro_cut2').startup + 2);
    expect(hit()).toBe(1);
    d.tick(T.mercyTicks);
    startEnemyAttack(w, e, getMove('ro_cut1'));
    d.tick(getMove('ro_cut1').startup + 2);
    expect(hit()).toBe(2);
  });

  it('숨 돌릴 틈에도 튕기기는 성공한다', () => {
    const { w, d, e } = duel('ronin', 2.0);
    w.ps.mercyUntil = w.tick + 200;
    const m = getMove('ro_cut1');
    startEnemyAttack(w, e, m);
    d.tick(m.startup - 5);
    d.press('guard');
    d.tick(8);
    expect(d.has('deflect')).toBe(true);
  });

  it('칼을 휘두르기 시작했어도 아직 나가지 않았으면 방패로 거두어 튕길 수 있다', () => {
    const { w, d, e } = duel('ronin', 2.0);
    const m = getMove('ro_cut1');
    startEnemyAttack(w, e, m);
    d.tick(m.startup - 10);
    d.press('thrust');
    d.tick(2);
    expect(w.player.act.kind).toBe('attack');
    d.release('thrust');
    d.press('guard');
    d.tick(1);
    expect(w.player.act.kind).toBe('guard');
    d.tick(9);
    expect(d.has('deflect')).toBe(true);
  });

  it('보통: 파란 공격도 방패를 들고 있으면 절반만 아프고 길게 비틀거리지 않는다', () => {
    const run = (dif: Difficulty) => {
      const { w, d, e } = duel('ronin', 3.0);
      applyDifficulty(w, dif);
      d.press('guard');
      d.tick(60);
      startEnemyAttack(w, e, getMove('ro_lunge'));
      d.tick(getMove('ro_lunge').startup + 3);
      return { lost: (w.player.maxHp - w.player.hp) / w.settings.enemyDamage, kind: w.player.act.kind };
    };
    expect(run('normal')).toEqual({ lost: expect.closeTo(10, 5), kind: 'hitstun' });
    expect(run('hard')).toEqual({ lost: expect.closeTo(20, 5), kind: 'stagger' });
  });

  it('쓰러진 막에서 다시 시작할 수 있다', () => {
    const w = new World(1);
    w.waves = new WaveDirector();
    w.waves.start(w, 3);
    expect(w.waves.index).toBe(3);
    expect(w.waves.current!.title).toContain('四');
  });
});

describe('검수 1회차 회귀', () => {
  it('제때 누른 방패는 어느 쪽에서 온 타격이든 튕기고 그쪽을 본다 · 들고만 있는 방패는 정면만 막는다', () => {
    for (const deg of [0, 80, 140, 180]) {
      const a = (deg * Math.PI) / 180;
      const make = () => {
        const r = duel('ronin', 2.0);
        r.e.pos = { x: Math.sin(a) * 2, z: Math.cos(a) * 2 };
        r.e.prevPos = { ...r.e.pos };
        r.e.yaw = a + Math.PI;
        return r;
      };
      const m = getMove('ro_cut1');
      const t = make();
      startEnemyAttack(t.w, t.e, m);
      t.d.tick(m.startup - 6);
      t.d.press('guard');
      t.d.tick(8);
      expect(t.d.has('deflect'), `${deg}°`).toBe(true);
      expect(t.d.texts()).not.toContain('늦었다');
      expect(t.w.player.angleTo(t.e.pos), `${deg}°`).toBeLessThan(0.2);
      if (deg < 90) continue;
      const h = make();
      h.d.press('guard');
      h.d.tick(60);
      h.w.player.yaw = 0;
      startEnemyAttack(h.w, h.e, m);
      for (let i = 0; i < m.startup + 2; i++) {
        h.w.player.yaw = 0;
        h.d.tick(1);
      }
      expect(h.d.has('hit'), `held ${deg}°`).toBe(true);
    }
  });

  it('방패 무사에게 튕겨도 뒤이은 찌르기를 막을 방법이 남아 있다', () => {
    const m = getMove('sh_stab');
    for (const at of [8, 14, 20, 26, 30]) {
      let saved = false;
      for (let wait = 0; wait < 30 && !saved; wait++) {
        const { w, d, e } = duel('shield', 1.8);
        startEnemyAttack(w, e, m);
        d.tick(at);
        d.tap('slash');
        d.tick(wait);
        d.press('guard');
        d.tick(m.startup);
        saved = d.has('deflect') && !d.events.some((ev) => ev.type === 'hit' && ev.target === w.player.id);
      }
      expect(saved, `slash at ${at}`).toBe(true);
    }
  });

  it('회복 키를 누른 채 방패를 눌러도 방패가 올라간다', () => {
    const { w, d, e } = duel('ronin', 2.0);
    w.player.hp = 40;
    w.ps.resolve = 2;
    const m = getMove('ro_cut1');
    startEnemyAttack(w, e, m);
    d.press('heal');
    d.tick(m.startup - 8);
    d.press('guard');
    d.tick(8);
    expect(d.has('deflect')).toBe(true);
    expect(w.player.hp).toBe(40);
  });

  it('경직이 풀리며 올라간 방패는 오래전 연타 판정을 물려받지 않는다', () => {
    const { w, d, e } = duel('ronin', 2.0);
    for (let i = 0; i < 5; i++) {
      d.tap('guard');
      d.tick(2);
    }
    expect(w.ps.guardMashed).toBe(true);
    d.tick(400);
    w.player.set('hitstun', T.hitstun);
    const m = getMove('ro_cut2');
    startEnemyAttack(w, e, m);
    e.act.t = m.startup - T.hitstun - 6;
    d.tick(T.hitstun - 1);
    d.press('guard');
    d.tick(8);
    expect(d.has('deflect')).toBe(true);
  });

  it('연격의 마지막 타(회전베기)는 튕기기 자세를 깨뜨린다', () => {
    const { w, d, e } = duel('ronin', 1.8);
    e.set('guard', Infinity, { value: 1 });
    e.brain!.guardTimer = 999;
    w.player.set('attack', 46, { move: getMove('r_s4'), hit: new Set(), targetId: e.id, lunge: 0 });
    d.tick(20);
    expect(d.texts()).not.toContain('튕겨냈다');
    expect(w.player.act.kind).not.toBe('recoil');
  });
});

describe('화살도 링으로 읽는다', () => {
  it('궁수의 링은 화살이 날아오는 동안에도 끊김 없이 닫히고, 띠에서 누르면 화살이 튕긴다', () => {
    for (const dist of [6, 13]) {
      const { w, d, e } = duel('archer', dist);
      applyDifficulty(w, 'normal');
      startEnemyAttack(w, e, getMove('ac_shot'));
      let last = 2;
      let pressed = false;
      let gaps = 0;
      for (let i = 0; i < 160 && !d.has('deflect') && !d.has('hit'); i++) {
        d.tick(1);
        const tg = attackTelegraph(w, e);
        if (tg) {
          expect(tg.open, `${dist}m`).toBeLessThan(last + 0.03); // never opens again
          last = tg.open;
          if (!pressed && tg.open <= tg.band * 0.6) {
            pressed = true;
            d.press('guard');
          }
        } else if (last < 1.5) gaps++;
      }
      expect(pressed, `${dist}m`).toBe(true);
      expect(gaps, `${dist}m`).toBeLessThanOrEqual(1);
      expect(d.has('deflect'), `${dist}m`).toBe(true);
    }
  });
});

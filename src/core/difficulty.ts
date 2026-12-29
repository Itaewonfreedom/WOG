import type { World } from './world';

export type Difficulty = 'easy' | 'normal' | 'hard';

/**
 * 난이도 프리셋. "보통" is tuned so that an ordinary player who misses or misjudges about a third
 * of the blows still gets through every act; the raw rules of the design document are "어려움".
 */
export const DIFFICULTY: Record<Difficulty, { windowScale: number; enemyDamage: number; forgiving: boolean; fullWaves: boolean }> = {
  easy: { windowScale: 2, enemyDamage: 0.35, forgiving: true, fullWaves: false },
  normal: { windowScale: 1.5, enemyDamage: 0.6, forgiving: true, fullWaves: false },
  hard: { windowScale: 1, enemyDamage: 1, forgiving: false, fullWaves: true },
};

export function applyDifficulty(w: World, d: Difficulty): void {
  Object.assign(w.settings, DIFFICULTY[d]);
}

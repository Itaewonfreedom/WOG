// 카메라 · 조준 · 도트 배율: things the player feels directly in the controls.
import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { CameraRig } from '../src/render/camera';
import { TimingRings } from '../src/render/timing-ring';
import { World } from '../src/core/world';
import { startEnemyAttack } from '../src/core/ai';
import { getMove } from '../src/core/moves';
import { Driver } from './helpers';

type Opts = Parameters<CameraRig['update']>[2];
const opts = (o: Partial<Opts> = {}): Opts => ({ aiming: false, lockTarget: null, crowd: 0, moveDir: null, slowmo: false, ...o });
const wrapPi = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const viewYaw = (c: CameraRig) => {
  const d = new THREE.Vector3();
  c.camera.getWorldDirection(d);
  return Math.atan2(d.x, d.z);
};
const player = new THREE.Vector3(0, 0, 0);

describe('락온 활 조준', () => {
  it('어느 거리에서든 조준점이 락온한 적의 가슴에 얹힌다', () => {
    for (const hz of [30, 144]) for (const dist of [3, 6, 12, 20]) {
      const cam = new CameraRig(16 / 9);
      cam.reset(0, player);
      const e = new THREE.Vector3(Math.sin(0.7) * dist, 0, Math.cos(0.7) * dist);
      for (let i = 0; i < hz * 2; i++) cam.update(1 / hz, player, opts({ lockTarget: e }));
      for (let i = 0; i < hz * 1; i++) cam.update(1 / hz, player, opts({ lockTarget: e, aiming: true }));
      const o = new THREE.Vector3();
      const d = new THREE.Vector3();
      cam.aimRay(o, d);
      const chest = e.clone().setY(1.15);
      const miss = chest.clone().sub(o).cross(d).length();
      expect(miss, `${hz}Hz ${dist}m`).toBeLessThan(0.25);
    }
  });

  it('직접 겨누면(시점 입력) 자동으로 끌어가지 않는다', () => {
    const cam = new CameraRig(16 / 9);
    cam.reset(0, player);
    const e = new THREE.Vector3(0, 0, 8);
    for (let i = 0; i < 120; i++) cam.update(1 / 60, player, opts({ lockTarget: e, aiming: true }));
    const v0 = viewYaw(cam);
    for (let i = 0; i < 30; i++) {
      cam.look2(8, 0);
      cam.update(1 / 60, player, opts({ lockTarget: e, aiming: true }));
    }
    expect(Math.abs(wrapPi(viewYaw(cam) - v0) + 30 * 8 * cam.sensitivity)).toBeLessThan(0.03);
  });
});

describe('조준 유지와 조작 방향', () => {
  it('조준 중 회피했다가 다시 겨눠도 보던 곳과 높이가 그대로다', () => {
    const cam = new CameraRig(16 / 9);
    cam.reset(0, player);
    const threat = new THREE.Vector3(0.3, 0, 8);
    for (let i = 0; i < 40; i++) cam.update(1 / 60, player, opts({ aiming: true, threat }));
    cam.look2(0, -40);
    for (let i = 0; i < 120; i++) cam.update(1 / 60, player, opts({ aiming: true, threat }));
    const [v0, p0] = [viewYaw(cam), cam.pitch];
    for (let i = 0; i < 24; i++) cam.update(1 / 60, player, opts({ threat }));
    for (let i = 0; i < 30; i++) cam.update(1 / 60, player, opts({ aiming: true, threat }));
    expect(Math.abs(wrapPi(viewYaw(cam) - v0))).toBeLessThan(0.02);
    expect(Math.abs(cam.pitch - p0)).toBeLessThan(0.02);
  });

  it('추적이 끝나는 순간 조작 방향이 한 프레임에 꺾이지 않고 부드럽게 화면 쪽으로 맞춰진다', () => {
    for (const hz of [30, 60, 144]) {
      const cam = new CameraRig(16 / 9);
      cam.reset(0, player);
      const threat = new THREE.Vector3(0, 0, 5);
      for (let i = 0; i < hz * 4; i++) cam.update(1 / hz, player, opts({ threat }));
      const gap = Math.abs(wrapPi(viewYaw(cam) - cam.yaw));
      expect(gap).toBeGreaterThan(0.4);
      let last = cam.yaw;
      let worst = 0;
      for (let i = 0; i < hz; i++) {
        cam.look2(0.2, 0);
        cam.update(1 / hz, player, opts({ threat }));
        worst = Math.max(worst, Math.abs(wrapPi(cam.yaw - last)) * hz);
        last = cam.yaw;
      }
      expect(worst, `${hz}Hz rad/s`).toBeLessThan(6);
      expect(Math.abs(wrapPi(viewYaw(cam) - cam.yaw)), `${hz}Hz`).toBeLessThan(0.03);
    }
  });

  it('다시 시작하면 카메라가 이전 위치에서 날아오지 않는다', () => {
    const cam = new CameraRig(16 / 9);
    const far = new THREE.Vector3(15, 0, 12);
    for (let i = 0; i < 200; i++) cam.update(1 / 60, far, opts({ aiming: true }));
    const start = new THREE.Vector3(0, 0, -7);
    cam.reset(0, start);
    cam.update(1 / 60, start, opts());
    const first = cam.camera.position.clone();
    for (let i = 0; i < 200; i++) cam.update(1 / 60, start, opts());
    expect(first.distanceTo(cam.camera.position)).toBeLessThan(0.5);
  });
});

describe('타이밍 링 크기', () => {
  it('카메라 바로 앞의 적이든 세로 화면이든 링이 화면을 넘치지 않고 안쪽 원이 다 보인다', () => {
    for (const aspect of [16 / 9, 390 / 844]) for (const z of [-3, -4, 1.5, 3]) {
      const w = new World(3);
      w.player.pos = { x: 0, z: 0 };
      const e = w.spawn('ronin', { x: 0.2, z }, 0);
      e.brain!.aware = false;
      e.brain!.cooldown = 1e9;
      startEnemyAttack(w, e, getMove('ro_lunge'));
      e.brain!.aware = false;
      new Driver(w).tick(10);
      const cam = new CameraRig(aspect);
      cam.reset(0, player);
      cam.update(1 / 60, player, opts());
      cam.camera.updateMatrixWorld();
      const rings = new TimingRings();
      rings.update(w, cam.camera, 270, () => new THREE.Vector3(0.2, 0, z));
      const m = rings.group.children[0] as THREE.Mesh;
      const local = m.position.clone().applyMatrix4(cam.camera.matrixWorldInverse);
      const tanY = Math.tan((cam.camera.fov * Math.PI) / 360);
      const name = `${aspect.toFixed(2)} z=${z}`;
      expect(local.z, name).toBeLessThan(0);
      for (const [c, t] of [[local.x, tanY * aspect], [local.y, tanY]] as const) {
        const r = m.scale.x / (-local.z * t);
        expect(r, name).toBeLessThanOrEqual(0.45);
        expect(Math.abs(c / (-local.z * t)) + r * 0.36, name).toBeLessThan(1);
      }
    }
  });
});

describe('세로 화면', () => {
  it('휴대폰을 세워도 맞선 두 사람이 화면 안에 있다 (거리 1.5~5m, 추적 중)', () => {
    for (const aspect of [390 / 844, 0.6, 16 / 9]) {
      for (const dist of [1.6, 3, 5]) {
        const cam = new CameraRig(aspect);
        const player = new THREE.Vector3(0, 0, 0);
        const enemy = new THREE.Vector3(0.4, 0, dist);
        cam.reset(0, player);
        for (let i = 0; i < 240; i++) cam.update(1 / 60, player, { aiming: false, lockTarget: enemy, crowd: 1, moveDir: null, slowmo: false });
        cam.camera.updateMatrixWorld();
        for (const [who, at] of [['레인저', player], ['적', enemy]] as const)
          for (const y of [0.2, 1.0, 1.7]) {
            const p = at.clone().setY(y).project(cam.camera);
            expect(Math.abs(p.x), `${who} ${aspect.toFixed(2)} ${dist}m y${y} x=${p.x.toFixed(2)}`).toBeLessThan(0.92);
            expect(Math.abs(p.y), `${who} ${aspect.toFixed(2)} ${dist}m y${y} y=${p.y.toFixed(2)}`).toBeLessThan(0.98);
          }
      }
    }
  });
});

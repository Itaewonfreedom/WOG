import * as THREE from 'three';
import type { World } from '../core/world';
import { attackTelegraph, type Telegraph } from '../core/telegraph';
import { T } from '../core/tuning';

/** The ring is drawn as if contact were this many ticks sooner, so pressing "on touch" (display
 *  latency + the tick it takes an input to reach the simulation) still lands inside the window. */
const VISUAL_LEAD = 2;
/** World radius of a fully open ring / of the target circle (metres at size 1). */
const R_MAX = 1.2;
const R_TARGET = 0.5; // fraction of R_MAX

/** Screen-edge placement of rings whose attacker is out of view (NDC limits, depth in metres). */
const EDGE_X = 0.86;
const EDGE_Y = 0.8;
const EDGE_DEPTH = 5;

const COLORS = { white: new THREE.Color(0xfff6e0), blue: new THREE.Color(0x59b8ff), red: new THREE.Color(0xff3b2a) };

const VERT = `varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FRAG = `
  varying vec2 vUv;
  uniform float uOpen, uBand, uIssen, uLine, uAlpha;
  uniform vec3 uColor;
  void main(){
    float r = length(vUv);
    float R0 = ${R_TARGET.toFixed(3)};
    float span = 0.96 - R0;
    float rc = R0 + span * uOpen;          // the closing ring
    float rb = R0 + span * uBand;          // outer edge of the answer window
    float target = step(abs(r - R0), uLine * 0.8);
    // The window is a light checker of dots (never hides the fighter inside the ring).
    vec2 cell = floor(gl_FragCoord.xy);
    float checker = mod(cell.x + cell.y, 2.0);
    float band = step(R0 + 2.0 * uLine, r) * step(r, rb) * 0.16 * checker;
    bool inWindow = uOpen <= uBand;
    float ring = step(abs(r - rc), uLine * (inWindow ? 1.7 : 1.2));
    // Inside the window the hue stays (it says HOW to answer); the ring gets thicker instead.
    vec3 col = uColor;
    if (ring > 0.5) col = uOpen <= uIssen ? vec3(1.0, 0.82, 0.25) : inWindow ? mix(uColor, vec3(1.0), 0.2) : uColor;
    float a = max(max(target * (inWindow ? 0.9 : 0.6), band), ring);
    if (a <= 0.0) discard;
    gl_FragColor = vec4(col, a * uAlpha);
  }`;

interface Item {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  used: boolean;
  /** 0 waiting its turn … 1 the next blow to land (eased, so the hand-over is not a jump). */
  k: number;
}

/**
 * 타이밍 링: one billboard per attacking enemy. A ring closes at a constant pace onto a target
 * circle and touches it when the blow lands; the shaded band is the window in which the answer
 * (buckler for white / blue, flow or dodge for red) works. Colour = how the blow may be answered.
 */
export class TimingRings {
  readonly group = new THREE.Group();
  private readonly geo = new THREE.PlaneGeometry(2, 2);
  private readonly items = new Map<number, Item>();
  private readonly tg = {} as Telegraph;
  /** The attacker whose blow lands first (-1: nobody is attacking). */
  firstId = -1;
  private readonly pos = new THREE.Vector3();
  private readonly inv = new THREE.Matrix4();

  private item(id: number): Item {
    let it = this.items.get(id);
    if (!it) {
      const mat = new THREE.ShaderMaterial({
        uniforms: { uOpen: { value: 1 }, uBand: { value: 0 }, uIssen: { value: 0 }, uLine: { value: 0.02 }, uAlpha: { value: 1 }, uColor: { value: new THREE.Color() } },
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.geo, mat);
      mesh.renderOrder = 50;
      mesh.frustumCulled = false;
      this.group.add(mesh);
      it = { mesh, mat, used: false, k: -1 };
      this.items.set(id, it);
    }
    return it;
  }

  /**
   * `rootOf` gives the drawn (interpolated) position of a fighter; `frameHeight` is the height
   * of the rendered frame in dots (lines stay about 1½ dots wide at any distance).
   */
  update(w: World, camera: THREE.PerspectiveCamera, frameHeight: number, rootOf: (id: number) => THREE.Vector3 | null, dt = 1 / 60): void {
    for (const it of this.items.values()) it.used = false;
    const p11 = camera.projectionMatrix.elements[5];
    // The blow that lands first owns the full-size ring; later ones wait as a smaller, fainter one.
    this.firstId = -1;
    let soonest = Infinity;
    for (const f of w.fighters) {
      const tg = attackTelegraph(w, f, w.alpha - 1, this.tg);
      // (a blow frozen on its contact is over: the next one takes the lead)
      if (tg && tg.left < soonest && !(w.hitstop > 0 && tg.left <= 0.01)) {
        soonest = tg.left;
        this.firstId = f.id;
      }
    }
    for (const f of w.fighters) {
      // Same clock as the poses: the frame shows tick − 1 + alpha.
      const tg = attackTelegraph(w, f, w.alpha - 1, this.tg);
      if (!tg) continue;
      const root = rootOf(f.id);
      if (!root) continue;
      const it = this.item(f.id);
      it.used = true;
      const first = f.id === this.firstId;
      const goal = first ? 1 : 0;
      if (it.k < 0) it.k = goal;
      else it.k += Math.max(-dt * 8, Math.min(dt * 8, goal - it.k));
      let size = R_MAX * f.size * (0.6 + 0.4 * it.k);
      it.mesh.visible = true;
      it.mesh.position.set(root.x, root.y + 1.05 * f.size, root.z);
      // An attacker outside the view: its ring slides to the screen edge on that side (smaller),
      // so a blow from behind or from the flank is never unannounced.
      const v = this.pos.copy(it.mesh.position).applyMatrix4(this.inv.copy(camera.matrixWorld).invert());
      const tanY = 1 / p11;
      const tanX = tanY * camera.aspect;
      const nx = v.z < -0.05 ? v.x / (-v.z * tanX) : NaN;
      const ny = v.z < -0.05 ? v.y / (-v.z * tanY) : NaN;
      // Close to the camera the ring would outgrow the screen: at most 40% of its half-size.
      const depth = Math.max(0.05, -v.z);
      const cap = 0.4 * depth * Math.min(tanX, tanY);
      size = Math.min(size, cap);
      // In view = the whole target circle is on screen, not just its centre.
      const tx = (size * R_TARGET) / (depth * tanX);
      const ty = (size * R_TARGET) / (depth * tanY);
      if (!(Math.abs(nx) + tx < EDGE_X && Math.abs(ny) + ty < EDGE_Y)) {
        // Direction on screen (for a point behind the camera: the side it is on, pushed outward).
        let dx = v.x;
        let dy = v.z < -0.05 ? v.y : Math.min(v.y, -0.2 * Math.abs(v.x) - 0.01);
        const l = Math.hypot(dx / tanX, dy / tanY) || 1;
        dx /= tanX * l;
        dy /= tanY * l;
        const k = Math.min(EDGE_X / Math.max(1e-6, Math.abs(dx)), EDGE_Y / Math.max(1e-6, Math.abs(dy)));
        it.mesh.position.set(dx * k * tanX * EDGE_DEPTH, dy * k * tanY * EDGE_DEPTH, -EDGE_DEPTH).applyMatrix4(camera.matrixWorld);
        size = Math.min(0.42, 0.2 * EDGE_DEPTH * Math.min(tanX, tanY) * 1.2);
      }
      // Far attackers (archers): never smaller than a tenth of the frame height.
      else size = Math.max(size, 0.1 * -v.z * tanY);
      it.mesh.quaternion.copy(camera.quaternion);
      it.mesh.scale.setScalar(size);
      const u = it.mat.uniforms;
      const lead = T.telegraphLead;
      u.uOpen.value = Math.max(0, tg.left - VISUAL_LEAD) / lead;
      // The drawn window ends at the (shifted) touch and starts where a press begins to work.
      u.uBand.value = Math.max(0, tg.band - VISUAL_LEAD / lead);
      u.uIssen.value = Math.max(0, tg.issenBand - VISUAL_LEAD / lead);
      (u.uColor.value as THREE.Color).copy(COLORS[tg.grade]);
      // Fade in over the first few ticks the ring exists.
      u.uAlpha.value = Math.min(1, (lead - tg.left) / 4 + 0.35) * (0.6 + 0.4 * it.k);
      const dist = this.pos.copy(it.mesh.position).sub(camera.position).length();
      const dot = (2 * dist) / (p11 * frameHeight);
      u.uLine.value = Math.min(0.08, (1.5 * dot) / 2 / size);
    }
    for (const [id, it] of this.items) {
      if (it.used) continue;
      it.k = -1;
      // Views come and go with the fighters: drop rings of fighters that no longer exist.
      if (!w.get(id)) {
        this.group.remove(it.mesh);
        it.mat.dispose();
        this.items.delete(id);
      } else it.mesh.visible = false;
    }
  }

  /** Is a ring showing for this fighter (or, without an id, for anyone)? */
  active(id?: number): boolean {
    return id === undefined ? this.firstId >= 0 : !!this.items.get(id)?.used;
  }

  clear(): void {
    this.firstId = -1;
    for (const it of this.items.values()) {
      this.group.remove(it.mesh);
      it.mat.dispose();
    }
    this.items.clear();
  }
}

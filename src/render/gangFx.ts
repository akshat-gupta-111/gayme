import * as THREE from 'three';
import type { Fight } from '../sim/fight';
import { isGang, JOKE } from '../sim/gangData';
import type { FighterId } from '../sim/types';
import type { Emit, Glsl } from './attacks';
import type { FighterView } from './fighterView';
import { ELEPHANT, sign, solid } from './gangAttacks';
import { ball, cyl, paint, ring, type Geo } from './kit';
import { MAT as M } from './textures';

/* What stays on a fighter for a while: in love, blinded, in the dark, earpods in, dressed as a priest, or one leg short. It only reads the fight. */
type Sign = ReturnType<typeof sign>;
interface Worn { o: THREE.Group; love: Sign; sun: Sign; pods: Sign; priest: THREE.Group; aura: THREE.ShaderMaterial; ghost: THREE.Mesh; trunk: THREE.Group; leg: boolean }
export class GangFx {
  private group = new THREE.Group(); private w: Worn[] = []; private head = new THREE.Vector3(); private seen: [FighterView | null, FighterView | null] = [null, null];
  constructor(scene: THREE.Scene, glsl: Glsl, private emit: Emit) {
    scene.add(this.group); this.group.visible = false;
    for (let i = 0; i < 2; i++) {
      const o = new THREE.Group(), add = <T extends THREE.Object3D>(q: T): T => { q.visible = false; o.add(q); return q; };
      const cloth: Geo[] = [paint(new THREE.CylinderGeometry(0.27, 0.42, 0.82, 20, 1, true).translate(0, 0.5, 0), 0xfff8ea, M.linen), ring(0.415, 0.03, 0, 0, 0, 0xff7a1a, M.linen, 30).rotateX(Math.PI / 2).translate(0, 0.1, 0), paint(new THREE.TorusGeometry(0.29, 0.06, 8, 26).rotateX(Math.PI / 2 - 0.5).scale(1.1, 1.25, 1).translate(0, 1.32, 0), 0xff7a1a, M.linen), ...Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * 6.283; return ball(0.055, Math.cos(a) * 0.25, 1.24 + Math.sin(a) * 0.13 - 0.1, 0.24 + Math.sin(a) * 0.05, k % 2 ? 0xffb02a : 0xff7a1a, M.linen, 7); }), cyl(0.05, 0.05, 0.02, 0, 0.93, 0.28, 0xe03a2a, M.linen, 10)];
      const aura = glsl('void main(){ float f=pow(1.-abs(dot(n,v)),2.2); gl_FragColor=vec4(mix(vec3(1.,.55,.15),vec3(1.,.95,.6),f)*f*(.8+.2*sin(t*8.+u.y*20.))*k,1.); }', {}), ghost = add(new THREE.Mesh(new THREE.SphereGeometry(0.95, 22, 16).scale(0.8, 1.25, 0.8).translate(0, 1.05, 0), aura));
      this.w.push({ o, love: add(sign('😍', 0.62)), sun: add(sign('😵', 0.62)), pods: add(sign('🎧', 0.6)), priest: add(solid(cloth, 0xffd090, 0.008)), aura, ghost, trunk: add(solid(ELEPHANT(false), 0xb8ccff)), leg: false }); this.group.add(o);
    }
  }
  /** behind the versus card */
  prewarm(ids: readonly FighterId[], draw: () => void): THREE.Texture[] {
    if (!ids.some(isGang)) return []; this.group.visible = true; const all: THREE.Object3D[] = this.w.flatMap((w) => [w.love, w.sun, w.pods, w.priest, w.ghost, w.trunk]); for (const o of all) { o.visible = true; o.traverse((q) => { q.frustumCulled = false; }); } draw(); for (const o of all) o.visible = false; this.group.visible = false;
    return this.w.flatMap((w) => [w.love, w.sun, w.pods].map((s) => s.material.map!));
  }
  update(f: Fight, views: FighterView[], clock: number, dt: number, hidden: boolean): void {
    this.group.visible = !hidden && !f.scene;
    for (let i = 0; i < 2; i++) {
      const p = f.fighters[i], v = views[i], w = this.w[i]; if (this.seen[i] !== v) { this.seen[i] = v; w.leg = false; }
      // the leg that is flying is not on him
      if (p.id === 'akshat') { const off = !f.scene && f.entities.some((e) => e.kind === 'leg' && e.owner === i && !e.spent); if (off !== w.leg) { w.leg = off; v.model.bones.thighL.scale.setScalar(off ? 0.02 : 1); } }
      // carried in two arms, then thrown head first. The root is set afresh every frame
      if (p.id === 'anmol' && !f.scene) { const e = f.entities.find((q) => q.kind === 'kohli' && q.owner === i && !q.spent), R = v.model.root; if (e && e.t > 0.3) { const fly = e.t >= JOKE.throwAt, k = Math.min(1, (e.t - 0.3) * 9), d = e.amp || 1; R.rotation.set(0, d * (fly ? 0.5 : 0.1), -d * (fly ? 1.5 : 1.4 * k)); R.position.x -= d * 1.15 * k; R.position.y += (fly ? 0.7 : 1.2) * k; if (!fly) R.position.z += 0.2 * k; } }
      if (p.id === 'akshat' && !f.scene && f.entities.some((e) => e.kind === 'coffee' && e.owner === i && !e.spent)) { const R = v.model.root; R.position.x += Math.sin(clock * 71) * 0.06; R.position.y += Math.abs(Math.sin(clock * 34)) * 0.14; R.rotation.z += Math.sin(clock * 47) * 0.16; }
      // swallowed: nothing of them is to be seen until they are spat out
      if (!f.scene && f.entities.some((e) => e.kind === 'gulp' && e.owner !== i && e.hits === 1 && !e.spent)) v.model.root.scale.setScalar(0.001);
      if (!this.group.visible) continue; const up = p.state !== 'down' && p.state !== 'dead', x = v.model.root.position.x, y = v.model.root.position.y; v.model.bones.head.getWorldPosition(this.head); const H = this.head;
      const over = (s: Sign, on: boolean, k: number): void => { s.visible = on; if (on) { s.position.set(H.x, H.y + 0.66 + Math.sin(clock * 5) * 0.05, 0.3); s.rotation.z = Math.sin(clock * 6 + i) * 0.16; s.scale.setScalar(Math.min(1, k * 5)); } };
      over(w.love, up && p.charm > 0, p.charm); over(w.sun, up && p.blind > 0 && p.charm <= 0, p.blind); const pods = up && p.shield > 0 && p.id === 'kushal', holy = up && p.shield > 0 && p.id === 'abhishek'; over(w.pods, pods, p.shield);
      w.priest.visible = holy; w.ghost.visible = pods || holy; if (holy) { w.priest.position.set(x, y, 0); w.priest.scale.setScalar(v.size); w.priest.rotation.y = v.model.root.rotation.y; }
      if (w.ghost.visible) { w.ghost.position.set(x, y, 0); w.aura.uniforms.t.value = clock; w.aura.uniforms.k.value = Math.min(1, p.shield * 4) * (pods ? 0.8 : 1.1); }
      if (dt <= 0) continue;
      if (p.charm > 0 && Math.random() < 0.35) this.emit({ x: x + (Math.random() - 0.5) * 0.9, y: H.y + 0.1, z: 0.2, vy: 1.3, life: 0.7, s0: 0.16, s1: 0.03 }, Math.random() < 0.5 ? 0xff5a9a : 0xffc0dc);
      if (p.dark > 0) for (let q = 0; q < 2; q++) this.emit({ x: x + (Math.random() - 0.5) * 1.5, y: Math.random() * 2, z: 0.5, vy: 0.5, life: 0.6, s0: 0.35, s1: 0.8, add: 0, shape: 1, a: 0.6 }, Math.random() < 0.5 ? 0x150a28 : 0x3a1a70);
      if (pods && Math.random() < 0.2) this.emit({ x: H.x + (Math.random() - 0.5), y: H.y + 0.2, vy: 1.1, life: 0.7, s0: 0.13, s1: 0.04 }, 0xc8a8ff);
    }
  }
}

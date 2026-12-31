import type { Fight } from './fight';
import type { Entity, EntityKind, Fighter, Law } from './types';
import { DT, WALL } from './tuning';
import { GANG_MOVES, isGang, JOKE, type GangId } from './gangData';

/**
 * The gang: nine friends and their attacks. Same rules as fight.ts, which calls in here for everybody who is not a scientist:
 * no chance, no clock, no drawing. What each attack does is told in meta/gang.ts, and how it looks is in render/gangAttacks.ts.
 */
export { isGang, JOKE } from './gangData';
const J = JOKE, clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

export function gangRelease(s: Fight, f: Fighter, o: Fighter, law: Law, base: Pick<Entity, 'owner' | 'power' | 'law'>): void {
  const d = f.face, at = (q: number) => clamp(o.x, -WALL + q, WALL - q), more = base.power > 1 ? 1.25 : 1;
  const shot = (kind: EntityKind, v: number, life = 1.1, x: Partial<Entity> = {}) => s.add(kind, { ...base, x: f.x + d * 0.7, y: 1.1, vx: d * v, life, ...x });
  switch (`${f.id as GangId}.${law}` as const) {
    case 'anmol.force': shot('burp', 13.5); break;
    case 'anmol.field': s.add('fart', { ...base, x: clamp(f.x + d * Math.min(2.6, Math.abs(o.x - f.x)), -WALL, WALL), y: 0.9, life: 3.3 }); break;
    case 'anmol.frame': shot('coin', 14.5); break;

    case 'akshat.force': shot('leg', 15.5); f.hp = Math.max(1, f.hp - J.legHurt); s.say({ type: 'oops', side: f.side, what: 'leg' }); break;
    case 'akshat.field': s.add('coffee', { ...base, x: f.x, y: 1.1, life: 1.35 }); break;
    case 'akshat.frame': s.add('cute', { ...base, x: f.x, y: 1.4, life: 0.55 }); break;

    case 'khush.force': shot('scheme', 14, 1.1, { y: 0.7 }); break;
    case 'khush.field': s.add('fourdin', { ...base, x: at(0.6), y: 1.1, ox: f.x, life: J.days + 1.3 }); break;
    case 'khush.frame': s.add('trunk', { ...base, x: f.x, ox: f.x, amp: d, y: 1.3, life: 0.5 }); break;

    case 'keerti.force': for (let i = 0; i < 3; i++) shot('item', 17, 1.2, { delay: i * 0.17, amp: i }); break;
    case 'keerti.field': s.add('nap', { ...base, x: clamp(f.x + d * Math.min(2.2, Math.abs(o.x - f.x)), -WALL, WALL), y: 1, life: 3.2 }); break;
    case 'keerti.frame': shot('filament', 14.5); break;

    case 'utkarsh.force': shot('speech', 14.5); break;
    case 'utkarsh.field': s.add('mega', { ...base, x: at(0.4), y: 1, life: 1.2 }); break;
    case 'utkarsh.frame': shot('tickle', 14.5); break;

    case 'kushal.force': s.add('gulp', { ...base, x: f.x, y: 1.6, amp: f.face, life: 1.75 }); break;
    case 'kushal.field': s.add('bowl', { ...base, x: at(0.6), y: 1.2, life: 1.3 }); break;
    case 'kushal.frame': f.shield = J.pods * more; s.say({ type: 'oops', side: f.side, what: 'pods' }); break;

    case 'madhav.force': s.add('snap', { ...base, x: at(0.4), y: 1.2, ox: f.x, life: 1.3 }); break;
    case 'madhav.field': s.add('sunshine', { ...base, x: 0, y: 5, life: 1.35 }); break;
    case 'madhav.frame': shot('helo', 14.5); break;

    case 'kushagra.force': for (let i = 0; i < 4; i++) shot('hair', 18, 1, { delay: i * 0.1, amp: i }); break;
    case 'kushagra.field': shot('broom', 6.4, 1.15, { y: 0.4 }); break;
    case 'kushagra.frame': shot('wet', 14.5); break;

    case 'abhishek.force': shot('coconut', 15, 1.1); break;
    case 'abhishek.field': s.add('song', { ...base, x: f.x, y: 1.4, life: J.ringGap * (J.rings - 1) + J.ringReach / J.ringSpeed + 0.1 }); break;
    case 'abhishek.frame': f.shield = J.pujari * more; s.say({ type: 'oops', side: f.side, what: 'pujari' }); break;
    default: break;
  }
}

export function gangUlt(s: Fight, f: Fighter, o: Fighter): void {
  const u = { owner: f.side, power: 1, law: null }, here = { ...u, x: clamp(o.x, -WALL, WALL), y: 1.1, ox: f.x };
  switch (f.id as GangId) {
    case 'anmol': s.add('kohli', { ...here, x: f.x, amp: f.face, life: 1.9 }); break;
    case 'akshat': s.add('motion', { ...here, x: f.x, amp: f.face, life: 1.7 }); break;
    case 'khush': s.add('paper', { ...here, life: 1.75 }); break;
    case 'keerti': s.add('amma', { ...here, life: 2 }); break;
    case 'utkarsh': s.add('housefly', { ...here, life: 1.75 }); break;
    case 'kushal': s.add('gloom', { ...here, life: 1.7 }); break;
    case 'madhav': s.add('collar', { ...here, x: f.x, life: 1.7 }); break;
    case 'kushagra': s.add('scooty', { ...here, x: f.x, vx: f.face * J.scooty, life: 2 }); break;
    case 'abhishek': s.add('chacha', { ...here, life: 1.7 }); break;
  }
}

/** one that drags the rival in from anywhere before it strikes; a guard stands its ground */
const drag = (d: Fighter, to: number, v: number): void => { const r = to - d.x; if (d.state !== 'guard' && d.state !== 'down' && d.state !== 'getup') d.x = clamp(d.x + clamp(r, -v * DT, v * DT), -WALL, WALL); };

/** Returns false for anything that is not ours. */
export function gangStep(s: Fight, e: Entity, a: Fighter, d: Fighter, inert: boolean): boolean {
  const M = isGang(a.id) ? GANG_MOVES[a.id] : null; if (!M) return false;
  const r = Math.abs(d.x - e.x), more = e.power > 1 ? 1.25 : 1;
  const boom = (at: number): boolean => { if (e.t < at || e.spent) return false; e.spent = true; e.law = null; s.say({ type: 'impact', kind: e.kind, x: e.x, owner: e.owner }); return !inert; };
  const fly = (dmg: number, near: number, high: number, o: { kb: number; heavy: boolean; launch?: number; flat?: boolean }): boolean => {
    e.x += e.vx * DT; if (inert || e.spent || Math.abs(d.x - e.x) >= near || d.y >= high) return false;
    const h = s.hit(d, a, dmg * e.power, { key: `${a.id}.force`, from: e.x - e.vx, ...o }); if (h !== 'miss') { e.spent = true; e.life = e.t + 0.05; } return h === 'hit';
  };
  /** an ultimate that strikes `n` times, each worth its share */
  const count = (n: number, from: number, gap: number, reach: boolean, share: (i: number) => number = () => 1 / n): void => { if (!inert && e.hits < n && e.t > from + e.hits * gap) { const i = e.hits++; if (reach) s.ultHit(e, d, a, share(i), e.hits === n ? 12 : 1.4); } };
  switch (e.kind) {
    /* ---- Anmol ---- */
    case 'burp': e.amp = 1 + e.t * 1.1; fly(M.force.dmg * Math.min(1.25, 0.85 + e.t * 0.7), 0.6 * e.amp, 1.55, { kb: 7, heavy: true, launch: 3.5 }); break;
    case 'fart':
      if (inert) break;
      if (e.t > 0.45 + e.hits * 0.4 && e.hits < 7) {
        const first = e.hits++ === 0, all = M.field.dmg * e.power;
        if (first) { e.law = null; s.say({ type: 'impact', kind: 'fart', x: e.x, owner: e.owner }); if (r < 2.1 && d.y < 1.8) s.hit(d, a, all * 0.45, { kb: 2.5, key: 'anmol.field', heavy: false }); }
        else if (r < 2.4 && d.y < 1.8 && d.invuln <= 0 && d.state !== 'dead') s.damage(d, a, all * 0.1, 'anmol.field', false, 0, d.x, d.y + 1.1);
      }
      break;
    case 'coin': if (s.touch(e, d, inert) && s.frameHit(e, d, a, 0.62)) d.energy *= 0.5; break;
    case 'kohli': { // carried, kissed, thrown. Nobody can touch him while he is in those arms
      if (inert || e.spent) break;
      if (e.t < J.throwAt) { a.dur = 1.6; a.invuln = Math.max(a.invuln, 0.2); a.vx = a.vy = a.y = 0; break; }
      const far = d.x - a.x; e.hits = 1; a.invuln = 0.2;
      if (Math.abs(far) > 0.95 && e.t < J.throwAt + 0.7) { a.x = clamp(a.x + Math.sign(far) * Math.min(J.flight * DT, Math.abs(far) - 0.9), -WALL, WALL); a.y = 0.7; a.vy = 0; break; }
      e.spent = true; a.invuln = 0; if (d.y < 2.6) s.ultHit(e, d, a, 1, 15); if (s.phase === 'fight') { a.vx = -e.amp * 3; a.vy = 3; a.y = Math.max(a.y, 0.02); s.set(a, 'down', 0.35); }
      break;
    }

    /* ---- Akshat ---- */
    case 'leg': fly(M.force.dmg, 0.8, 1.55, { kb: 8, heavy: true, launch: 4 }); break;
    case 'coffee': { // he runs at the rival with four arms' worth of energy, until somebody stops him
      e.x = a.x; if (inert || e.spent) break;
      if (a.state === 'hit' || a.state === 'stagger' || a.state === 'frozen' || a.state === 'down' || a.state === 'getup' || a.state === 'dead') { e.spent = true; e.law = null; e.life = e.t + 0.12; break; }
      const far = d.x - a.x; if (Math.abs(far) > 1 && a.y <= 0) a.x = clamp(a.x + Math.sign(far) * Math.min(J.mad * DT, Math.abs(far) - 1), -WALL, WALL);
      if (e.hits < J.cups && e.t >= 0.2 + e.hits * J.cup) { const last = ++e.hits === J.cups; if (last) e.law = null; if (Math.abs(far) < 1.7 && d.y < 1.4) s.hit(d, a, (M.field.dmg / J.cups) * e.power, { kb: last ? 7 : 1, key: 'akshat.field', heavy: last, launch: last ? 4.5 : 0, flat: true }); }
      break;
    }
    case 'cute': if (!inert && !e.spent && r < (e.t / e.life) * 6.2 && d.invuln <= 0 && d.y < 2.2) { e.spent = true; if (s.frameHit(e, d, a, 0.75)) d.flip = J.flip * more; } break;
    case 'motion': { const far = (d.x - a.x) * e.amp; e.x = a.x; count(J.stream, 0.42, 0.15, far > -0.6 && far < 9.6 && d.y < 2.6); break; }

    /* ---- Khush ---- */
    case 'scheme': fly(M.force.dmg, 0.85, 1.5, { kb: 8, heavy: true, launch: 4 }); if (e.spent && e.vx) { e.amp = Math.sign(e.vx); e.vx = 0; e.law = null; e.life = e.t + 0.4; } break;
    case 'fourdin': // nothing happens. That is the attack
      if (e.spent || e.t < J.days) break; e.spent = true; e.law = null;
      if (!inert && r < J.earshot && d.y < 2 && s.hit(d, a, M.field.dmg * e.power, { kb: 0, key: 'khush.field', heavy: false, flat: true, stun: J.laugh * more }) === 'hit') { e.hits = 1; e.x = d.x; s.say({ type: 'oops', side: d.side, what: 'laugh' }); }
      break;
    case 'paper': count(J.papers, 0.45, 0.14, r < 4.4); break;
    case 'trunk': {
      e.x = a.x + e.amp * Math.min(1, e.t / 0.2) * J.trunk; if (inert || e.spent) break;
      const far = (d.x - a.x) * e.amp; if (far > -0.3 && far < Math.abs(e.x - a.x) && d.y < 1.6) { e.spent = true; e.law = null; e.life = e.t + 0.3; if (s.frameHit(e, d, a, 0.6)) d.vx = -e.amp * Math.min(24, Math.max(0, far - 1.2) * 6.2); }
      break;
    }

    /* ---- Keerti ---- */
    case 'item': fly(M.force.dmg * J.items[e.amp], 0.7, 1.55, { kb: e.amp === 2 ? 7 : 1.4, heavy: e.amp === 2, launch: e.amp === 2 ? 3.5 : 0, flat: true }); break;
    case 'nap':
      if (inert || e.hits >= 7 || e.t <= 0.4 + e.hits * 0.4) break;
      { const first = e.hits++ === 0, all = M.field.dmg * e.power;
        if (first) { e.law = null; s.say({ type: 'impact', kind: 'nap', x: e.x, owner: e.owner }); }
        if (r < 2.4 && d.y < 1.8) { if (first) s.hit(d, a, all * 0.45, { kb: 4, key: 'keerti.field', heavy: false }); else if (d.invuln <= 0 && d.state !== 'dead') s.damage(d, a, all * 0.08, 'keerti.field', false, 0, d.x, d.y + 1.1); }
        if (s.phase === 'fight' && Math.abs(a.x - e.x) < 2.4 && a.hp < 100) { a.hp = Math.min(100, a.hp + 0.6); s.say({ type: 'heal', side: a.side, amount: 0.6 }); } }
      break;
    case 'filament': if (s.touch(e, d, inert) && s.frameHit(e, d, a, 0.5)) d.root = J.root * more; break;
    case 'amma': count(J.amma, 0.6, 0.17, r < 4.6); break;

    /* ---- Utkarsh ---- */
    case 'speech': if (fly(M.force.dmg, 0.8, 1.55, { kb: 5, heavy: false })) d.less = Math.max(d.less, J.less * more); break;
    case 'mega': if (boom(J.mega) && r < 1.8 && d.y < 2) s.hit(d, a, M.field.dmg * e.power, { kb: 6, key: 'utkarsh.field', heavy: true, launch: 6 }); break;
    case 'tickle':
      if (e.vx) { if (s.touch(e, d, inert) && s.frameHit(e, d, a, 0.45)) s.add('tickle', { owner: e.owner, x: d.x, y: 1.4, life: 0.85, power: e.power, law: null }); }
      else { e.x = d.x; if (!inert && e.hits < 2 && e.t >= 0.34 * (e.hits + 1)) { e.hits++; if (d.state === 'stagger') s.hit(d, a, M.frame.dmg * e.power, { kb: 0.6, key: 'utkarsh.frame', heavy: false, unblockable: true, flat: true, stun: 0.45 }); else e.life = e.t; } }
      break;
    case 'housefly': e.x = d.x; count(J.buzz, 0.45, 0.13, Math.abs(d.x - e.ox) < 9.6); break;

    /* ---- Kushal ---- */
    case 'gulp': { // the lips swell, suck the rival in, close, and spit them out again. While `hits` is 1, somebody is inside
      e.x = a.x; const far = (d.x - a.x) * e.amp, busy = a.state === 'hit' || a.state === 'stagger' || a.state === 'frozen' || a.state === 'down' || a.state === 'dead';
      if (inert || e.spent || busy) { if (!e.spent) { e.spent = true; e.law = null; e.life = e.t + 0.15; } break; }
      if (e.hits === 0) {
        if (e.t > J.suck + 0.45) { e.spent = true; e.law = null; e.life = e.t + 0.2; break; }
        if (e.t < J.suck || far < -0.4 || far > J.sip || d.y > 1.6 || d.invuln > 0) break;
        if (far > 1.1) { drag(d, a.x + e.amp, J.draught); if (d.state !== 'guard' || far > 1.6) break; }
        e.law = null; if (s.hit(d, a, M.force.dmg * 0.35 * e.power, { kb: 0, key: 'kushal.force', heavy: false, flat: true, stun: J.chew + 0.3 }) !== 'hit') { e.spent = true; e.life = e.t + 0.2; break; }
        e.hits = 1; e.ox = e.t; e.life = e.t + J.chew + 0.5; break;
      }
      if (d.state !== 'stagger') { e.spent = true; e.life = e.t + 0.1; break; }
      if (a.state === 'recover') a.dur = a.t + 0.12; d.x = clamp(a.x + e.amp * 0.5, -WALL, WALL); d.vx = 0;
      if (e.t >= e.ox + J.chew) { e.hits = 2; e.spent = true; s.say({ type: 'impact', kind: 'gulp', x: d.x, owner: e.owner }); s.hit(d, a, M.force.dmg * 0.65 * e.power, { kb: 10, key: 'kushal.force', heavy: true, launch: 4.5, unblockable: true, from: a.x - e.amp }); }
      break;
    }
    case 'bowl':
      if (!inert && !e.spent && e.t > 0.3 && r < 3 && d.state !== 'down' && d.state !== 'getup' && d.invuln <= 0) drag(d, e.x, 2.6);
      if (boom(J.bowl) && Math.abs(d.x - e.x) < 1.6 && d.y < 2.2) s.hit(d, a, M.field.dmg * e.power, { kb: 5, key: 'kushal.field', heavy: true, launch: 6, from: a.x });
      break;
    case 'gloom': if (!inert && e.t > 0.4 && e.hits === 0) d.dark = J.dark; count(J.gloom, 0.5, 0.36, r < 4.6); break;

    /* ---- Madhav ---- */
    case 'snap': // the camera follows a little, then the flash goes off
      if (!inert && !e.spent) e.x = clamp(e.x + clamp(d.x - e.x, -J.aim * DT, J.aim * DT), -WALL, WALL);
      if (boom(J.snap) && Math.abs(d.x - e.x) < 1.2 && d.y < 1.7 && s.hit(d, a, M.force.dmg * e.power, { kb: 7, key: 'madhav.force', heavy: true, launch: 3.5, from: a.x }) === 'hit') e.hits = 1;
      break;
    // there is nowhere to go: close your eyes, which means guard
    case 'sunshine': if (boom(J.sun) && s.hit(d, a, M.field.dmg * e.power, { kb: 3, key: 'madhav.field', heavy: false, stun: 0.5 }) === 'hit') d.blind = J.blind * more; break;
    case 'helo': if (s.touch(e, d, inert) && s.frameHit(e, d, a, 0.4)) d.charm = J.charm * more; break;
    case 'collar': e.x = a.x; if (!inert && !e.spent && e.t > 0.25 && e.t < 1.15) drag(d, a.x + a.face * 0.8, J.pull); if (!inert && !e.spent && e.t >= 1.2) { e.spent = true; if (Math.abs(d.x - a.x) < 3.6) s.ultHit(e, d, a, 1, 17); } break;

    /* ---- Kushagra ---- */
    case 'hair': fly(M.force.dmg / 4, 0.6, 1.55, { kb: e.amp === 3 ? 5 : 1, heavy: e.amp === 3, launch: e.amp === 3 ? 3 : 0, flat: true }); break;
    case 'broom':
      e.x = clamp(e.x + e.vx * DT, -WALL, WALL);
      if (e.hits < 3 && e.t >= J.sweeps[e.hits]) { const last = ++e.hits === 3; if (last) e.law = null; s.say({ type: 'impact', kind: 'broom', x: e.x, owner: e.owner }); if (!inert && Math.abs(d.x - e.x) < 1.5 && d.y < 1.4) s.hit(d, a, (M.field.dmg / 3) * e.power, { kb: last ? 9 : 5.2, key: 'kushagra.field', heavy: last, launch: last ? 4 : 0, flat: true, from: e.x - e.vx }); }
      break;
    case 'wet': if (s.touch(e, d, inert) && s.frameHit(e, d, a, 0.6)) d.tip = J.tip * more; break;
    case 'scooty': {
      // hits: 0 on the way, 1 with a passenger, 2 after the pole
      if (inert || e.hits === 2) break;
      const dir = Math.sign(e.vx); e.x = clamp(e.x + e.vx * DT, -WALL + 0.4, WALL - 0.4); a.x = e.x; const wall = Math.abs(e.x) >= WALL - 0.42;
      if (e.hits === 0) { const near = (d.x - e.x) * dir; if (near > -0.6 && near < 1.1 && d.y < 2.6) { if (d.state === 'guard') { e.hits = 2; e.life = e.t + 0.4; e.ox = e.x + dir; s.ultHit(e, d, a, 1, 15); break; } e.hits = 1; e.amp = e.t; d.invuln = 0; d.law = null; s.set(d, 'stagger', J.ride + 0.3); s.say({ type: 'oops', side: a.side, what: 'scooty' }); } else if (wall) { e.hits = 2; e.life = e.t + 0.3; } }
      else { d.x = clamp(e.x + dir * 0.75, -WALL, WALL); d.y = d.vy = 0; if (wall || e.t - e.amp >= J.ride) { e.hits = 2; e.life = e.t + 0.6; e.ox = e.x + dir * 0.9; a.hp = Math.max(1, a.hp - J.crash); s.ultHit(e, d, a, 1, 14); s.say({ type: 'oops', side: a.side, what: 'crash' }); if (s.phase === 'fight') { a.vx = -dir * 3; a.vy = 3; a.y = 0.02; s.set(a, 'down', 0.45); } } }
      break;
    }

    /* ---- Abhishek ---- */
    case 'coconut': e.y = 0.35 + Math.abs(((e.t * 2.6) % 1) - 0.5) * 1.6; fly(M.force.dmg, 0.75, 1.55, { kb: 6.5, heavy: true, launch: 3.5 }); break;
    case 'song': { // each ring is met once: hop over the note, or hear it
      const front = (e.t - e.hits * J.ringGap) * J.ringSpeed;
      if (e.hits < J.rings && front >= r && front > 0) { const last = ++e.hits === J.rings; if (last) e.law = null; if (!inert && r < J.ringReach && d.y < 1) s.hit(d, a, (M.field.dmg / J.rings) * e.power, { kb: last ? 7 : 1.2, key: 'abhishek.field', heavy: last, launch: last ? 4.5 : 0, flat: true }); }
      break;
    }
    case 'chacha': count(J.notes, 0.6, 0.18, r < 4.4); break;
    default: return false;
  }
  return true;
}

/** what the shields and spells of the gang do to somebody's own controls */
export const walkOf = (f: Fighter): number => (f.shield <= 0 ? 1 : f.id === 'kushal' ? J.podsWalk : f.id === 'abhishek' ? J.pujariWalk : 0);

/** ultimates that come as many small blows: only the last one deserves the big flash, the slow motion and the camera. How many blows each has */
const MANY: Partial<Record<EntityKind, number>> = { motion: J.stream, paper: J.papers, amma: J.amma, housefly: J.buzz, gloom: J.gloom, chacha: J.notes };
export const moreToCome = (f: Fight, by: number, key: string): boolean => key.endsWith('.ult') && f.entities.some((e) => e.owner === by && !e.spent && e.hits < (MANY[e.kind] ?? 0));

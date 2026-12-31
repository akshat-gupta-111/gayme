import { describe, expect, it } from 'vitest';
import { Fight } from '../src/sim/fight';
import { GANG, JOKE, type GangId } from '../src/sim/gangData';
import type { FighterId, GameEvent, Input, Law } from '../src/sim/types';

const N: Input = { move: 0, guard: false };
function ready(a: FighterId, b: FighterId = 'newton', gap = 4.4): Fight { const f = new Fight(a, b); while (f.phase !== 'fight') f.step(N, N); f.drain(); f.fighters[0].x = -gap / 2; f.fighters[1].x = gap / 2; for (const p of f.fighters) p.energy = 100; return f; }
const run = (f: Fight, n: number, a: Input = N, b: Input = N): GameEvent[] => { const out: GameEvent[] = []; for (let i = 0; i < n; i++) { f.step(a, b); out.push(...f.drain()); } return out; };
const law = (who: GangId, l: Law, n = 120, gap = 4.4): Fight => { const f = ready(who, 'newton', gap); f.step({ ...N, law: l }, N); run(f, n); return f; };
const until = (f: Fight, ok: () => boolean, n = 300): number => { for (let i = 0; i < n; i++) { if (ok()) return i; f.step(N, N); } throw new Error('it never happened'); };

describe('the gang: what each attack is known for', () => {
  it('Anmol’s cloud goes on hurting whoever stands in it, and nobody who leaves', () => {
    const stay = law('anmol', 'field', 300, 2.4), go = ready('anmol', 'newton', 2.4); go.step({ ...N, law: 'field' }, N); run(go, 90); run(go, 210, N, { ...N, move: 1 }); expect(go.fighters[1].hp).toBeGreaterThan(stay.fighters[1].hp + 2);
  });
  it('Anmol’s entry fee is half of the energy', () => { const f = ready('anmol'); f.step({ ...N, law: 'frame' }, N); until(f, () => f.fighters[1].state === 'stagger'); expect(f.fighters[1].energy).toBeLessThan(65); });
  it('Akshat’s leg costs him a little health and his balance, but never the round', () => {
    const f = ready('akshat'); f.step({ ...N, law: 'force' }, N); until(f, () => f.fighters[0].state === 'down'); expect(f.fighters[0].hp).toBeCloseTo(100 - JOKE.legHurt); run(f, 200); expect(f.fighters[0].state).toBe('idle'); expect(f.fighters[1].hp).toBeLessThan(85);
    const g = ready('akshat', 'newton', 9); g.fighters[0].hp = 1; g.step({ ...N, law: 'force' }, N); run(g, 60); expect(g.phase).toBe('fight'); expect(g.fighters[0].hp).toBeGreaterThan(0);
  });
  it('Akshat’s cute face confuses: left is right', () => { const f = ready('akshat', 'newton', 3); f.step({ ...N, law: 'frame' }, N); until(f, () => f.fighters[1].flip > 0); until(f, () => f.fighters[1].state === 'idle'); expect(f.fighters[1].flip).toBeGreaterThan(0.4); const x = f.fighters[1].x; run(f, 8, N, { ...N, move: -1 }); expect(f.fighters[1].x).toBeGreaterThan(x); });
  it('Khush’s trunk pulls the rival close, and has a limit', () => { const f = law('khush', 'frame', 90, 5.5); expect(Math.abs(f.fighters[1].x - f.fighters[0].x)).toBeLessThan(2.6); const far = law('khush', 'frame', 90, 8.4); expect(far.fighters[1].hp).toBe(100); });
  it('nothing stands after four days, and whoever hears it laughs too hard to fight', () => {
    const f = ready('khush', 'newton', 3); f.step({ ...N, law: 'field' }, N); const ev: GameEvent[] = []; for (let i = 0; i < 200 && f.fighters[1].state !== 'stagger'; i++) { f.step(N, N); ev.push(...f.drain()); }
    expect(ev.some((e) => e.type === 'oops' && e.what === 'laugh')).toBe(true); expect(run(f, 45, N, { ...N, strike: true }).some((e) => e.type === 'whoosh')).toBe(false); expect(f.fighters[1].state).toBe('stagger');
    const g = ready('khush', 'newton', 3); g.step({ ...N, law: 'field' }, N); run(g, 200, N, { ...N, move: 1 }); expect(g.fighters[1].hp).toBe(100);
  });
  it('Khush’s chest kicks once, then it is gone', () => { const f = ready('khush'); f.step({ ...N, law: 'force' }, N); expect(run(f, 200).filter((e) => e.type === 'hit' && e.key === 'khush.force')).toHaveLength(1); expect(f.entities).toHaveLength(0); });
  it('Akshat’s coffee carries him to the rival, until somebody stops him', () => {
    const f = ready('akshat', 'newton', 5); f.step({ ...N, law: 'field' }, N); expect(run(f, 200).filter((e) => e.type === 'hit' && e.key === 'akshat.field').length).toBeGreaterThanOrEqual(2); expect(f.fighters[1].hp).toBeLessThan(93);
    const g = ready('akshat', 'newton', 5); g.step({ ...N, law: 'field' }, N); until(g, () => g.entities.some((e) => e.kind === 'coffee')); g.struck(g.fighters[0], 5, 0); g.fighters[0].state = 'hit'; run(g, 12); expect(g.entities.some((e) => e.kind === 'coffee' && !e.spent)).toBe(false);
  });
  it('Virat throws Anmol across the whole ground, and a guard still helps', () => {
    const go = (guard: boolean): Fight => { const f = ready('anmol', 'newton', 9); f.fighters[0].x = -6.5; f.fighters[1].x = -0.5; f.fighters[0].ult = 100; f.step({ ...N, ult: true }, N); run(f, 330, N, { ...N, guard }); return f; };
    const f = go(false); expect(f.fighters[1].hp).toBeCloseTo(66, 0); expect(f.fighters[0].x).toBeGreaterThan(-3); expect(f.fighters[0].state).toBe('idle'); expect(f.fighters[0].y).toBe(0); expect(go(true).fighters[1].hp).toBeGreaterThan(66);
  });
  it('Keerti heals only while she stays in bed', () => { const go = (move: number): number => { const f = ready('keerti', 'newton', 9); f.fighters[0].x = -4; f.fighters[1].x = 5; f.fighters[0].hp = 40; f.step({ ...N, law: 'field' }, N); run(f, 70); run(f, 180, { ...N, move }); return f.fighters[0].hp; }; expect(go(0)).toBeGreaterThan(44); expect(go(-1)).toBeLessThan(go(0)); });
  it('Utkarsh’s speech weakens, and his fingers tickle three times', () => {
    expect(law('utkarsh', 'force', 75).fighters[1].less).toBeGreaterThan(0); const f = ready('utkarsh'); f.step({ ...N, law: 'frame' }, N); expect(run(f, 200).filter((e) => e.type === 'hit' && e.key === 'utkarsh.frame')).toHaveLength(3);
  });
  it('Kushal hears and feels nothing for five seconds, unless he attacks', () => {
    const f = ready('kushal', 'newton', 1.2); f.step({ ...N, law: 'frame' }, N); until(f, () => f.fighters[0].shield > 0); let t = 0; for (; f.fighters[0].shield > 0 && t < 400; t++) f.step(N, { ...N, strike: t % 20 === 0 }); expect(t / 60).toBeGreaterThan(4.8); expect(f.fighters[0].hp).toBe(100);
    const g = ready('kushal'); g.step({ ...N, law: 'frame' }, N); until(g, () => g.fighters[0].shield > 0 && g.canAct(g.fighters[0])); g.step({ ...N, strike: true }, N); g.step(N, N); expect(g.fighters[0].shield).toBe(0);
  });
  it('Kushal swallows his rival, holds them, and spits them out again', () => {
    const f = ready('kushal', 'newton', 4); f.step({ ...N, law: 'force' }, N); until(f, () => f.entities.some((e) => e.kind === 'gulp' && e.hits === 1)); run(f, 20, N, { ...N, move: 1, strike: true }); expect(Math.abs(f.fighters[1].x - f.fighters[0].x)).toBeLessThan(0.7);
    run(f, 200); expect(f.entities).toHaveLength(0); expect(f.fighters[1].hp).toBeLessThan(86); expect(f.fighters[1].hp).toBeGreaterThan(80); expect(f.fighters[1].x - f.fighters[0].x).toBeGreaterThan(1.5); expect(f.canAct(f.fighters[1])).toBe(true);
    const g = ready('kushal', 'newton', 4); g.step({ ...N, law: 'force' }, N); run(g, 200, N, { ...N, guard: true }); expect(g.fighters[1].hp).toBeGreaterThan(95); expect(law('kushal', 'force', 200, 9).fighters[1].hp).toBe(100);
  });
  it('Madhav’s photograph hits whoever stands still, and misses whoever walks on', () => {
    expect(law('madhav', 'force', 200, 9).fighters[1].hp).toBeLessThan(90); const f = ready('madhav', 'newton', 3); f.step({ ...N, law: 'force' }, N); until(f, () => f.entities.some((e) => e.kind === 'snap')); run(f, 120, N, { ...N, move: 1 }); expect(f.fighters[1].hp).toBe(100);
  });
  it('Kushal’s black energy leaves the rival in the dark', () => { const f = ready('kushal'); f.fighters[0].ult = 100; f.step({ ...N, ult: true }, N); until(f, () => f.fighters[1].dark > 0); expect(f.fighters[1].dark).toBeCloseTo(JOKE.dark, 0); });
  it('Madhav’s sunshine reaches every corner, and a guard keeps the eyes', () => {
    const f = law('madhav', 'field', 125, 9); expect(f.fighters[1].blind).toBeGreaterThan(0);
    const g = ready('madhav', 'newton', 9); g.step({ ...N, law: 'field' }, N); run(g, 130, N, { ...N, guard: true }); expect(g.fighters[1].blind).toBe(0); expect(g.fighters[1].hp).toBeGreaterThan(97);
  });
  it('a rival in love walks over and does not attack, until somebody hits them', () => {
    const f = ready('madhav', 'newton', 6); f.step({ ...N, law: 'frame' }, N); until(f, () => f.fighters[1].charm > 0); until(f, () => f.fighters[1].state === 'idle' || f.fighters[1].state === 'move'); const gap = f.fighters[1].x - f.fighters[0].x; expect(run(f, 45, N, { ...N, strike: true, move: 1 }).some((e) => e.type === 'whoosh')).toBe(false); expect(f.fighters[1].x - f.fighters[0].x).toBeLessThan(gap);
    f.fighters[1].charm = 1; f.fighters[1].state = 'idle'; f.struck(f.fighters[1], 5, 0); expect(f.fighters[1].charm).toBe(0);
  });
  it('Kushagra’s wet floor topples whoever moves', () => { const f = ready('kushagra'); f.step({ ...N, law: 'frame' }, N); until(f, () => f.fighters[1].tip > 0); until(f, () => f.fighters[1].state === 'idle'); expect(run(f, 10, N, { ...N, move: 1 }).some((e) => e.type === 'topple')).toBe(true); });
  it('the scooty hurts both, the passenger far more', () => { const f = ready('kushagra'); f.fighters[0].ult = 100; f.step({ ...N, ult: true }, N); const ev = run(f, 300); expect(ev.flatMap((e) => (e.type === 'hit' && e.key === 'kushagra.ult' ? [e.dmg] : []))).toEqual([34]); expect(ev.filter((e) => e.type === 'oops').map((e) => e.what)).toEqual(['scooty', 'crash']); expect(100 - f.fighters[0].hp).toBeCloseTo(JOKE.crash); });
  it('nobody hits a priest: the punch does nothing, and the shame does', () => { const f = ready('abhishek', 'newton', 1.2); f.step({ ...N, law: 'frame' }, N); until(f, () => f.fighters[0].shield > 0); f.step(N, { ...N, strike: true }); run(f, 12); expect(f.fighters[0].hp).toBe(100); expect(f.fighters[1].state).toBe('stagger'); });
  it('Abhishek’s song can be hopped over', () => { const f = ready('abhishek', 'newton', 3); f.step({ ...N, law: 'field' }, N); let hits = 0; for (let i = 0; i < 200; i++) { const e = f.entities.find((q) => q.kind === 'song'); const near = e && e.hits < 3 && (Math.abs(f.fighters[1].x - e.x) - (e.t - e.hits * JOKE.ringGap) * 10.5) / 10.5 < 0.13; f.step(N, near ? { ...N, jump: true } : N); hits += f.drain().filter((q) => q.type === 'hit').length; } expect(hits).toBeLessThan(3); });
  it('an ultimate or a special still goes through every shield', () => { for (const id of ['kushal', 'abhishek'] as const) { const f = ready(id, 'newton', 2); f.fighters[0].shield = 5; f.fighters[1].ult = 100; f.step(N, { ...N, ult: true }); run(f, 200); expect(f.fighters[0].hp, id).toBeLessThan(80); } });
  it('no spell outlasts a round', () => { for (const id of GANG) { const f = ready(id); Object.assign(f.fighters[1], { charm: 3, blind: 3, dark: 9 }); f.fighters[1].hp = 1; f.struck(f.fighters[1], 5, 0); run(f, 200); expect([f.fighters[1].charm, f.fighters[1].blind, f.fighters[1].dark]).toEqual([0, 0, 0]); } });
});

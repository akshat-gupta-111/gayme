import type { Law } from './types';
import type { Help } from './home';

/** The gang: who they are and every number about them. Plain data without imports that run, because types.ts and tuning.ts read it. */
export const GANG = ['anmol', 'akshat', 'khush', 'keerti', 'utkarsh', 'kushal', 'madhav', 'kushagra', 'abhishek'] as const;
export type GangId = (typeof GANG)[number];
export const isGang = (id: string): id is GangId => (GANG as readonly string[]).includes(id);

interface LawMove { cost: number; windup: number; recover: number; dmg: number }
const m = (cost: number, windup: number, recover: number, dmg: number): LawMove => ({ cost, windup, recover, dmg });
export const GANG_MOVES: Record<GangId, Record<Law, LawMove>> = {
  anmol: { force: m(28, 0.74, 0.42, 12.5), field: m(35, 0.8, 0.45, 16), frame: m(28, 0.72, 0.35, 7) },
  akshat: { force: m(30, 0.76, 0.4, 19), field: m(35, 0.82, 0.45, 15), frame: m(30, 0.74, 0.35, 6) },
  khush: { force: m(30, 0.76, 0.42, 14), field: m(35, 0.8, 0.4, 6), frame: m(28, 0.72, 0.3, 7) },
  keerti: { force: m(28, 0.76, 0.43, 12.5), field: m(35, 0.74, 0.42, 11), frame: m(28, 0.72, 0.35, 6) },
  utkarsh: { force: m(28, 0.74, 0.42, 11), field: m(35, 0.84, 0.48, 14), frame: m(28, 0.72, 0.35, 4) },
  kushal: { force: m(30, 0.74, 0.46, 18.5), field: m(35, 0.84, 0.48, 15), frame: m(34, 0.6, 0.25, 6) },
  madhav: { force: m(30, 0.76, 0.42, 17.5), field: m(38, 0.86, 0.5, 11), frame: m(28, 0.74, 0.35, 5) },
  kushagra: { force: m(28, 0.7, 0.38, 16), field: m(35, 0.74, 0.42, 16), frame: m(28, 0.7, 0.33, 7) },
  abhishek: { force: m(28, 0.74, 0.42, 13.5), field: m(35, 0.8, 0.5, 15), frame: m(32, 0.62, 0.25, 6) },
};
export const GANG_BRAIN: Record<GangId, { zone: number } & Record<Law, [number, number]>> = {
  anmol: { zone: 0.45, force: [1, 9], field: [0, 5], frame: [0, 7] }, akshat: { zone: 0.6, force: [2, 9], field: [0, 6], frame: [0, 6] },
  khush: { zone: 0.4, force: [0, 9], field: [0, 9], frame: [2, 6.6] }, keerti: { zone: 0.6, force: [0, 9], field: [0, 3.4], frame: [0, 7] },
  utkarsh: { zone: 0.4, force: [0, 9], field: [0, 9], frame: [0, 7] }, kushal: { zone: 0.2, force: [0, 5], field: [0, 9], frame: [0, 3.5] },
  madhav: { zone: 0.2, force: [0, 9], field: [0, 9], frame: [0, 7] }, kushagra: { zone: 0.4, force: [0, 9], field: [0.5, 5.5], frame: [0, 7] },
  abhishek: { zone: 0.4, force: [0, 9], field: [0, 5], frame: [0, 3.5] },
};
type Blow = { hit: number; end: number; dmg: number; reach: number; kb: number };
const b = (hit: number, end: number, dmg: number, reach: number, kb: number): Blow => ({ hit, end, dmg, reach, kb });
export const GANG_STRIKES: Record<GangId, readonly [Blow, Blow, Blow]> = {
  anmol: [b(0.1, 0.27, 4, 1.55, 1.7), b(0.1, 0.29, 4, 1.6, 1.9), b(0.19, 0.51, 7, 1.75, 9)],
  akshat: [b(0.1, 0.27, 4, 1.6, 1.6), b(0.1, 0.29, 4, 1.6, 1.8), b(0.19, 0.51, 7, 1.75, 8.5)],
  khush: [b(0.1, 0.26, 4, 1.45, 1.6), b(0.1, 0.28, 4, 1.5, 1.8), b(0.18, 0.5, 7, 1.65, 9)],
  keerti: [b(0.1, 0.25, 4, 1.5, 1.4), b(0.1, 0.27, 4, 1.5, 1.4), b(0.18, 0.5, 5, 1.6, 7)],
  utkarsh: [b(0.1, 0.26, 4, 1.45, 1.5), b(0.1, 0.27, 4, 1.45, 1.6), b(0.17, 0.48, 7, 1.6, 8)],
  kushal: [b(0.1, 0.26, 4, 1.45, 1.6), b(0.1, 0.28, 4, 1.5, 1.7), b(0.18, 0.49, 6, 1.6, 8)],
  madhav: [b(0.11, 0.29, 5, 1.5, 2.4), b(0.11, 0.31, 4, 1.5, 2.6), b(0.21, 0.55, 7, 1.7, 11)],
  kushagra: [b(0.1, 0.265, 4, 1.65, 1.6), b(0.1, 0.28, 4.5, 1.7, 1.8), b(0.18, 0.47, 7.5, 1.8, 8.5)],
  abhishek: [b(0.1, 0.26, 4, 1.45, 1.6), b(0.1, 0.28, 4, 1.5, 1.7), b(0.18, 0.5, 7, 1.65, 8.5)],
};
export const GANG_SPEED: Record<GangId, number> = { anmol: 5.2, akshat: 5.15, khush: 5.3, keerti: 5.2, utkarsh: 5.3, kushal: 5.2, madhav: 5.05, kushagra: 5.5, abhishek: 5.1 };

/** how long everything lasts, in seconds, and how far it goes, in metres */
export const JOKE = {
  /** the leg he throws was already broken: it costs him a little, and he falls over */ legHurt: 2, legDown: 0.5,
  flip: 1.6, less: 1.6, root: 1.7, tip: 2, charm: 1.7, blind: 2.2, dark: 5,
  /** earpods in, eyes closed. Whoever attacks takes them out again */ pods: 5, podsWalk: 0.55, pujari: 2.4, pujariWalk: 1.15, guilt: 0.75,
  /** four days, and nothing. Whoever is still within `earshot` of the mark laughs for this long */ days: 0.84, laugh: 1.15, earshot: 1.8,
  /** coffee: how fast he runs, how often he hits, and how far apart */ mad: 6.4, cups: 4, cup: 0.27,
  /** the lips: when they start to suck, how far that reaches, how hard, and how long somebody stays inside */ suck: 0.28, sip: 5.6, draught: 12, chew: 0.75,
  /** the photograph: when the flash goes off, and how fast the camera follows */ snap: 0.44, aim: 1.6,
  bowl: 0.92, mega: 0.82, sun: 0.95, trunk: 6.8, pull: 8.6,
  rings: 3, ringGap: 0.32, ringSpeed: 10.5, ringReach: 5.4, sweeps: [0.3, 0.56, 0.84], items: [3 / 15, 5 / 15, 7 / 15],
  /** held, kissed, thrown: when he leaves the arms, and how fast he flies */ throwAt: 1.05, flight: 25,
  stream: 6, amma: 6, papers: 7, notes: 5, buzz: 8, gloom: 3, scooty: 16.5, ride: 0.5, crash: 3,
} as const;

/** what each home ground does, see home.ts */
export const GANG_HELP: Record<GangId, Help> = {
  anmol: { kind: 'down' }, akshat: { kind: 'down' }, khush: { kind: 'down' }, abhishek: { kind: 'down' }, kushagra: { kind: 'down' },
  keerti: { kind: 'spot', gift: 'heal' }, madhav: { kind: 'spot', gift: 'heal' }, utkarsh: { kind: 'spot', gift: 'ult' }, kushal: { kind: 'spot', gift: 'slow' },
};

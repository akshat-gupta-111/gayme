import type { GangId } from '../sim/gangData';
import type { Pose } from './poses';

/* How the gang stands, walks, throws and celebrates. Angles as in poses.ts: arm forward = -x, elbow bend = -x, lean forward = +x. */
const LEGS: Pose = { thighL: [-30, 0, 6], shinL: [34, 0, 0], footL: [-5, 0, 0], thighR: [14, 0, -8], shinR: [26, 0, 0], footR: [-12, 0, 0], y: -0.06 };
const STAND: Pose = { thighL: [-5, 0, 8], shinL: [5, 0, 0], footL: [0, 0, 0], thighR: [4, 0, -8], shinR: [7, 0, 0], footR: [0, 0, 0], y: -0.01 };
const DEEP: Pose = { thighL: [-62, 0, 8], shinL: [62, 0, 0], thighR: [32, 0, -10], shinR: [26, 0, 0], y: -0.19 };
const p = (o: Pose, base: Pose = LEGS): Pose => ({ ...base, ...o }), n = (b: Pose, o: Pose): Pose => ({ ...b, ...o });
const THROW: [Pose, Pose] = [
  p({ hips: [0, -14, 0], spine: [-10, -14, 0], chest: [-6, -26, 0], neck: [0, 22, 0], head: [0, 20, 0], armR: [-150, 0, -34], foreR: [-86, 0, 0], armL: [-70, 0, 14], foreL: [-30, 0, 0] }),
  p({ hips: [0, 18, 0], spine: [22, 14, 0], chest: [12, 26, 0], neck: [-4, -22, 0], head: [-8, -20, 0], armR: [-74, 0, -4], foreR: [-6, 0, 0], armL: [24, 0, 34], foreL: [-60, 0, 0], ...DEEP, fwd: 0.1 }),
];
const BOTH_UP: Pose = p({ spine: [-10, 0, 0], chest: [-10, 0, 0], head: [-12, 0, 0], armR: [-164, 0, -18], foreR: [-20, 0, 0], armL: [-164, 0, 18], foreL: [-20, 0, 0] });
const BOTH_DOWN: Pose = p({ spine: [24, 0, 0], chest: [14, 0, 0], head: [-18, 0, 0], armR: [-66, 0, 4], foreR: [-6, 0, 0], handR: [-30, 0, 0], armL: [-66, 0, -4], foreL: [-6, 0, 0], handL: [-30, 0, 0], ...DEEP });
/** hands on the cheeks */
const DRIVER: Pose = { armR: [-50, 0, -12], foreR: [-74, 0, 0], handR: [-10, 0, 0] };
const CHEEKS: Pose = { armR: [-64, 0, 4], foreR: [-134, 12, 0], handR: [-20, 0, 0], armL: [-64, 0, -4], foreL: [-134, -12, 0], handL: [-20, 0, 0] };
/** a hand at the mouth, as if holding a microphone */
const MIC: Pose = { armR: [-58, 0, 2], foreR: [-124, 6, 0], handR: [-10, 0, 0] };
const SIT: Pose = { thighL: [-84, 0, 34], shinL: [118, 0, -40], footL: [20, 0, 0], thighR: [-84, 0, -34], shinR: [118, 0, 40], footR: [20, 0, 0], y: -0.74 };

export const GANG_IDLE: Record<GangId, Pose> = {
  // belly out, one hand on it: something is brewing
  anmol: p({ spine: [-6, 0, 0], chest: [-2, -14, 0], neck: [2, 8, 0], head: [4, 8, 0], armR: [-22, 0, -8], foreR: [-92, 34, 0], armL: [-38, 0, 18], foreL: [-86, 0, 0] }),
  // all of his weight on the good leg
  akshat: { hips: [0, -8, 4], spine: [4, 0, -5], chest: [2, -16, 0], neck: [0, 8, 0], head: [0, 8, 5], armR: [-34, 0, -16], foreR: [-82, 0, 0], armL: [-30, 0, 28], foreL: [-60, 0, 0], thighL: [-26, 0, 6], shinL: [26, 0, 0], footL: [10, 0, 0], thighR: [4, 0, -4], shinR: [8, 0, 0], footR: [-4, 0, 0], y: -0.02 },
  // rubs his hands, he has an idea
  khush: p({ spine: [10, 0, 0], chest: [6, -10, 0], neck: [-4, 6, 0], head: [-2, 6, 0], armR: [-44, 0, 4], foreR: [-84, 26, 0], armL: [-44, 0, -4], foreL: [-84, -26, 0] }),
  // half asleep on her feet
  keerti: p({ spine: [6, 0, 3], chest: [4, -12, 0], neck: [6, 6, 6], head: [10, 6, 9], armR: [-24, 0, -10], foreR: [-78, 0, 0], armL: [-6, 0, 12], foreL: [-24, 0, 0] }),
  // microphone up, other hand already explaining
  utkarsh: p({ spine: [2, 0, 0], chest: [-2, -14, 0], neck: [0, 8, 0], head: [-4, 8, 0], ...DRIVER, armL: [-46, 0, 30], foreL: [-70, 0, 0], handL: [-40, 0, 0] }),
  // could not care less
  kushal: { hips: [0, -14, 0], spine: [-4, 0, 2], chest: [-2, -6, 0], neck: [2, 6, 0], head: [6, 6, -6], armR: [-34, 0, -8], foreR: [-88, 0, 0], armL: [4, 0, 10], foreL: [-18, 0, 0], thighL: [-8, 0, 7], shinL: [8, 0, 0], thighR: [4, 0, -6], shinR: [5, 0, 0], y: -0.01 },
  // arms wide open: helo ji
  madhav: p({ spine: [4, 0, 0], chest: [0, -8, 0], neck: [0, 4, 0], head: [-2, 4, 4], armR: [-46, 0, -52], foreR: [-46, 0, 0], handR: [-20, 0, 0], armL: [-46, 0, 52], foreL: [-46, 0, 0], handL: [-20, 0, 0] }),
  // straight as a broomstick
  kushagra: p({ spine: [0, 0, 0], chest: [-2, -14, 0], neck: [2, 8, 0], head: [6, 8, 0], armR: [-34, 0, -10], foreR: [-76, 0, 0], armL: [-20, 0, 14], foreL: [-88, 20, 0] }),
  // hand on the heart, the other one conducting
  abhishek: p({ spine: [-4, 0, 0], chest: [-6, -14, 0], neck: [0, 8, 0], head: [-6, 8, 3], armR: [-40, 0, -14], foreR: [-86, 0, 0], armL: [-60, 0, 44], foreL: [-40, 0, 0], handL: [-30, 0, 0] }),
};
/** lean, length of the step, lift, swing of the arms, sway of the shoulders */
export const GANG_GAIT: Record<GangId, [number, number, number, number, number]> = { anmol: [4, 0.9, 1, 1.2, 9], akshat: [8, 0.75, 1.7, 0.8, 11], khush: [14, 1, 0.9, 0.6, 3], keerti: [6, 0.75, 0.8, 0.5, 4], utkarsh: [10, 1, 1.1, 0.7, 3], kushal: [0, 0.9, 0.8, 0.4, 5], madhav: [8, 0.9, 1.1, 1, 10], kushagra: [3, 1.1, 1, 0.8, 1], abhishek: [2, 1, 1.4, 1.4, 7] };

export const GANG_CAST: Record<string, [Pose, Pose]> = {
  'anmol.force': [p({ spine: [-22, 0, 0], chest: [-14, 0, 0], neck: [-6, 0, 0], head: [-10, 0, 0], armR: [-20, 0, -4], foreR: [-96, 40, 0], armL: [-20, 0, 4], foreL: [-96, -40, 0] }), p({ spine: [24, 0, 0], chest: [16, 0, 0], neck: [-14, 0, 0], head: [-26, 0, 0], armR: [24, 0, -40], foreR: [-50, 0, 0], armL: [24, 0, 40], foreL: [-50, 0, 0], ...DEEP })],
  // turns his back, lifts one leg
  'anmol.field': [p({ hips: [0, 150, 0], spine: [26, 0, 0], chest: [10, 0, 0], neck: [0, 40, 0], head: [-10, 40, 0], armR: [-60, 0, -10], foreR: [-40, 0, 0], armL: [-60, 0, 10], foreL: [-40, 0, 0], ...DEEP }), p({ hips: [0, 150, 0], spine: [40, 0, 0], chest: [10, 0, 0], neck: [0, 46, 0], head: [-16, 46, 0], armR: [-80, 0, -30], foreR: [-20, 0, 0], armL: [-60, 0, 30], foreL: [-20, 0, 0], thighL: [-10, 0, 4], shinL: [12, 0, 0], thighR: [10, 0, -58], shinR: [30, 0, 0], y: -0.03 })],
  'anmol.frame': [p({ armR: [-70, 0, -8], foreR: [-94, 0, 0], handR: [30, 0, 0], head: [6, 0, 0], armL: [-20, 0, 14], foreL: [-90, 0, 0] }), THROW[1]],
  'anmol.ult': [p({ spine: [-4, 0, 0], armR: [-160, 0, -24], foreR: [-14, 0, 0], armL: [-160, 0, 24], foreL: [-14, 0, 0], head: [-14, 0, 0] }), p({ spine: [-10, 0, 0], head: [-24, 0, 0], armR: [-172, 0, -10], foreR: [-6, 0, 0], armL: [-172, 0, 10], foreL: [-6, 0, 0], thighL: [6, 0, 6], shinL: [14, 0, 0], thighR: [10, 0, -6], shinR: [26, 0, 0], y: 0 })],
  // pulls his own leg off and throws it
  'akshat.force': [{ hips: [0, -10, 0], spine: [34, 0, 0], chest: [12, 0, 0], head: [-6, 0, 0], armR: [-54, 0, 8], foreR: [-40, 0, 0], armL: [-62, 0, -4], foreL: [-36, 0, 0], thighL: [-92, 0, 4], shinL: [70, 0, 0], thighR: [2, 0, -4], shinR: [10, 0, 0], y: -0.02 }, n(THROW[1], { thighL: [-20, 0, 6], shinL: [128, 0, 0] })],
  'akshat.field': [p({ spine: [-12, 0, 0], chest: [-8, 0, 0], head: [-22, 0, 0], ...MIC, armR: [-78, 0, 4], armL: [-20, 0, 26], foreL: [-90, 0, 0] }), p({ spine: [22, 0, 8], chest: [6, 0, -10], head: [-16, 0, 14], armR: [-150, 0, -40], foreR: [-50, 0, 0], armL: [-70, 0, 50], foreL: [-20, 0, 0], ...DEEP })],
  'akshat.frame': [p({ spine: [8, 0, 0], head: [6, 0, 0], ...CHEEKS }), p({ spine: [2, 0, 8], chest: [0, 0, 6], neck: [0, 0, 8], head: [0, 0, 14], ...CHEEKS, thighL: [-74, 0, 8], shinL: [100, 0, 0] })],
  // moves back, turns round, leans down
  'akshat.ult': [p({ hips: [0, 90, 0], spine: [20, 30, 0], neck: [0, 40, 0], head: [0, 40, 0], armR: [-20, 0, -10], foreR: [-94, 30, 0], armL: [-20, 0, 10], foreL: [-94, -30, 0], ...DEEP, fwd: -0.2 }), p({ hips: [40, 178, 0], spine: [48, 0, 0], chest: [20, 0, 0], neck: [-6, 0, 0], head: [30, 0, 0], armR: [-70, 0, -8], foreR: [-20, 0, 0], armL: [-70, 0, 8], foreL: [-20, 0, 0], thighL: [-70, 0, 14], shinL: [40, 0, 0], thighR: [-70, 0, -14], shinR: [40, 0, 0], y: -0.16 })],
  'khush.force': [p({ spine: [8, 0, 0], armR: [-60, 0, -30], foreR: [-50, 0, 0], handR: [-50, 0, 0], armL: [-60, 0, 30], foreL: [-50, 0, 0], handL: [-50, 0, 0], head: [-4, 0, 8] }), p({ hips: [-12, 20, 0], spine: [-16, 8, 0], chest: [-8, 8, 0], neck: [12, -14, 0], head: [6, -12, 0], armR: [20, 0, -50], foreR: [-40, 0, 0], armL: [-40, 0, 44], foreL: [-60, 0, 0], thighR: [-98, 0, -6], shinR: [6, 0, 0], thighL: [6, 0, 6], shinL: [14, 0, 0], y: -0.03 })], 'khush.field': [p({ spine: [4, 0, 0], head: [-6, 0, 6], armR: [-120, 0, -10], foreR: [-40, 0, 0], armL: [-30, 0, 30], foreL: [-90, 0, 0] }), p({ spine: [-8, 0, 0], chest: [-6, 0, 0], head: [0, 0, 8], armR: [-40, 0, -56], foreR: [-60, 0, 0], handR: [-60, 0, 0], armL: [-40, 0, 56], foreL: [-60, 0, 0], handL: [-60, 0, 0] })],
  // the arm is the trunk
  'khush.frame': [p({ spine: [-8, -16, 0], chest: [0, -20, 0], neck: [0, 18, 0], head: [6, 16, 0], armR: [-70, 0, 6], foreR: [-130, 0, 0], armL: [-60, 0, -10], foreL: [-110, 20, 0] }), p({ hips: [0, 14, 0], spine: [16, 10, 0], chest: [6, 20, 0], neck: [0, -16, 0], head: [-6, -14, 0], armR: [-96, 0, 6], foreR: [0, 0, 0], armL: [-70, 0, -24], foreL: [-60, 0, 0], ...DEEP })],
  'khush.ult': [BOTH_UP, BOTH_DOWN],
  'keerti.force': THROW,
  'keerti.field': [p({ spine: [-10, 0, 6], head: [-12, 0, 10], armR: [-140, 0, -20], foreR: [-100, 0, 0], armL: [-150, 0, 40], foreL: [-30, 0, 0] }), { spine: [8, 0, 12], chest: [4, 0, 8], neck: [6, 0, 14], head: [12, 0, 18], armR: [-50, 0, 14], foreR: [-128, 0, 20], armL: [-50, 0, -14], foreL: [-128, 0, -20], thighL: [-88, 0, 10], shinL: [100, 0, 0], thighR: [-84, 0, -10], shinR: [104, 0, 0], y: -0.52 }],
  'keerti.frame': THROW,
  'keerti.ult': [p({ spine: [14, 0, 0], chest: [8, 0, 0], neck: [10, 0, 0], head: [18, 0, 0], ...CHEEKS }), p({ spine: [-16, 0, 0], chest: [-14, 0, 0], neck: [-12, 0, 0], head: [-22, 0, 0], armR: [10, 0, -44], foreR: [-20, 0, 0], armL: [10, 0, 44], foreL: [-20, 0, 0], thighL: [-14, 0, 12], shinL: [16, 0, 0] })],
  'utkarsh.force': [p({ spine: [-8, 0, 0], head: [-8, 0, 0], ...DRIVER, armL: [-130, 0, 30], foreL: [-60, 0, 0] }), p({ spine: [20, 10, 0], chest: [10, 14, 0], head: [-10, -14, 0], ...DRIVER, armL: [-94, 0, -6], foreL: [-4, 0, 0], handL: [10, 0, 0], ...DEEP })],
  'utkarsh.field': [BOTH_UP, p({ spine: [12, 0, 0], ...DRIVER, armL: [-80, 0, 10], foreL: [-10, 0, 0], handL: [-70, 0, 0], ...DEEP })],
  'utkarsh.frame': [p({ spine: [6, 0, 0], armR: [-60, 0, -20], foreR: [-90, 0, 0], handR: [40, 0, 0], armL: [-60, 0, 20], foreL: [-90, 0, 0], handL: [40, 0, 0] }), p({ spine: [22, 0, 0], chest: [10, 0, 0], head: [-14, 0, 0], armR: [-92, 0, 4], foreR: [-16, 0, 0], handR: [50, 0, 0], armL: [-92, 0, -4], foreL: [-16, 0, 0], handL: [50, 0, 0], ...DEEP })],
  'utkarsh.ult': [p({ spine: [20, 0, 0], head: [6, 0, 0], armR: [30, 0, -60], foreR: [-60, 0, 0], armL: [30, 0, 60], foreL: [-60, 0, 0], ...DEEP }), p({ spine: [30, 0, 0], chest: [10, 0, 0], head: [-20, 0, 0], armR: [20, 0, -84], foreR: [-20, 0, 0], armL: [20, 0, 84], foreL: [-20, 0, 0], thighL: [-50, 0, 10], shinL: [70, 0, 0], thighR: [-10, 0, -10], shinR: [80, 0, 0] })],
  'kushal.force': [p({ spine: [-10, 0, 0], neck: [6, 0, 0], head: [10, 0, 0], ...CHEEKS }), p({ spine: [16, 0, 0], chest: [8, 0, 0], neck: [-8, 0, 0], head: [-14, 0, 0], armR: [40, 0, -34], foreR: [-30, 0, 0], armL: [40, 0, 34], foreL: [-30, 0, 0], ...DEEP })],
  'kushal.field': [BOTH_UP, BOTH_DOWN],
  // one pod, the other pod, eyes closed
  'kushal.frame': [p({ head: [6, 0, 0], armR: [-52, 0, -44], foreR: [-140, 0, 0], armL: [-52, 0, 44], foreL: [-140, 0, 0] }, STAND), p({ spine: [-4, 0, 4], neck: [4, 0, -6], head: [8, 0, -10], armR: [-6, 0, -12], foreR: [-20, 0, 0], armL: [-6, 0, 12], foreL: [-20, 0, 0] }, STAND)],
  'kushal.ult': [{ ...SIT, spine: [10, 0, 0], head: [16, 0, 0], armR: [-30, 0, -30], foreR: [-50, 0, 0], armL: [-30, 0, 30], foreL: [-50, 0, 0], y: -0.6 }, { ...SIT, spine: [-4, 0, 0], chest: [-4, 0, 0], head: [-6, 0, 0], armR: [-20, 0, -58], foreR: [-30, 0, 0], handR: [-40, 0, 0], armL: [-20, 0, 58], foreL: [-30, 0, 0], handL: [-40, 0, 0] }],
  'madhav.force': [p({ spine: [4, 0, 0], head: [6, 0, 6], armR: [-58, 0, 2], foreR: [-122, 26, 0], armL: [-58, 0, -2], foreL: [-122, -26, 0] }), p({ spine: [10, 0, 0], chest: [4, 0, 0], head: [-2, 0, 8], armR: [-66, 0, 0], foreR: [-108, 26, 0], armL: [-66, 0, 0], foreL: [-108, -26, 0], ...DEEP })], 'madhav.field': [p({ spine: [12, 0, 0], head: [10, 0, 0], ...CHEEKS }), n(BOTH_UP, { armR: [-140, 0, -50], armL: [-140, 0, 50] })],
  'madhav.frame': [p({ armR: [-50, 0, 6], foreR: [-128, 30, 0], armL: [-50, 0, -6], foreL: [-128, -30, 0], head: [6, 0, 8] }), p({ spine: [14, 0, 0], chest: [4, 0, 0], head: [-10, 0, 8], armR: [-84, 0, -22], foreR: [-10, 0, 0], handR: [-60, 0, 0], armL: [-84, 0, 22], foreL: [-10, 0, 0], handL: [-60, 0, 0], ...DEEP })],
  // slaps himself, then the collar and over the shoulder
  'madhav.ult': [p({ spine: [10, 16, 0], neck: [0, 22, 0], head: [6, 24, 10], armR: [-70, 0, 16], foreR: [-128, 20, 0], armL: [-20, 0, 40], foreL: [-60, 0, 0] }), p({ hips: [0, 40, 0], spine: [30, 24, 0], chest: [14, 24, 0], head: [-10, -10, 0], armR: [-120, 0, 4], foreR: [-10, 0, 0], armL: [-110, 0, -10], foreL: [-14, 0, 0], ...DEEP })],
  // plucks, and throws
  'kushagra.force': [p({ spine: [4, 0, 0], head: [14, 0, 6], armR: [-136, 0, 8], foreR: [-118, 0, 0], armL: [-40, 0, 20], foreL: [-60, 0, 0] }), THROW[1]],
  'kushagra.field': [p({ hips: [0, -20, 0], spine: [20, -20, 0], chest: [6, -20, 0], neck: [0, 26, 0], head: [0, 20, 0], armR: [-20, 0, -30], foreR: [-40, 0, 0], armL: [-60, 0, -20], foreL: [-50, 0, 0] }), p({ hips: [0, 20, 0], spine: [32, 20, 0], chest: [10, 20, 0], neck: [-10, -20, 0], head: [-14, -16, 0], armR: [-60, 0, 8], foreR: [-16, 0, 0], armL: [-50, 0, -26], foreL: [-40, 0, 0], ...DEEP })],
  'kushagra.frame': [p({ armR: [-54, 0, 4], foreR: [-90, 34, 0], armL: [-54, 0, -4], foreL: [-90, -34, 0], head: [12, 0, 0] }), THROW[1]],
  // on the saddle, hands on the bars
  'kushagra.ult': [p({ hips: [0, 0, 0], spine: [6, 0, 0], armR: [-120, 0, -20], foreR: [-30, 0, 0], armL: [-30, 0, 20], foreL: [-90, 0, 0] }), { spine: [10, 0, 0], chest: [4, 0, 0], head: [-10, 0, 0], armR: [-70, 0, -4], foreR: [-24, 0, 0], armL: [-70, 0, 4], foreL: [-24, 0, 0], thighL: [-78, 0, 12], shinL: [76, 0, 0], thighR: [-78, 0, -12], shinR: [76, 0, 0], y: 0.12 }],
  'abhishek.force': [n(BOTH_UP, { spine: [-14, 0, 0] }), BOTH_DOWN],
  'abhishek.field': [p({ spine: [-10, 0, 0], chest: [-8, 0, 0], head: [-14, 0, 0], ...MIC, armL: [-60, 0, 60], foreL: [-20, 0, 0] }), p({ spine: [-16, 0, 0], chest: [-14, 0, 0], neck: [-8, 0, 0], head: [-20, 0, 6], ...MIC, armL: [-130, 0, 56], foreL: [-10, 0, 0], handL: [-30, 0, 0] })],
  // folds his hands, and one finger: careful
  'abhishek.frame': [p({ spine: [10, 0, 0], head: [12, 0, 0], armR: [-46, 0, -6], foreR: [-104, 44, 0], handR: [-30, 0, 0], armL: [-46, 0, 6], foreL: [-104, -44, 0], handL: [-30, 0, 0] }, STAND), p({ spine: [-4, 0, 0], chest: [-6, 0, 0], head: [-2, 0, 0], armR: [-66, 0, -8], foreR: [-92, 0, 0], armL: [10, 0, 40], foreL: [-80, 0, -30] }, STAND)],
  // on the phone, then points
  'abhishek.ult': [p({ spine: [-4, 0, 0], neck: [0, 0, -8], head: [0, 0, -12], armR: [-50, 0, -40], foreR: [-142, 0, 0], armL: [-20, 0, 30], foreL: [-90, 0, 0] }, STAND), p({ spine: [8, 10, 0], chest: [4, 20, 0], head: [0, -16, 0], armR: [-92, 0, -4], foreR: [-2, 0, 0], armL: [10, 0, 40], foreL: [-90, 0, -30] })],
};
const party = (o: Pose): Pose => ({ ...STAND, hips: [0, 32, 0], spine: [-5, 0, 0], chest: [-5, 0, 0], head: [-4, 6, 0], ...o });
export const GANG_WIN: Record<GangId, Pose> = {
  anmol: party({ armR: [-150, 0, -30], foreR: [-20, 0, 0], armL: [-20, 0, 10], foreL: [-96, -34, 0] }), akshat: party({ ...CHEEKS, head: [0, 6, 14], thighL: [-40, 0, 8], shinL: [96, 0, 0] }), khush: party({ armR: [-44, 0, 6], foreR: [-88, 30, 0], armL: [-44, 0, -6], foreL: [-88, -30, 0], head: [8, 0, 10] }),
  keerti: { hips: [0, 28, 0], spine: [10, 0, 6], chest: [4, 0, 4], neck: [8, 0, 10], head: [14, 0, 14], armR: [-54, 0, 12], foreR: [-128, 0, 20], armL: [-54, 0, -12], foreL: [-128, 0, -20], ...SIT }, utkarsh: party({ armR: [-150, 0, -30], foreR: [-20, 0, 0], armL: [-140, 0, 40], foreL: [-20, 0, 0] }), kushal: party({ armR: [-40, 0, -46], foreR: [-142, 0, 0], armL: [-6, 0, 12], foreL: [-20, 0, 0], head: [6, 0, -10] }),
  madhav: party({ armR: [-96, 0, -78], foreR: [-108, 0, 0], armL: [-96, 0, 78], foreL: [-108, 0, 0] }), kushagra: party({ armR: [-30, 0, -10], foreR: [-94, 0, 0], armL: [-60, 0, 0], foreL: [-110, -10, 0], head: [10, 0, 0] }), abhishek: party({ ...MIC, armL: [-150, 0, 50], foreL: [-6, 0, 0], head: [-18, 0, 0] }),
};
/** what they do in their own film: before and after the big moment */
export const GANG_SCENE: Record<GangId, [Pose, Pose]> = {
  // turned round, both hands where it itches
  anmol: [p({ hips: [0, 60, 0], spine: [4, 0, 0], neck: [0, -20, 0], head: [6, -30, 0], armR: [34, 0, -14], foreR: [-50, 0, 0], armL: [20, 0, 20], foreL: [-60, 0, 0] }), p({ hips: [0, 150, 0], spine: [24, 0, 0], chest: [6, 0, 0], neck: [0, 34, 0], head: [-14, 40, 0], armR: [46, 0, -8], foreR: [-58, 0, 0], armL: [46, 0, 8], foreL: [-58, 0, 0], ...DEEP })],
  akshat: [GANG_CAST['akshat.field'][0], p({ hips: [0, -10, 0], spine: [30, 0, 0], chest: [14, 0, 0], neck: [-10, 0, 0], head: [-16, 0, 0], armR: [-100, 0, -16], foreR: [-26, 0, 0], armL: [-100, 0, 16], foreL: [-26, 0, 0], ...DEEP })], khush: [GANG_CAST['khush.force'][0], n(BOTH_UP, { ...DEEP })], keerti: [GANG_WIN.keerti, GANG_CAST['khush.frame'][1]], utkarsh: [GANG_CAST['utkarsh.force'][0], p({ spine: [-4, 0, 0], head: [6, 0, 0], armR: [-88, 0, -8], foreR: [0, 0, 0], handR: [-30, 0, 0], armL: [-10, 0, 20], foreL: [-90, 0, 0] }, STAND)],
  kushal: [GANG_CAST['kushal.ult'][0], GANG_CAST['kushal.ult'][1]], madhav: [GANG_WIN.madhav, BOTH_UP], kushagra: [GANG_CAST['kushagra.frame'][0], p({ armR: [-90, 0, -4], foreR: [-4, 0, 0], armL: [10, 0, 40], foreL: [-80, 0, -30] }, STAND)], abhishek: [GANG_CAST['abhishek.field'][0], GANG_CAST['abhishek.field'][1]],
};

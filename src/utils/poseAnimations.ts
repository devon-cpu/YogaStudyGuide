export interface JointAngles {
  spineRotX?: number;
  spineRotZ?: number;
  spineRotY?: number;
  chestRotX?: number;
  chestRotZ?: number;
  neckRotX?: number;
  lShoulderRotZ?: number;
  lShoulderRotX?: number;
  lShoulderRotY?: number;
  lElbowRotX?: number;
  rShoulderRotZ?: number;
  rShoulderRotX?: number;
  rShoulderRotY?: number;
  rElbowRotX?: number;
  lHipRotX?: number;
  lHipRotZ?: number;
  lKneeRotX?: number;
  lAnkleRotX?: number;
  rHipRotX?: number;
  rHipRotZ?: number;
  rKneeRotX?: number;
  rAnkleRotX?: number;
  rootY?: number;
  rootRotY?: number;
}

export interface YogaPose {
  name: string;
  sanskrit: string;
  joints: JointAngles;
}

const DEG = Math.PI / 180;

export const YOGA_POSES: YogaPose[] = [
  { name: 'Mountain Pose', sanskrit: 'Tadasana', joints: {} },
  {
    name: 'Warrior II', sanskrit: 'Virabhadrasana II',
    joints: { lHipRotX: -70*DEG, lHipRotZ: -15*DEG, lKneeRotX: 70*DEG, rHipRotX: 15*DEG, rHipRotZ: 15*DEG, lShoulderRotZ: 85*DEG, rShoulderRotZ: -85*DEG, rootY: -0.3 },
  },
  {
    name: 'Warrior I', sanskrit: 'Virabhadrasana I',
    joints: { lHipRotX: -70*DEG, lKneeRotX: 70*DEG, rHipRotX: 20*DEG, lShoulderRotX: -170*DEG, rShoulderRotX: -170*DEG, chestRotX: -10*DEG, rootY: -0.3 },
  },
  {
    name: 'Tree Pose', sanskrit: 'Vrksasana',
    joints: { rHipRotX: -35*DEG, rHipRotZ: -65*DEG, rKneeRotX: 90*DEG, lShoulderRotX: -170*DEG, rShoulderRotX: -170*DEG },
  },
  {
    name: 'Triangle Pose', sanskrit: 'Trikonasana',
    joints: { lHipRotZ: -30*DEG, rHipRotZ: 30*DEG, spineRotZ: 55*DEG, lShoulderRotZ: 85*DEG, rShoulderRotZ: -85*DEG },
  },
  {
    name: 'Forward Fold', sanskrit: 'Uttanasana',
    joints: { spineRotX: 80*DEG, chestRotX: 30*DEG, lShoulderRotX: 10*DEG, rShoulderRotX: 10*DEG, lElbowRotX: -15*DEG, rElbowRotX: -15*DEG, rootY: -0.1 },
  },
  {
    name: 'Chair Pose', sanskrit: 'Utkatasana',
    joints: { lHipRotX: -55*DEG, rHipRotX: -55*DEG, lKneeRotX: 55*DEG, rKneeRotX: 55*DEG, lShoulderRotX: -170*DEG, rShoulderRotX: -170*DEG, spineRotX: 15*DEG, rootY: -0.5 },
  },
  {
    name: 'Warrior III', sanskrit: 'Virabhadrasana III',
    joints: { spineRotX: 75*DEG, rHipRotX: 95*DEG, lShoulderRotX: -170*DEG, rShoulderRotX: -170*DEG, rootY: -0.05 },
  },
  {
    name: 'Half Moon', sanskrit: 'Ardha Chandrasana',
    joints: { spineRotZ: 50*DEG, rHipRotZ: -70*DEG, rHipRotX: 20*DEG, lShoulderRotZ: 85*DEG, rShoulderRotZ: -85*DEG, chestRotZ: 10*DEG },
  },
  {
    name: 'Dancer Pose', sanskrit: 'Natarajasana',
    joints: { rHipRotX: 50*DEG, rKneeRotX: 90*DEG, lShoulderRotX: -160*DEG, rShoulderRotX: 40*DEG, rElbowRotX: -90*DEG, chestRotX: -20*DEG, spineRotX: 15*DEG },
  },
];

export function lerpJoints(from: JointAngles, to: JointAngles, t: number): JointAngles {
  const keys = new Set([...Object.keys(from), ...Object.keys(to)]);
  const result: JointAngles = {};
  keys.forEach(key => {
    const k = key as keyof JointAngles;
    const a = from[k] ?? 0;
    const b = to[k] ?? 0;
    (result as any)[k] = a + (b - a) * t;
  });
  return result;
}

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

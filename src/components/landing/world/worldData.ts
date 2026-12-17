import type { KingdomId, PlatformId } from '../platforms';

/* ============================================================
   APIvue miniature world
   ------------------------------------------------------------
   One continuous geography. Coordinates are expressed in world
   units: X spans the valley, Y is elevation, Z carries the
   journey from the entrance towards the APIvue complex.
   ============================================================ */

export type Triple = [number, number, number];

export interface CoreDefinition {
  id: PlatformId;
  label: string;
  kingdom: Exclude<KingdomId, 'apivue'>;
  position: Triple;
  anchor: Triple;
  color: number;
  rim: number;
  scale: number;
  rotation: number;
}

export interface CameraKeyframe {
  p: number;
  position: Triple;
  target: Triple;
  fov?: number;
}

export interface RouteDefinition {
  id: string;
  points: Triple[];
  reveal: [number, number];
  width?: number;
  signalSpeed?: number;
  glow?: number;
}

export interface StageDefinition {
  id: string;
  index: string;
  kingdom: string;
  platform?: string;
  title: string;
  body: string;
  range: [number, number];
  align: 'left' | 'right' | 'center';
}

export const WORLD_COLORS = {
  sky: 0xcadbe8,
  fog: 0xc7dbe8,
  ground: 0xc3d8e6,
  groundDeep: 0xaac4d6,
  white: 0xf5f8fa,
  softWhite: 0xe8f1f6,
  ceramic: 0xf8fbfd,
  blue: 0x6a8aa8,
  blueDeep: 0x3e6383,
  blueLight: 0xa9c5d8,
  ink: 0x172b3a,
  teal: 0x5f9398,
  indigo: 0x6e7fa4,
  crystal: 0xd7e8f3,
};

export const CORE_DEFINITIONS: CoreDefinition[] = [
  {
    id: 'github',
    label: 'GitHub',
    kingdom: 'development',
    position: [-42, 4.45, 54],
    anchor: [-42, 0, 54],
    color: 0x86aecb,
    rim: 0xe7f5fc,
    scale: 1.05,
    rotation: 0.12,
  },
  {
    id: 'codeforces',
    label: 'Codeforces',
    kingdom: 'cp',
    position: [-2, 4.45, 20],
    anchor: [-2, 0, 20],
    color: 0x6d95bd,
    rim: 0xdcecf8,
    scale: 1,
    rotation: -0.32,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    kingdom: 'cp',
    position: [38, 4.35, 20],
    anchor: [38, 0, 20],
    color: 0x93c9dd,
    rim: 0xf0fbff,
    scale: 0.98,
    rotation: 0.46,
  },
  {
    id: 'tryhackme',
    label: 'TryHackMe',
    kingdom: 'security',
    position: [18, 4.3, -36],
    anchor: [18, 0, -36],
    color: 0x64a8ab,
    rim: 0xe6f8f5,
    scale: 0.98,
    rotation: 0.22,
  },
  {
    id: 'hackthebox',
    label: 'Hack The Box',
    kingdom: 'security',
    position: [58, 4.45, -36],
    anchor: [58, 0, -36],
    color: 0x788cba,
    rim: 0xe6ecfb,
    scale: 1.02,
    rotation: -0.18,
  },
];

export const APIVUE_POSITION: Triple = [0, 0, -110];
export const APIVUE_CORE_POSITION: Triple = [0, 20.5, -110];

export const CP_ENTRANCE: Triple = [8, 0.8, 42];
export const CP_JOIN: Triple = [18, 0.8, -2];
export const CYBER_ENTRANCE: Triple = [38, 0.8, -18];
export const CYBER_JOIN: Triple = [38, 0.8, -60];

export const ROUTES: RouteDefinition[] = [
  {
    id: 'github-to-cp',
    points: [
      [-42, 1.16, 54],
      [-34, 1.14, 59],
      [-24, 1.06, 57],
      [-14, 1.02, 52],
      [-4, 1.0, 46],
      [8, 1.02, 42],
    ],
    reveal: [0.105, 0.3],
    glow: 0.66,
    signalSpeed: 0.11,
  },
  {
    id: 'cp-entry-codeforces',
    points: [
      [8, 1.02, 42],
      [3, 1.0, 37],
      [-1, 1.0, 34],
      [-2, 1.04, 33.4],
    ],
    reveal: [0.29, 0.375],
    glow: 0.72,
    signalSpeed: 0.15,
  },
  {
    id: 'cp-entry-leetcode',
    points: [
      [8, 1.02, 42],
      [18, 1.0, 36],
      [29, 1.0, 31],
      [38, 1.04, 33.4],
    ],
    reveal: [0.375, 0.46],
    glow: 0.72,
    signalSpeed: 0.15,
  },
  {
    id: 'codeforces-to-join',
    points: [
      [-2, 1.06, 7],
      [4, 1.04, 13],
      [11, 1.0, 5],
      [18, 1.02, -2],
    ],
    reveal: [0.43, 0.53],
    glow: 0.7,
    signalSpeed: -0.14,
  },
  {
    id: 'leetcode-to-join',
    points: [
      [38, 1.06, 7],
      [32, 1.04, 13],
      [25, 1.0, 5],
      [18, 1.02, -2],
    ],
    reveal: [0.46, 0.54],
    glow: 0.7,
    signalSpeed: -0.14,
  },
  {
    id: 'cp-to-cyber',
    points: [
      [18, 1.02, -2],
      [25, 1.0, -9],
      [33, 0.98, -13],
      [38, 1.0, -18],
    ],
    reveal: [0.52, 0.61],
    glow: 0.68,
    signalSpeed: 0.13,
  },
  {
    id: 'cyber-entry-tryhackme',
    points: [
      [38, 1.0, -18],
      [32, 1.0, -26],
      [25, 1.0, -28],
      [18, 1.02, -24],
    ],
    reveal: [0.57, 0.66],
    glow: 0.7,
    signalSpeed: 0.15,
  },
  {
    id: 'cyber-entry-hackthebox',
    points: [
      [38, 1.0, -18],
      [45, 1.0, -26],
      [52, 1.0, -28],
      [58, 1.02, -23],
    ],
    reveal: [0.65, 0.75],
    glow: 0.7,
    signalSpeed: 0.15,
  },
  {
    id: 'tryhackme-to-join',
    points: [
      [18, 1.04, -48],
      [24, 1.0, -53],
      [31, 1.0, -57],
      [38, 1.0, -60],
    ],
    reveal: [0.71, 0.79],
    glow: 0.7,
    signalSpeed: -0.14,
  },
  {
    id: 'hackthebox-to-join',
    points: [
      [58, 1.04, -49.2],
      [52, 1.0, -54],
      [45, 1.0, -57],
      [38, 1.0, -60],
    ],
    reveal: [0.72, 0.8],
    glow: 0.7,
    signalSpeed: -0.14,
  },
  {
    id: 'cyber-to-apivue',
    points: [
      [38, 1.0, -60],
      [34, 1.0, -70],
      [28, 1.02, -77],
      [16, 1.06, -81],
      [0, 1.18, -82],
    ],
    reveal: [0.79, 0.9],
    glow: 0.82,
    signalSpeed: 0.1,
  },
];

export const SOURCE_ROUTES: RouteDefinition[] = [
  {
    id: 'source-github',
    points: [
      [-42, 6.2, 54],
      [-31, 16, 30],
      [-19, 23, -18],
      [-8, 19, -88],
      [0, 22, -110],
    ],
    reveal: [0.84, 0.94],
    width: 0.11,
    signalSpeed: 0.07,
    glow: 0.85,
  },
  {
    id: 'source-codeforces',
    points: [
      [-2, 6.1, 20],
      [3, 15, 4],
      [-1, 21, -40],
      [-4, 17, -92],
      [0, 22.2, -110],
    ],
    reveal: [0.852, 0.948],
    width: 0.1,
    signalSpeed: 0.07,
    glow: 0.85,
  },
  {
    id: 'source-leetcode',
    points: [
      [38, 6.2, 20],
      [29, 14, -2],
      [20, 19, -50],
      [10, 17, -94],
      [0, 22.2, -110],
    ],
    reveal: [0.864, 0.956],
    width: 0.1,
    signalSpeed: 0.07,
    glow: 0.85,
  },
  {
    id: 'source-tryhackme',
    points: [
      [18, 6.2, -36],
      [14, 13, -56],
      [9, 18, -82],
      [4, 17, -102],
      [0, 22.3, -110],
    ],
    reveal: [0.876, 0.964],
    width: 0.1,
    signalSpeed: 0.07,
    glow: 0.85,
  },
  {
    id: 'source-hackthebox',
    points: [
      [58, 6.2, -36],
      [42, 15, -55],
      [25, 20, -84],
      [11, 17, -104],
      [0, 22.4, -110],
    ],
    reveal: [0.888, 0.972],
    width: 0.1,
    signalSpeed: 0.07,
    glow: 0.85,
  },
];

export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  {
    p: 0,
    position: [8, 34, 134],
    target: [-28, 4, 56],
    fov: 41,
  },
  {
    p: 0.075,
    position: [-2, 25, 104],
    target: [-38, 4, 56],
    fov: 39,
  },
  {
    p: 0.14,
    position: [-25, 15, 86],
    target: [-42, 4, 54],
    fov: 37,
  },
  {
    p: 0.205,
    position: [-44, 9.3, 70],
    target: [-42, 3.8, 54],
    fov: 36,
  },
  {
    p: 0.255,
    position: [-27, 13, 60],
    target: [-8, 3.4, 43],
    fov: 38,
  },
  {
    p: 0.315,
    position: [5, 10.4, 43],
    target: [-2, 3.7, 21],
    fov: 36,
  },
  {
    p: 0.365,
    position: [-2, 7.6, 29],
    target: [-2, 3.8, 20],
    fov: 35,
  },
  {
    p: 0.415,
    position: [21, 9.8, 33],
    target: [37, 3.8, 21],
    fov: 38,
  },
  {
    p: 0.465,
    position: [43, 7.4, 28],
    target: [38, 3.7, 20],
    fov: 35,
  },
  {
    p: 0.515,
    position: [28, 11.5, 9],
    target: [18, 3, -1],
    fov: 39,
  },
  {
    p: 0.565,
    position: [32, 14, -6],
    target: [24, 4, -30],
    fov: 38,
  },
  {
    p: 0.615,
    position: [24, 9, -25],
    target: [18, 4, -37],
    fov: 35,
  },
  {
    p: 0.675,
    position: [52, 16, -10],
    target: [58, 4.5, -37],
    fov: 38,
  },
  {
    p: 0.745,
    position: [40, 13.6, -53],
    target: [28, 3.2, -69],
    fov: 40,
  },
  {
    p: 0.81,
    position: [23, 17, -76],
    target: [4, 6.1, -108],
    fov: 39,
  },
  {
    p: 0.872,
    position: [15, 26, -72],
    target: [0, 13, -114],
    fov: 38,
  },
  {
    p: 0.925,
    position: [-14, 24, -84],
    target: [0, 13, -112],
    fov: 40,
  },
  {
    p: 0.955,
    position: [-8, 42, -142],
    target: [0, 8, -100],
    fov: 42,
  },
  {
    p: 0.978,
    position: [12, 70, -184],
    target: [4, 3, -72],
    fov: 44,
  },
  {
    p: 1,
    position: [16, 84, -196],
    target: [4, 1, -58],
    fov: 45,
  },
];

export const STAGES: StageDefinition[] = [
  {
    id: 'github',
    index: '01',
    kingdom: 'Development Kingdom',
    platform: 'GitHub',
    title: 'Where your work begins.',
    body: 'Repositories, contributions and the work you build — held in a campus of layered, branching structures.',
    range: [0.1, 0.225],
    align: 'left',
  },
  {
    id: 'codeforces',
    index: '02',
    kingdom: 'CP & DSA Kingdom',
    platform: 'Codeforces',
    title: 'Where problem-solving meets competition.',
    body: 'A tiered arena for contests, ratings and the decisions that happen under pressure.',
    range: [0.29, 0.385],
    align: 'right',
  },
  {
    id: 'leetcode',
    index: '02',
    kingdom: 'CP & DSA Kingdom',
    platform: 'LeetCode',
    title: 'Where every problem becomes progress.',
    body: 'A precise, repeated landscape for algorithms, patterns and the practice that compounds.',
    range: [0.395, 0.485],
    align: 'left',
  },
  {
    id: 'tryhackme',
    index: '03',
    kingdom: 'Cybersecurity Kingdom',
    platform: 'TryHackMe',
    title: 'Where security knowledge becomes practical.',
    body: 'A learning labyrinth of rooms, paths and layered challenges designed to be explored.',
    range: [0.565, 0.665],
    align: 'right',
  },
  {
    id: 'hackthebox',
    index: '03',
    kingdom: 'Cybersecurity Kingdom',
    platform: 'Hack The Box',
    title: 'Where technical challenges push boundaries.',
    body: 'A vault-like practice ground built from secure infrastructure, machines and hard problems.',
    range: [0.665, 0.765],
    align: 'left',
  },
  {
    id: 'apivue',
    index: '04',
    kingdom: 'APIvue Kingdom',
    platform: 'APIvue',
    title: 'One connected intelligence.',
    body: 'Five source paths meet inside a layered architectural core. The complete developer universe comes into view.',
    range: [0.83, 0.955],
    align: 'center',
  },
  {
    id: 'world',
    index: '',
    kingdom: 'The connected universe',
    title: 'Different platforms. One connected intelligence.',
    body: 'Build, solve, secure and connect. Your developer universe comes together with APIvue.',
    range: [0.958, 1.08],
    align: 'center',
  },
];

export function routeProgress(reveal: [number, number], progress: number) {
  const [start, end] = reveal;
  return Math.min(1, Math.max(0, (progress - start) / Math.max(0.0001, end - start)));
}

export function stageVisibility(range: [number, number], progress: number) {
  const [start, end] = range;
  const fade = Math.min(0.018, (end - start) * 0.28);
  const inFade = Math.min(1, Math.max(0, (progress - start) / fade));
  const outFade = Math.min(1, Math.max(0, (end - progress) / fade));
  const easedIn = inFade * inFade * (3 - 2 * inFade);
  const easedOut = outFade * outFade * (3 - 2 * outFade);
  return Math.min(easedIn, easedOut);
}

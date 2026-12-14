import type { ReactNode } from 'react';

/* ============================================================
   Platform identities used by the APIvue landing experience.
   These are illustrative representations, not live integrations.
   ============================================================ */

export type PlatformId =
  | 'github'
  | 'leetcode'
  | 'codeforces'
  | 'hackerrank'
  | 'codechef'
  | 'atcoder';

export interface Platform {
  id: PlatformId;
  name: string;
  code: string;
  kind: string;
  metric: string;
  metricLabel: string;
  contribution: string;
  tone: 'ink' | 'slate' | 'blue';
}

export const platforms: Platform[] = [
  {
    id: 'github',
    name: 'GitHub',
    code: 'GH',
    kind: 'Code hosting',
    metric: '1,284',
    metricLabel: 'commits this month',
    contribution: 'Repositories, commits, pull requests',
    tone: 'ink',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    code: 'LC',
    kind: 'Problem solving',
    metric: '2,481',
    metricLabel: 'problems solved',
    contribution: 'Problems, difficulty, streaks',
    tone: 'slate',
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    code: 'CF',
    kind: 'Competitive programming',
    metric: '1,842',
    metricLabel: 'current rating',
    contribution: 'Contests, ratings, problem tags',
    tone: 'blue',
  },
  {
    id: 'hackerrank',
    name: 'HackerRank',
    code: 'HR',
    kind: 'Skill tracks',
    metric: '5',
    metricLabel: 'skill badges',
    contribution: 'Tracks, badges, certifications',
    tone: 'slate',
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    code: 'CC',
    kind: 'Contests',
    metric: '1,736',
    metricLabel: 'peak rating',
    contribution: 'Contests, practice, ratings',
    tone: 'blue',
  },
  {
    id: 'atcoder',
    name: 'AtCoder',
    code: 'AT',
    kind: 'Contests',
    metric: '1,212',
    metricLabel: 'rated contests',
    contribution: 'Rated contests, progress',
    tone: 'ink',
  },
];

export function getPlatform(id: PlatformId): Platform {
  return platforms.find((platform) => platform.id === id) ?? platforms[0];
}

/* ------------------------------------------------------------
   Custom platform glyphs. Deliberately geometric and monochrome
   so they belong to the APIvue visual system rather than looking
   like pasted brand assets.
   ------------------------------------------------------------ */

function LeetCodeGlyph() {
  return (
    <>
      <path d="M9.2 7.4 4.6 12l4.6 4.6" />
      <path d="M14.8 7.4 19.4 12l-4.6 4.6" />
      <path d="M13.4 5.2 10.6 18.8" />
    </>
  );
}

function CodeforcesGlyph() {
  return (
    <>
      <path d="M5 18.5v-4.2" strokeLinecap="round" />
      <path d="M9.7 18.5v-8.1" strokeLinecap="round" />
      <path d="M14.3 18.5v-12" strokeLinecap="round" />
      <path d="M19 18.5v-6.2" strokeLinecap="round" />
    </>
  );
}

function HackerRankGlyph() {
  return (
    <>
      <path d="m12 3.4 7.3 4.2v8.8L12 20.6l-7.3-4.2V7.6L12 3.4Z" />
      <path d="M9.2 8.5v7M14.8 8.5v7M9.2 12h5.6" strokeLinecap="round" />
    </>
  );
}

function CodeChefGlyph() {
  return (
    <>
      <path d="M5.2 16.8a6.8 6.8 0 1 1 13.6 0" />
      <path d="M4.2 17h15.6" strokeLinecap="round" />
      <path d="M10 13.5c0-1.1.9-2 2-2s2 .9 2 2" strokeLinecap="round" />
      <path d="M12 17v2.4" strokeLinecap="round" />
    </>
  );
}

function AtCoderGlyph() {
  return (
    <>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" />
      <path d="M8 16.4 12 7.6l4 8.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.7 13.6h4.6" strokeLinecap="round" />
    </>
  );
}

function GithubGlyph() {
  return (
    <>
      <path d="M15 22v-3.4c.04-1-.35-1.96-1.1-2.64 3.6-.4 5.6-2.3 5.6-6.2 0-1.4-.5-2.68-1.3-3.66.14-1.1.1-2.22-.3-3.2 0 0-1.4-.4-4.1 1.6a12.6 12.6 0 0 0-6.4 0C4.7 2.5 3.3 2.9 3.3 2.9c-.4.98-.44 2.1-.3 3.2A5.4 5.4 0 0 0 1.7 9.8c0 3.86 2 5.76 5.6 6.2A3.7 3.7 0 0 0 6.2 18.5V22" />
      <path d="M6.2 19.1c-1.3.5-2.6.2-3.4-1" strokeLinecap="round" />
    </>
  );
}

export function PlatformGlyph({
  id,
  className,
}: {
  id: PlatformId;
  className?: string;
}) {
  let glyph: ReactNode;
  switch (id) {
    case 'github':
      glyph = <GithubGlyph />;
      break;
    case 'leetcode':
      glyph = <LeetCodeGlyph />;
      break;
    case 'codeforces':
      glyph = <CodeforcesGlyph />;
      break;
    case 'hackerrank':
      glyph = <HackerRankGlyph />;
      break;
    case 'codechef':
      glyph = <CodeChefGlyph />;
      break;
    case 'atcoder':
      glyph = <AtCoderGlyph />;
      break;
    default:
      glyph = null;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {glyph}
    </svg>
  );
}

/* ------------------------------------------------------------
   Native positions inside the pinned 3D stage, expressed as
   percentages so the SVG wiring and the DOM nodes always agree.
   ------------------------------------------------------------ */

export interface ScenePosition {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  delay: number;
}

export const desktopScenePositions: Record<PlatformId | 'hub', ScenePosition> = {
  github: { x: 24.5, y: 27, z: 30, rx: 9, ry: 15, rz: -2.4, scale: 1, delay: 0 },
  leetcode: { x: 76.5, y: 24, z: 90, rx: 7, ry: -14, rz: 2.2, scale: 1.02, delay: 0.025 },
  codeforces: { x: 20.5, y: 65, z: 120, rx: 8, ry: 13, rz: 1.6, scale: 0.94, delay: 0.05 },
  hackerrank: { x: 80.5, y: 63, z: -20, rx: 10, ry: -12, rz: -1.8, scale: 0.94, delay: 0.075 },
  codechef: { x: 11.5, y: 43.5, z: -130, rx: 6, ry: 18, rz: 3, scale: 0.74, delay: 0.1 },
  atcoder: { x: 88.5, y: 42, z: -100, rx: 6, ry: -18, rz: -3, scale: 0.74, delay: 0.125 },
  hub: { x: 50, y: 55, z: 0, rx: 0, ry: 0, rz: 0, scale: 1, delay: 0 },
};

export const mobileScenePositions: Record<PlatformId | 'hub', ScenePosition> = {
  github: { x: 20, y: 31, z: 30, rx: 8, ry: 14, rz: -2, scale: 0.78, delay: 0 },
  leetcode: { x: 80, y: 30, z: 60, rx: 7, ry: -14, rz: 2, scale: 0.78, delay: 0.03 },
  codeforces: { x: 23, y: 71, z: 40, rx: 8, ry: 12, rz: 1.5, scale: 0.74, delay: 0.06 },
  hackerrank: { x: 77, y: 70, z: 20, rx: 8, ry: -12, rz: -1.5, scale: 0.74, delay: 0.09 },
  codechef: { x: 19, y: 45, z: -130, rx: 6, ry: 18, rz: 3, scale: 0.62, delay: 0.1 },
  atcoder: { x: 81, y: 44, z: -100, rx: 6, ry: -18, rz: -3, scale: 0.62, delay: 0.12 },
  hub: { x: 50, y: 53, z: 0, rx: 0, ry: 0, rz: 0, scale: 0.82, delay: 0 },
};

import type { ReactNode } from 'react';

/* ============================================================
   Platform and kingdom identities used by the APIvue landing
   experience. These are illustrative representations, not live
   integrations.
   ============================================================ */

export type PlatformId =
  | 'github'
  | 'codeforces'
  | 'leetcode'
  | 'tryhackme'
  | 'hackthebox';

export type KingdomId = 'development' | 'cp' | 'security' | 'apivue';

export interface Platform {
  id: PlatformId;
  name: string;
  code: string;
  kind: string;
  metric: string;
  metricLabel: string;
  contribution: string;
  tone: 'ink' | 'slate' | 'blue' | 'teal' | 'indigo';
  kingdom: Exclude<KingdomId, 'apivue'>;
}

export interface Kingdom {
  id: KingdomId;
  index: string;
  name: string;
  shortName: string;
  platforms: PlatformId[];
  description: string;
  route: string;
}

export const platforms: Platform[] = [
  {
    id: 'github',
    name: 'GitHub',
    code: 'GH',
    kind: 'Development',
    metric: '1,284',
    metricLabel: 'commits this month',
    contribution: 'Repositories, commits and pull requests',
    tone: 'ink',
    kingdom: 'development',
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    code: 'CF',
    kind: 'Competitive programming',
    metric: '1,842',
    metricLabel: 'current rating',
    contribution: 'Contests, ratings and problem tags',
    tone: 'blue',
    kingdom: 'cp',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    code: 'LC',
    kind: 'Problem solving',
    metric: '2,481',
    metricLabel: 'problems solved',
    contribution: 'Problems, difficulty and streaks',
    tone: 'slate',
    kingdom: 'cp',
  },
  {
    id: 'tryhackme',
    name: 'TryHackMe',
    code: 'THM',
    kind: 'Security learning',
    metric: '128',
    metricLabel: 'rooms completed',
    contribution: 'Learning paths, rooms and labs',
    tone: 'teal',
    kingdom: 'security',
  },
  {
    id: 'hackthebox',
    name: 'Hack The Box',
    code: 'HTB',
    kind: 'Security practice',
    metric: '42',
    metricLabel: 'machines rooted',
    contribution: 'Machines, challenges and rankings',
    tone: 'indigo',
    kingdom: 'security',
  },
];

export const kingdoms: Kingdom[] = [
  {
    id: 'development',
    index: '01',
    name: 'Development Kingdom',
    shortName: 'Development',
    platforms: ['github'],
    description: 'Where your work begins.',
    route: 'Repositories, contributions and the work you build.',
  },
  {
    id: 'cp',
    index: '02',
    name: 'CP & DSA Kingdom',
    shortName: 'CP & DSA',
    platforms: ['codeforces', 'leetcode'],
    description: 'Two routes. One problem-solving discipline.',
    route: 'Contests, algorithms and the progress you earn.',
  },
  {
    id: 'security',
    index: '03',
    name: 'Cybersecurity Kingdom',
    shortName: 'Cybersecurity',
    platforms: ['tryhackme', 'hackthebox'],
    description: 'Knowledge becomes practice.',
    route: 'Learning paths, labs and challenges that test you.',
  },
  {
    id: 'apivue',
    index: '04',
    name: 'APIvue Kingdom',
    shortName: 'APIvue',
    platforms: [],
    description: 'The connected intelligence layer.',
    route: 'Five sources become one continuous developer view.',
  },
];

export function getPlatform(id: PlatformId): Platform {
  return platforms.find((platform) => platform.id === id) ?? platforms[0];
}

export function getKingdom(id: KingdomId): Kingdom {
  return kingdoms.find((kingdom) => kingdom.id === id) ?? kingdoms[0];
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

function TryHackMeGlyph() {
  return (
    <>
      <path d="m12 3.2 7.2 4.1v9.4L12 20.8l-7.2-4.1V7.3L12 3.2Z" />
      <path d="M8.7 12h4.1l2.5-3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.8 12v4.2" strokeLinecap="round" />
    </>
  );
}

function HackTheBoxGlyph() {
  return (
    <>
      <path d="m12 2.8 8 4.5v9.4l-8 4.5-8-4.5V7.3l8-4.5Z" />
      <circle cx="12" cy="11.1" r="2.1" />
      <path d="M12 13.2v4" strokeLinecap="round" />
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
    case 'tryhackme':
      glyph = <TryHackMeGlyph />;
      break;
    case 'hackthebox':
      glyph = <HackTheBoxGlyph />;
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

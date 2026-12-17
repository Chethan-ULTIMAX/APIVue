import * as THREE from 'three';
import type { WorldMaterials } from './materials';
import {
  addBox,
  addColonnade,
  addCylinder,
  addGlowSprite,
  addLabel,
  addSteps,
  addTorus,
  addTube,
  type Vec3,
} from './helpers';
import {
  CP_ENTRANCE,
  CP_JOIN,
  CYBER_ENTRANCE,
  CYBER_JOIN,
} from './worldData';

/* ============================================================
   The four architectural kingdoms. Each district is designed as
   a physically distinct place inside one continuous world.
   ============================================================ */

const HALF_PI = Math.PI / 2;

function tieredPodium(
  group: THREE.Group,
  materials: WorldMaterials,
  radius: number,
  segments = 12,
  tiers: Array<{ scale: number; height: number }> = [
    { scale: 1, height: 0.62 },
    { scale: 0.9, height: 0.42 },
  ],
) {
  let height = 0;
  tiers.forEach((tier, index) => {
    const top = radius * tier.scale;
    addCylinder(
      group,
      index === 0 ? materials.stoneLight : materials.ceramicBright,
      top,
      top * 1.035,
      tier.height,
      [0, height + tier.height / 2, 0],
      segments,
    );
    height += tier.height;
  });
  addTorus(
    group,
    materials.accentSoft,
    radius * 0.74,
    0.07,
    [0, height + 0.015, 0],
    [HALF_PI, 0, 0],
  );
  return height;
}

function crystalPlinth(
  group: THREE.Group,
  materials: WorldMaterials,
  baseY: number,
  accent: THREE.Material,
  radius = 1,
) {
  addCylinder(
    group,
    materials.ceramicBright,
    3.2 * radius,
    3.6 * radius,
    0.34,
    [0, baseY + 0.17, 0],
    8,
  );
  addCylinder(
    group,
    materials.soft,
    2.6 * radius,
    2.85 * radius,
    0.32,
    [0, baseY + 0.5, 0],
    8,
  );
  addCylinder(
    group,
    materials.metal,
    2.15 * radius,
    2.4 * radius,
    0.26,
    [0, baseY + 0.79, 0],
    8,
  );
  addTorus(group, accent, 2.2 * radius, 0.06, [0, baseY + 0.94, 0], [HALF_PI, 0, 0]);
  addCylinder(
    group,
    materials.metal,
    0.12,
    0.2,
    1.3,
    [0, baseY + 1.6, 0],
    6,
  );
  addGlowSprite(group, 0xe9f7ff, 5.4 * radius, [0, baseY + 1.2, 0], 0.42);
  return baseY + 1.05;
}

/* ------------------------------------------------------------
   01 — Development Kingdom (GitHub)
   ------------------------------------------------------------ */

function createDevelopment(materials: WorldMaterials) {
  const group = new THREE.Group();
  group.position.set(-42, 0, 54);

  const top = tieredPodium(group, materials, 18.5, 12, [
    { scale: 1, height: 0.56 },
    { scale: 0.92, height: 0.44 },
  ]);

  addSteps(group, materials.ceramic, {
    width: 9,
    depth: 6,
    count: 5,
    rise: 0.2,
    position: [0, 0, 18.4],
  });

  const plinthTop = crystalPlinth(group, materials, top, materials.accentSoft);
  addGlowSprite(group, 0xdff2fb, 3.2, [0, plinthTop + 0.4, 0], 0.3);

  /* Modular repository towers */
  addBox(group, materials.ceramicBright, [5.4, 7, 5.4], [-10, top + 3.5, 3], 0.16);
  addBox(group, materials.soft, [3.7, 4.4, 3.7], [-10, top + 9.2, 3], 0.12);
  addBox(group, materials.metal, [3.9, 0.22, 3.9], [-10, top + 7.06, 3], 0.05);

  addBox(group, materials.ceramic, [4.7, 10.4, 4.7], [10, top + 5.2, 1], 0.14);
  addBox(group, materials.glass, [4.85, 3.4, 4.85], [10, top + 7.9, 1], 0.05);
  addBox(group, materials.ceramicBright, [5.0, 0.34, 5.0], [10, top + 10.55, 1], 0.06);
  addBox(group, materials.accent, [0.26, 10.6, 0.1], [10, top + 5.3, 3.42], 0.02);

  addBox(group, materials.ceramicBright, [6.6, 11.4, 6.6], [-9, top + 5.7, -8], 0.18);
  addBox(group, materials.soft, [4.9, 4.2, 4.9], [-9, top + 13.4, -8], 0.12);
  addBox(group, materials.metal, [5.2, 0.24, 5.2], [-9, top + 11.2, -8], 0.05);
  addBox(group, materials.glass, [6.75, 2.6, 6.75], [-9, top + 8.6, -8], 0.04);
  for (let index = 0; index < 3; index += 1) {
    addBox(
      group,
      materials.accentSoft,
      [0.2, 9.6, 0.14],
      [-11.9 + index * 0.9, top + 5.2, -4.42],
      0.02,
    );
  }

  addBox(group, materials.ceramic, [4.6, 8.8, 4.6], [9, top + 4.4, -9], 0.14);
  addBox(group, materials.soft, [4.75, 2.4, 4.75], [9, top + 8.9, -9], 0.04);
  addBox(group, materials.ceramicBright, [9.4, 4.6, 5.6], [0, top + 2.3, -14.5], 0.18);
  addBox(group, materials.glass, [9.2, 1.5, 0.16], [0, top + 3.4, -11.62], 0.02);

  /* Skybridges between repository wings */
  addBox(group, materials.ceramicBright, [1.5, 0.5, 9.2], [-9.5, top + 7.1, -2.5], 0.1);
  addBox(group, materials.metal, [1.16, 0.12, 8.8], [-9.5, top + 7.4, -2.5], 0.03);
  addBox(group, materials.ceramicBright, [1.4, 0.46, 7.6], [9.5, top + 5.7, -4], 0.09);
  addBox(group, materials.ceramicBright, [7.4, 0.4, 1.5], [4.6, top + 2.2, -11.4], 0.08);

  /* Commit light indicators on the glass facade */
  for (let row = 0; row < 3; row += 1) {
    for (let column = 0; column < 4; column += 1) {
      addBox(
        group,
        materials.glowTip,
        [0.22, 0.22, 0.08],
        [8.5 + column * 0.72, top + 7.0 + row * 0.9, 3.4],
        0.02,
      );
    }
  }

  /* Repository module stacks */
  const stackSpots: Array<[number, number]> = [
    [-14.5, 9.5],
    [-12.2, 11.9],
    [14.4, 8.9],
    [12.2, 11.6],
    [-15.4, -1.5],
    [15.2, -2.6],
  ];
  stackSpots.forEach(([x, z], index) => {
    const count = 2 + (index % 3);
    for (let level = 0; level < count; level += 1) {
      addBox(
        group,
        level % 2 === 0 ? materials.ceramicBright : materials.soft,
        [1.5 - level * 0.12, 0.62, 1.5 - level * 0.12],
        [x, top + 0.31 + level * 0.66, z],
        0.06,
        [0, level * 0.22 + index, 0],
      );
    }
  });

  /* Branching sculpture */
  addCylinder(group, materials.metal, 0.5, 0.72, 0.5, [-4.9, top + 0.25, 8.4], 12);
  addTube(
    group,
    materials.ceramicBright,
    [
      [-4.9, top + 0.45, 8.4],
      [-4.9, top + 2.2, 8.4],
      [-6.2, top + 4.6, 8.6],
    ],
    0.17,
    24,
    6,
  );
  addTube(
    group,
    materials.ceramicBright,
    [
      [-4.9, top + 0.45, 8.4],
      [-4.9, top + 2.2, 8.4],
      [-3.5, top + 4.2, 8.4],
    ],
    0.17,
    24,
    6,
  );
  addTube(
    group,
    materials.metal,
    [
      [-4.9, top + 2.1, 8.4],
      [-4.9, top + 3.6, 8.4],
      [-4.9, top + 5.1, 8.5],
    ],
    0.12,
    18,
    6,
  );

  addLabel(group, 'GitHub', [0, top + 12.4, -2], {
    width: 8.6,
    subtext: 'Development kingdom',
    letterSpacing: 1,
  });

  return group;
}

/* ------------------------------------------------------------
   02 — CP & DSA Kingdom
   ------------------------------------------------------------ */

function createCodeforces(materials: WorldMaterials) {
  const group = new THREE.Group();
  group.position.set(-2, 0, 20);

  const top = tieredPodium(group, materials, 13, 10, [
    { scale: 1, height: 0.52 },
    { scale: 0.9, height: 0.44 },
  ]);

  addSteps(group, materials.ceramic, {
    width: 8,
    depth: 5,
    count: 4,
    rise: 0.2,
    position: [0, 0, 13.2],
  });

  /* Tiered competitive arena */
  addCylinder(group, materials.ceramicBright, 8.2, 8.6, 0.42, [0, top + 0.21, 0], 12);
  addCylinder(group, materials.soft, 6.2, 6.5, 0.4, [0, top + 0.62, 0], 12);
  addCylinder(group, materials.ceramicBright, 4.4, 4.7, 0.42, [0, top + 1.03, 0], 12);
  addTorus(group, materials.accent, 8.2, 0.08, [0, top + 0.45, 0], [HALF_PI, 0, 0]);
  addTorus(group, materials.accentSoft, 4.4, 0.07, [0, top + 1.26, 0], [HALF_PI, 0, 0]);

  const plinthTop = crystalPlinth(group, materials, top + 1.24, materials.accent, 0.82);

  /* Ranking towers */
  const towers: Array<{ x: number; z: number; height: number; width: number }> = [
    { x: -8.6, z: -7.2, height: 13.4, width: 3.1 },
    { x: 0, z: -9.6, height: 17.2, width: 2.7 },
    { x: 8.6, z: -7.2, height: 11.2, width: 3.1 },
  ];
  towers.forEach((tower, index) => {
    const base = top;
    addBox(
      group,
      materials.ceramicBright,
      [tower.width, tower.height * 0.58, tower.width],
      [tower.x, base + tower.height * 0.29, tower.z],
      0.12,
      [0, index * 0.14, 0],
    );
    addBox(
      group,
      materials.soft,
      [tower.width * 0.78, tower.height * 0.32, tower.width * 0.78],
      [tower.x, base + tower.height * 0.74, tower.z],
      0.1,
      [0, index * 0.14, 0],
    );
    addBox(
      group,
      materials.metal,
      [tower.width * 0.8, 0.2, tower.width * 0.8],
      [tower.x, base + tower.height * 0.59, tower.z],
      0.04,
    );
    addBox(
      group,
      materials.glowTip,
      [0.16, tower.height * 0.36, 0.1],
      [tower.x, base + tower.height * 0.58, tower.z + tower.width * 0.5 + 0.04],
      0.02,
    );
    addBox(
      group,
      materials.accent,
      [0.3, 0.16, 0.3],
      [tower.x, base + tower.height * 0.94, tower.z],
      0.02,
    );
  });

  /* Colonnade behind the arena */
  addColonnade(group, materials.ceramic, {
    radius: 11.4,
    from: Math.PI * 1.06,
    to: Math.PI * 1.94,
    count: 9,
    height: 6.2,
    thickness: 0.44,
    baseY: top,
  });
  addTorus(
    group,
    materials.metal,
    11.4,
    0.14,
    [0, top + 6.2, 0],
    [HALF_PI, 0, 0],
    Math.PI * 0.88,
  );

  /* Competition gate */
  addBox(group, materials.ceramicBright, [0.9, 4.2, 0.9], [-4.2, top + 2.1, 8.2], 0.1);
  addBox(group, materials.ceramicBright, [0.9, 4.2, 0.9], [4.2, top + 2.1, 8.2], 0.1);
  addBox(group, materials.ceramic, [9.4, 0.62, 1.1], [0, top + 4.45, 8.2], 0.1);
  addBox(group, materials.glowTip, [5.6, 0.12, 0.14], [0, top + 4.14, 8.2], 0.02);

  /* Scoreboard silhouette */
  addBox(group, materials.accent, [7.4, 3.6, 0.32], [0, top + 8.6, -12.6], 0.1);
  for (let index = 0; index < 3; index += 1) {
    addBox(
      group,
      materials.glowTip,
      [4.6 - index * 0.7, 0.12, 0.06],
      [0, top + 7.6 + index * 0.72, -12.4],
      0.01,
    );
  }

  addGlowSprite(group, 0xd8ecfa, 4.2, [0, plinthTop + 0.3, 0], 0.3);
  addLabel(group, 'Codeforces', [0, top + 13.6, -4.5], {
    width: 8.2,
    subtext: 'CP & DSA kingdom',
    letterSpacing: 0.6,
  });

  return group;
}

function createLeetCode(materials: WorldMaterials) {
  const group = new THREE.Group();
  group.position.set(38, 0, 20);

  const top = tieredPodium(group, materials, 12.6, 10, [
    { scale: 1, height: 0.52 },
    { scale: 0.9, height: 0.44 },
  ]);

  addSteps(group, materials.ceramic, {
    width: 7.6,
    depth: 4.6,
    count: 4,
    rise: 0.2,
    position: [0, 0, 12.6],
  });

  crystalPlinth(group, materials, top, materials.accentSoft, 0.86);

  /* Algorithmic grid field */
  const pattern = [1.3, 2.5, 1.8, 3.2, 2.1, 1.5, 2.8, 1.9, 3.4, 2.2, 1.6, 2.9];
  let cell = 0;
  for (let row = 0; row < 4; row += 1) {
    for (let column = 0; column < 7; column += 1) {
      const x = -7.9 + column * 2.62;
      const z = -9.4 + row * 2.5;
      if (Math.hypot(x, z) < 4.2) continue;
      if (Math.abs(x) < 1.4 && z > -5) continue;
      const height = pattern[cell % pattern.length];
      cell += 1;
      addBox(
        group,
        cell % 5 === 0 ? materials.soft : materials.ceramicBright,
        [1.72, height, 1.72],
        [x, top + height / 2, z],
        0.09,
        [0, (cell % 4) * 0.04, 0],
      );
      addBox(
        group,
        materials.accentSoft,
        [1.9, 0.1, 1.9],
        [x, top + height + 0.02, z],
        0.03,
      );
      if (cell % 6 === 0) {
        addBox(
          group,
          materials.glowTip,
          [0.28, 0.12, 0.28],
          [x, top + height + 0.12, z],
          0.02,
        );
      }
    }
  }

  /* Layered terraces beside the field */
  addBox(group, materials.ceramic, [3.2, 0.6, 7.2], [-9.4, top + 0.3, 2.2], 0.1);
  addBox(group, materials.soft, [2.4, 0.5, 6.2], [-9.4, top + 0.85, 2.2], 0.09);
  addBox(group, materials.ceramic, [3.2, 0.6, 7.2], [9.4, top + 0.3, 2.2], 0.1);
  addBox(group, materials.soft, [2.4, 0.5, 6.2], [9.4, top + 0.85, 2.2], 0.09);

  /* Bracket monument */
  addTube(
    group,
    materials.ceramicBright,
    [
      [-6.8, top + 0.4, -10.4],
      [-6.8, top + 5.2, -10.4],
      [-5.4, top + 8.6, -10.4],
      [-2.6, top + 9.6, -10.4],
    ],
    0.28,
    28,
    7,
  );
  addTube(
    group,
    materials.ceramicBright,
    [
      [6.8, top + 0.4, -10.4],
      [6.8, top + 5.2, -10.4],
      [5.4, top + 8.6, -10.4],
      [2.6, top + 9.6, -10.4],
    ],
    0.28,
    28,
    7,
  );
  addBox(group, materials.ceramic, [6.4, 0.44, 1.4], [0, top + 9.7, -10.4], 0.08);
  addBox(group, materials.accent, [3.4, 0.16, 0.2], [0, top + 9.7, -9.65], 0.02);

  addLabel(group, 'LeetCode', [0, top + 12.4, -3.6], {
    width: 8,
    subtext: 'CP & DSA kingdom',
    letterSpacing: 0.5,
  });

  return group;
}

/* ------------------------------------------------------------
   03 — Cybersecurity Kingdom
   ------------------------------------------------------------ */

function createTryHackMe(materials: WorldMaterials) {
  const group = new THREE.Group();
  group.position.set(18, 0, -36);

  const top = tieredPodium(group, materials, 11.8, 10, [
    { scale: 1, height: 0.52 },
    { scale: 0.9, height: 0.42 },
  ]);

  crystalPlinth(group, materials, top, materials.teal, 0.86);

  /* Learning labyrinth — low walls framing the central approach */
  type Wall = [number, number, number, 'x' | 'z', boolean];
  const walls: Wall[] = [
    [-6.4, 6.4, 6.4, 'x', true],
    [6.4, 6.4, 6.4, 'x', true],
    [-2.2, 3.4, 4.6, 'z', false],
    [2.2, 3.4, 4.6, 'z', false],
    [-7.4, 1.5, 5.6, 'z', true],
    [7.4, 1.5, 5.6, 'z', true],
    [-5.2, -1.8, 4.2, 'x', false],
    [5.2, -1.8, 4.2, 'x', false],
    [-8.8, 7.6, 2.8, 'z', true],
    [8.8, 7.6, 2.8, 'z', true],
    [-4.8, 8.8, 3.2, 'x', false],
    [4.8, 8.8, 3.2, 'x', false],
  ];

  walls.forEach(([x, z, length, axis, glow], index) => {
    const width = axis === 'x' ? length : 0.55;
    const depth = axis === 'x' ? 0.55 : length;
    const height = 1.05 + (index % 3) * 0.28;
    addBox(group, materials.ceramic, [width, height, depth], [x, top + height / 2, z], 0.08);
    if (glow) {
      addBox(
        group,
        materials.glowTeal,
        [axis === 'x' ? length * 0.72 : 0.1, 0.09, axis === 'x' ? 0.1 : length * 0.72],
        [x, top + height + 0.03, z],
        0.02,
      );
    }
  });

  /* Stepped exploration tower */
  addBox(group, materials.ceramicBright, [7.2, 2.8, 5.4], [0, top + 1.4, -7.4], 0.14);
  addBox(group, materials.soft, [5.4, 2.6, 4.0], [0, top + 4.1, -7.4], 0.12);
  addBox(group, materials.ceramicBright, [3.6, 2.5, 2.8], [0, top + 6.65, -7.4], 0.1);
  addBox(group, materials.glassCool, [2.6, 2.2, 2.2], [0, top + 9.0, -7.4], 0.05);
  addBox(group, materials.ceramicBright, [3.4, 0.28, 3.0], [0, top + 10.24, -7.4], 0.06);
  addBox(group, materials.glowTeal, [1.8, 0.16, 1.8], [0, top + 9.2, -7.4], 0.03);
  addGlowSprite(group, 0xb6e5e0, 4.6, [0, top + 9.4, -7.4], 0.4);

  addSteps(group, materials.ceramic, {
    width: 4.6,
    depth: 3.2,
    count: 3,
    rise: 0.24,
    position: [0, top, -3.6],
  });

  addLabel(group, 'TryHackMe', [0, top + 12.0, -4.4], {
    width: 8,
    subtext: 'Cybersecurity kingdom',
    letterSpacing: 0.4,
  });

  return group;
}

function createHackTheBox(materials: WorldMaterials) {
  const group = new THREE.Group();
  group.position.set(58, 0, -36);

  const top = tieredPodium(group, materials, 13.2, 10, [
    { scale: 1, height: 0.54 },
    { scale: 0.9, height: 0.44 },
  ]);

  crystalPlinth(group, materials, top, materials.indigo, 0.88);

  /* Vault architecture */
  addBox(group, materials.ceramicBright, [11.4, 9.2, 8.4], [0, top + 4.6, -8.2], 0.5);
  addBox(group, materials.soft, [11.7, 0.5, 8.7], [0, top + 9.3, -8.2], 0.12);
  addTorus(group, materials.indigo, 3.15, 0.34, [0, top + 4.9, -3.92], [0, 0, 0]);
  addCylinder(
    group,
    materials.metal,
    2.85,
    2.85,
    0.34,
    [0, top + 4.9, -3.9],
    24,
    [HALF_PI, 0, 0],
  );
  addCylinder(
    group,
    materials.ceramic,
    2.3,
    2.3,
    0.22,
    [0, top + 4.9, -3.72],
    24,
    [HALF_PI, 0, 0],
  );
  for (let index = 0; index < 4; index += 1) {
    addBox(
      group,
      materials.metalDeep,
      [0.26, 4.5, 0.16],
      [0, top + 4.9, -3.66],
      0.02,
      [0, 0, (index / 4) * Math.PI],
    );
  }
  addCylinder(
    group,
    materials.indigo,
    0.55,
    0.55,
    0.3,
    [0, top + 4.9, -3.6],
    18,
    [HALF_PI, 0, 0],
  );

  /* Adjacent technical volumes */
  addBox(group, materials.ceramic, [6.2, 6.6, 5.2], [-8.9, top + 3.3, -3.4], 0.22);
  addBox(group, materials.soft, [4.6, 2.2, 3.8], [-8.9, top + 7.7, -3.4], 0.1);
  addBox(group, materials.ceramicBright, [5.4, 5.4, 5.6], [8.8, top + 2.7, -4.2], 0.2);
  addBox(group, materials.metal, [5.6, 0.3, 5.8], [8.8, top + 5.45, -4.2], 0.05);

  /* Server monoliths */
  const monoliths: Array<[number, number, number, number]> = [
    [-8.6, 4.0, 6.4, -0.06],
    [-6.2, 6.6, 4.8, 0.08],
    [8.4, 5.2, 7.2, 0.05],
    [6.0, 7.4, 5.2, -0.08],
  ];
  monoliths.forEach(([x, z, height, rotation], index) => {
    addBox(
      group,
      index % 2 === 0 ? materials.ceramicBright : materials.soft,
      [1.7, height, 1.7],
      [x, top + height / 2, z],
      0.08,
      [0, rotation, 0],
    );
    for (let level = 0; level < 4; level += 1) {
      addBox(
        group,
        materials.glowIndigo,
        [1.1, 0.08, 0.08],
        [x, top + height * 0.34 + level * height * 0.16, z + 0.9],
        0.02,
      );
    }
  });

  /* Raised approach platform */
  addBox(group, materials.ceramic, [8.6, 0.5, 5.2], [0, top + 0.25, 5.4], 0.08);
  addBox(group, materials.metal, [8.8, 0.1, 0.18], [0, top + 0.54, 3.0], 0.02);
  addSteps(group, materials.ceramic, {
    width: 5.4,
    depth: 3.4,
    count: 2,
    rise: 0.22,
    position: [0, top, 8.6],
  });

  addLabel(group, 'Hack The Box', [0, top + 12.2, -4.2], {
    width: 8.6,
    subtext: 'Cybersecurity kingdom',
    letterSpacing: 0.4,
  });

  return group;
}

/* ------------------------------------------------------------
   04 — APIvue Kingdom
   ------------------------------------------------------------ */

function createApivue(materials: WorldMaterials) {
  const group = new THREE.Group();
  group.position.set(0, 0, -110);

  /* Terraced campus base */
  const top = tieredPodium(group, materials, 28, 16, [
    { scale: 1, height: 0.66 },
    { scale: 0.86, height: 0.56 },
    { scale: 0.7, height: 0.62 },
  ]);

  /* Approach stairs and gateway */
  addSteps(group, materials.ceramic, {
    width: 15,
    depth: 9,
    count: 7,
    rise: 0.26,
    position: [0, 0, 27],
  });
  addBox(group, materials.ceramicBright, [1.3, 7.4, 1.3], [-5.8, top + 3.7, 18.4], 0.1);
  addBox(group, materials.ceramicBright, [1.3, 7.4, 1.3], [5.8, top + 3.7, 18.4], 0.1);
  addBox(group, materials.ceramic, [13.4, 0.8, 1.7], [0, top + 7.7, 18.4], 0.12);
  addTorus(group, materials.metal, 5.8, 0.17, [0, top + 8.15, 18.4], [0, 0, 0], Math.PI);
  addBox(group, materials.glowTip, [8.4, 0.14, 0.18], [0, top + 7.34, 18.4], 0.02);

  /* Five perimeter halls framing the central atrium */
  const hallAngles = [0, 72, 144, 216, 288].map((degrees) => (degrees * Math.PI) / 180);
  const hallBands = [
    materials.accent,
    materials.accentSoft,
    materials.teal,
    materials.indigo,
    materials.soft,
  ];
  const hallGlow = [
    materials.glowTip,
    materials.glowTip,
    materials.glowTeal,
    materials.glowIndigo,
    materials.glowTip,
  ];
  hallAngles.forEach((angle, index) => {
    const radius = 14.2;
    const groupHall = new THREE.Group();
    groupHall.position.set(Math.cos(angle) * radius, top, Math.sin(angle) * radius);
    groupHall.rotation.y = HALF_PI - angle;
    group.add(groupHall);

    addBox(groupHall, materials.ceramicBright, [8.6, 7.2, 4.2], [0, 3.6, 0], 0.18);
    addBox(groupHall, hallBands[index], [8.9, 0.42, 4.6], [0, 7.4, 0], 0.08);
    addBox(groupHall, materials.glass, [6.2, 5.4, 0.16], [0, 3.6, -2.14], 0.03);
    addBox(groupHall, materials.metal, [0.2, 5.6, 0.18], [0, 3.6, -2.2], 0.02);
    addBox(
      groupHall,
      materials.accentSoft,
      [8.2, 0.16, 0.16],
      [0, 0.5, 2.15],
      0.02,
    );
    if (index !== 2) {
      addBox(
        groupHall,
        hallGlow[index],
        [0.12, 4.4, 0.12],
        [3.6, 3.6, -2.22],
        0.02,
      );
    }
  });

  /* Rear archive wings */
  addBox(group, materials.ceramic, [6.4, 9.6, 8.2], [-16.4, top + 4.8, -13.6], 0.2, [0, 0.18, 0]);
  addBox(group, materials.ceramic, [6.4, 8.4, 8.2], [16.4, top + 4.2, -13.6], 0.2, [0, -0.18, 0]);
  addBox(group, materials.glass, [0.18, 6.4, 5.8], [-13.14, top + 4.8, -13.6], 0.03);
  addBox(group, materials.glass, [0.18, 5.6, 5.8], [13.14, top + 4.2, -13.6], 0.03);

  /* Central translucent atrium */
  const atrium = new THREE.Mesh(
    new THREE.CylinderGeometry(6.4, 6.4, 12, 40, 1, true),
    materials.glass,
  );
  atrium.position.set(0, top + 6, 0);
  group.add(atrium);

  for (let index = 0; index < 12; index += 1) {
    const angle = (index / 12) * Math.PI * 2;
    addBox(
      group,
      materials.metal,
      [0.18, 12, 0.18],
      [Math.cos(angle) * 6.36, top + 6, Math.sin(angle) * 6.36],
      0.03,
      [0, -angle, 0],
    );
  }
  addTorus(group, materials.metal, 6.5, 0.2, [0, top + 3.4, 0], [HALF_PI, 0, 0]);
  addTorus(group, materials.metal, 6.5, 0.22, [0, top + 11.4, 0], [HALF_PI, 0, 0]);
  addTorus(group, materials.routeGlow, 6.2, 0.08, [0, top + 0.6, 0], [HALF_PI, 0, 0]);

  /* Roof ring and spire */
  addCylinder(group, materials.ceramicBright, 7.8, 7.2, 0.5, [0, top + 12.3, 0], 32);
  addTorus(group, materials.metal, 7.8, 0.16, [0, top + 12.6, 0], [HALF_PI, 0, 0]);
  addCylinder(group, materials.ceramicBright, 0.34, 0.55, 8.6, [0, top + 16.8, 0], 8);
  addTorus(group, materials.metal, 2.5, 0.09, [0, top + 15.4, 0], [HALF_PI, 0, 0]);
  addTorus(group, materials.metal, 1.8, 0.08, [0, top + 18.2, 0], [HALF_PI, 0, 0]);
  addTorus(group, materials.metal, 1.1, 0.07, [0, top + 20.6, 0], [HALF_PI, 0, 0]);
  addGlowSprite(group, 0xeaf8ff, 6.6, [0, top + 9.0, 0], 0.4);

  /* Slender glass pedestal beneath the central core */
  addCylinder(group, materials.glassCool, 1.5, 2.2, 5.6, [0, top + 3.6, 0], 16);
  addTorus(group, materials.metal, 1.9, 0.1, [0, top + 6.3, 0], [HALF_PI, 0, 0]);
  addTorus(group, materials.routeGlow, 1.35, 0.05, [0, top + 4.2, 0], [HALF_PI, 0, 0]);

  /* Radiating campus paths */
  for (let index = 0; index < 5; index += 1) {
    const angle = (index / 5) * Math.PI * 2 + 0.4;
    addBox(
      group,
      materials.ceramic,
      [1.5, 0.12, 8.2],
      [Math.cos(angle) * 8.5, top + 0.07, Math.sin(angle) * 8.5],
      0.04,
      [0, -angle + HALF_PI, 0],
    );
  }

  /* Rear terrace */
  addBox(group, materials.ceramicBright, [12, 0.5, 5], [0, top + 0.25, -19.5], 0.1);
  addBox(group, materials.soft, [8, 0.4, 3.2], [0, top + 0.7, -19.8], 0.08);
  addBox(group, materials.metal, [5.4, 0.1, 0.16], [0, top + 0.96, -18.2], 0.02);

  addLabel(group, 'APIvue', [0, top + 31, 0], {
    width: 10.4,
    subtext: 'One connected intelligence',
    letterSpacing: 0.8,
  });

  return group;
}

/* ------------------------------------------------------------
   Gateways and junctions
   ------------------------------------------------------------ */

function createGateway(
  materials: WorldMaterials,
  label: string,
  position: Vec3,
  rotationY: number,
) {
  const group = new THREE.Group();
  group.position.set(position[0], 0, position[2]);
  group.rotation.y = rotationY;

  addBox(group, materials.ceramicBright, [1.4, 6.6, 1.4], [-4.6, 3.3, 0], 0.1);
  addBox(group, materials.ceramicBright, [1.4, 6.6, 1.4], [4.6, 3.3, 0], 0.1);
  addBox(group, materials.ceramic, [11.2, 1.02, 1.8], [0, 7.1, 0], 0.14);
  addBox(group, materials.metal, [8.6, 0.16, 0.16], [0, 6.4, 0], 0.03);
  addTorus(group, materials.metal, 4.6, 0.15, [0, 7.6, 0], [0, 0, 0], Math.PI);
  addBox(group, materials.glowTip, [6.4, 0.1, 0.2], [0, 6.7, 0], 0.02);
  addBox(group, materials.stoneLight, [14, 0.22, 4.4], [0, 0.11, 0], 0.08);
  addBox(group, materials.ceramic, [12.4, 0.16, 3.2], [0, 0.28, 0], 0.06);
  addBox(group, materials.ceramicBright, [0.8, 1.4, 0.8], [-6.4, 0.7, 1.4], 0.06);
  addBox(group, materials.ceramicBright, [0.8, 1.4, 0.8], [6.4, 0.7, 1.4], 0.06);

  addLabel(group, label, [0, 10.1, 0.2], {
    width: 7,
    uppercase: true,
    weight: 500,
    letterSpacing: 2.4,
    color: '#526b7e',
    opacity: 0.86,
  });

  return group;
}

function createJunction(
  materials: WorldMaterials,
  position: Vec3,
  rotationY: number,
  variant: 'ring' | 'portal',
) {
  const group = new THREE.Group();
  group.position.set(position[0], 0, position[2]);
  group.rotation.y = rotationY;

  addCylinder(group, materials.stoneLight, 4.7, 5.0, 0.24, [0, 0.12, 0], 12);
  addCylinder(group, materials.ceramicBright, 4.0, 4.2, 0.18, [0, 0.32, 0], 12);
  addTorus(group, materials.accentSoft, 3.6, 0.06, [0, 0.43, 0], [HALF_PI, 0, 0]);

  if (variant === 'ring') {
    addTorus(group, materials.metal, 2.6, 0.12, [0, 4.2, 0], [HALF_PI + 0.2, 0, 0]);
    addTorus(group, materials.routeGlow, 2.2, 0.055, [0, 4.2, 0], [HALF_PI + 0.2, 0, 0]);
    for (let index = 0; index < 3; index += 1) {
      const angle = (index / 3) * Math.PI * 2;
      addBox(
        group,
        materials.metal,
        [0.16, 3.8, 0.16],
        [Math.cos(angle) * 2.6, 2.1, Math.sin(angle) * 2.6],
        0.03,
      );
    }
  } else {
    addTorus(group, materials.ceramicBright, 3.0, 0.28, [0, 3.6, 0], [0, 0, 0], Math.PI);
    addTorus(group, materials.metal, 3.0, 0.1, [0, 0.9, 0], [0, 0, 0], Math.PI);
    addBox(group, materials.ceramicBright, [0.5, 1.4, 0.5], [-2.2, 0.95, 0], 0.05);
    addBox(group, materials.ceramicBright, [0.5, 1.4, 0.5], [2.2, 0.95, 0], 0.05);
    addBox(group, materials.glowTip, [2.6, 0.1, 0.12], [0, 3.7, 0], 0.02);
  }

  addGlowSprite(group, 0xdceffa, 4.6, [0, 3.0, 0], 0.28);

  return group;
}

/* ------------------------------------------------------------
   Assembly
   ------------------------------------------------------------ */

export function createKingdoms(materials: WorldMaterials) {
  const group = new THREE.Group();

  group.add(createDevelopment(materials));
  group.add(createCodeforces(materials));
  group.add(createLeetCode(materials));
  group.add(createTryHackMe(materials));
  group.add(createHackTheBox(materials));
  group.add(createApivue(materials));

  group.add(
    createGateway(materials, 'CP & DSA', CP_ENTRANCE, Math.atan2(50, -12)),
  );
  group.add(
    createGateway(materials, 'Cybersecurity', CYBER_ENTRANCE, Math.atan2(20, -16)),
  );

  group.add(createJunction(materials, CP_JOIN, Math.atan2(16, -7), 'ring'));
  group.add(createJunction(materials, CYBER_JOIN, Math.atan2(-16, -38), 'portal'));

  return group;
}

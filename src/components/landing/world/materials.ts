import * as THREE from 'three';
import { WORLD_COLORS } from './worldData';

/* ============================================================
   Shared material library for the APIvue miniature world.
   A tightly controlled palette: matte white ceramic, satin
   aluminium, frosted glass, pale blue stone and restrained
   blue illumination.
   ============================================================ */

export interface WorldMaterials {
  ceramic: THREE.MeshStandardMaterial;
  ceramicBright: THREE.MeshStandardMaterial;
  soft: THREE.MeshStandardMaterial;
  plaster: THREE.MeshStandardMaterial;
  stone: THREE.MeshStandardMaterial;
  stoneDeep: THREE.MeshStandardMaterial;
  stoneLight: THREE.MeshStandardMaterial;
  metal: THREE.MeshStandardMaterial;
  metalDeep: THREE.MeshStandardMaterial;
  accent: THREE.MeshStandardMaterial;
  accentSoft: THREE.MeshStandardMaterial;
  teal: THREE.MeshStandardMaterial;
  indigo: THREE.MeshStandardMaterial;
  ink: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  glassCool: THREE.MeshPhysicalMaterial;
  water: THREE.MeshStandardMaterial;
  routeBase: THREE.MeshStandardMaterial;
  routeGlow: THREE.MeshStandardMaterial;
  signal: THREE.MeshBasicMaterial;
  signalSoft: THREE.MeshBasicMaterial;
  foliage: THREE.MeshStandardMaterial;
  foliageDeep: THREE.MeshStandardMaterial;
  trunk: THREE.MeshStandardMaterial;
  cloud: THREE.MeshBasicMaterial;
  glowTip: THREE.MeshBasicMaterial;
  glowTeal: THREE.MeshBasicMaterial;
  glowIndigo: THREE.MeshBasicMaterial;
}

export function createMaterials(): WorldMaterials {
  const standard = (
    color: number,
    roughness: number,
    metalness: number,
    extra: Partial<THREE.MeshStandardMaterialParameters> = {},
  ) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      envMapIntensity: 0.62,
      ...extra,
    });

  return {
    ceramic: standard(WORLD_COLORS.ceramic, 0.66, 0.03),
    ceramicBright: standard(0xf2f7fa, 0.55, 0.03),
    soft: standard(0xdde9f1, 0.78, 0.02),
    plaster: standard(0xd6e4ed, 0.88, 0.01),
    stone: standard(WORLD_COLORS.ground, 0.94, 0.0),
    stoneDeep: standard(WORLD_COLORS.groundDeep, 0.95, 0.0),
    stoneLight: standard(0xcddfe9, 0.9, 0.0),
    metal: standard(0xdde9f1, 0.24, 0.82, { envMapIntensity: 1.25 }),
    metalDeep: standard(0x93aec4, 0.32, 0.78, { envMapIntensity: 1.15 }),
    accent: standard(WORLD_COLORS.blue, 0.34, 0.28, { envMapIntensity: 0.95 }),
    accentSoft: standard(WORLD_COLORS.blueLight, 0.52, 0.12),
    teal: standard(0x6f9fa3, 0.4, 0.2, { envMapIntensity: 0.9 }),
    indigo: standard(0x7484ab, 0.38, 0.24, { envMapIntensity: 0.9 }),
    ink: standard(WORLD_COLORS.ink, 0.46, 0.18),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xdceef9,
      roughness: 0.06,
      metalness: 0.04,
      transparent: true,
      opacity: 0.32,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.6,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    glassCool: new THREE.MeshPhysicalMaterial({
      color: 0xb7d6e8,
      roughness: 0.1,
      metalness: 0.06,
      transparent: true,
      opacity: 0.26,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.5,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    water: new THREE.MeshStandardMaterial({
      color: 0x8fb9d1,
      roughness: 0.08,
      metalness: 0.46,
      transparent: true,
      opacity: 0.94,
      envMapIntensity: 1.7,
    }),
    routeBase: standard(0xcbdfe9, 0.82, 0.04, { envMapIntensity: 0.5 }),
    routeGlow: new THREE.MeshStandardMaterial({
      color: 0xeaf7fe,
      emissive: 0x7fb4d4,
      emissiveIntensity: 0.85,
      roughness: 0.36,
      metalness: 0.18,
      envMapIntensity: 0.7,
    }),
    signal: new THREE.MeshBasicMaterial({
      color: 0xf7fcff,
      transparent: true,
      opacity: 0.96,
      toneMapped: false,
    }),
    signalSoft: new THREE.MeshBasicMaterial({
      color: 0xbfe6ff,
      transparent: true,
      opacity: 0.9,
      toneMapped: false,
    }),
    foliage: standard(0xa9c9d6, 0.92, 0.0, { envMapIntensity: 0.4 }),
    foliageDeep: standard(0x8fb3c4, 0.92, 0.0, { envMapIntensity: 0.4 }),
    trunk: standard(0xe9f1f6, 0.8, 0.02),
    cloud: new THREE.MeshBasicMaterial({
      color: 0xf4fafe,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      toneMapped: false,
    }),
    glowTip: new THREE.MeshBasicMaterial({
      color: 0xf2fbff,
      transparent: true,
      opacity: 0.9,
      toneMapped: false,
    }),
    glowTeal: new THREE.MeshBasicMaterial({
      color: 0x9fd3d2,
      transparent: true,
      opacity: 0.85,
      toneMapped: false,
    }),
    glowIndigo: new THREE.MeshBasicMaterial({
      color: 0xb2c0e0,
      transparent: true,
      opacity: 0.85,
      toneMapped: false,
    }),
  };
}

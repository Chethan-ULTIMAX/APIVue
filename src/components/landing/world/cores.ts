import * as THREE from 'three';
import { addGlowSprite } from './helpers';
import { APIVUE_CORE_POSITION, CORE_DEFINITIONS } from './worldData';

/* ============================================================
   The APIvue data cores. Original faceted mineral sculptures:
   precision-cut belts, a metal collar, a soft internal light and
   a restrained mineral palette.
   ============================================================ */

function crystalGeometry(scale = 1) {
  const top: [number, number, number] = [0, 1.85, 0];
  const bottom: [number, number, number] = [0, -1.72, 0];
  const sides = 6;
  const upper: Array<[number, number, number]> = [];
  const lower: Array<[number, number, number]> = [];

  for (let index = 0; index < sides; index += 1) {
    const angle = (index / sides) * Math.PI * 2;
    upper.push([Math.cos(angle) * 0.82 * scale, 0.42 * scale, Math.sin(angle) * 0.82 * scale]);
    lower.push([
      Math.cos(angle + Math.PI / sides) * 0.94 * scale,
      -0.38 * scale,
      Math.sin(angle + Math.PI / sides) * 0.94 * scale,
    ]);
  }

  const vertices: number[] = [];
  const pushTriangle = (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
  ) => {
    vertices.push(...a, ...b, ...c);
  };

  for (let index = 0; index < sides; index += 1) {
    const next = (index + 1) % sides;
    pushTriangle(top, upper[index], upper[next]);
    pushTriangle(bottom, lower[next], lower[index]);
    pushTriangle(upper[index], lower[index], lower[next]);
    pushTriangle(upper[index], lower[next], upper[next]);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export interface CoreHandle {
  id: string;
  kind: 'platform' | 'central';
  group: THREE.Group;
  crystal: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>;
  edges: THREE.LineSegments<THREE.EdgesGeometry, THREE.LineBasicMaterial>;
  inner: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  glow: THREE.Sprite | null;
  rings: THREE.Mesh[];
  baseY: number;
  phase: number;
  activation: number;
}

function buildCrystal(
  id: string,
  kind: 'platform' | 'central',
  position: [number, number, number],
  color: number,
  rim: number,
  scale: number,
  rotation: number,
  phase: number,
): CoreHandle {
  const group = new THREE.Group();
  group.position.set(position[0], position[1], position[2]);
  group.rotation.y = rotation;

  const geometry = crystalGeometry(scale);
  const material = new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.1,
    metalness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    transparent: true,
    opacity: 0.86,
    flatShading: true,
    emissive: new THREE.Color(color),
    emissiveIntensity: 0.08,
    envMapIntensity: 1.7,
  });

  const crystal = new THREE.Mesh(geometry, material);
  crystal.castShadow = true;
  crystal.receiveShadow = true;
  group.add(crystal);

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry, 12),
    new THREE.LineBasicMaterial({
      color: rim,
      transparent: true,
      opacity: 0.34,
      toneMapped: false,
    }),
  );
  group.add(edges);

  const inner = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42 * scale, 0),
    new THREE.MeshBasicMaterial({
      color: rim,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  group.add(inner);

  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.98 * scale, 0.045 * scale, 6, 32),
    new THREE.MeshStandardMaterial({
      color: 0xdbe8f1,
      roughness: 0.22,
      metalness: 0.9,
      envMapIntensity: 1.4,
    }),
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = -0.02 * scale;
  collar.castShadow = true;
  group.add(collar);

  const rings: THREE.Mesh[] = [];
  if (kind === 'central') {
    for (let index = 0; index < 3; index += 1) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry((1.75 + index * 0.52) * scale, 0.028 * scale, 6, 64),
        new THREE.MeshBasicMaterial({
          color: rim,
          transparent: true,
          opacity: 0.5 - index * 0.09,
          toneMapped: false,
        }),
      );
      ring.rotation.x = Math.PI / 2 + (index - 1) * 0.35;
      ring.rotation.y = index * 0.4;
      group.add(ring);
      rings.push(ring);
    }
  }

  const glow = addGlowSprite(
    group,
    0xffffff,
    (kind === 'central' ? 22 : 7.4) * scale,
    [0, 0, 0],
    kind === 'central' ? 0.32 : 0.2,
  );
  if (glow) {
    (glow.material as THREE.SpriteMaterial).color.setHex(rim);
  }

  return {
    id,
    kind,
    group,
    crystal,
    edges,
    inner,
    glow,
    rings,
    baseY: position[1],
    phase,
    activation: 0,
  };
}

export function createCores() {
  const group = new THREE.Group();
  const cores: CoreHandle[] = [];

  CORE_DEFINITIONS.forEach((definition, index) => {
    const core = buildCrystal(
      definition.id,
      'platform',
      definition.position,
      definition.color,
      definition.rim,
      definition.scale,
      definition.rotation,
      index * 1.7,
    );
    group.add(core.group);
    cores.push(core);
  });

  const central = buildCrystal(
    'apivue',
    'central',
    APIVUE_CORE_POSITION,
    0x5b93bd,
    0xeaf9ff,
    3.0,
    0.2,
    0.6,
  );
  group.add(central.group);
  cores.push(central);

  const centralLight = new THREE.PointLight(0xcfeaf8, 19, 44, 2);
  centralLight.position.set(0, 0, 0);
  central.group.add(centralLight);

  return { group, cores };
}

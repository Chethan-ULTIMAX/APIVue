import * as THREE from 'three';
import type { WorldMaterials } from './materials';
import { ROUTES, SOURCE_ROUTES, type RouteDefinition } from './worldData';

/* ============================================================
   The connective pathway system. Routes are physical inlays in
   the terrain, revealed progressively as the visitor travels.
   ============================================================ */

const HALF_PI = Math.PI / 2;

export interface RouteHandle {
  id: string;
  curve: THREE.CatmullRomCurve3;
  glow: THREE.Mesh<THREE.TubeGeometry, THREE.MeshStandardMaterial>;
  halo: THREE.Mesh<THREE.TubeGeometry, THREE.MeshStandardMaterial> | null;
  reveal: [number, number];
  signalSpeed: number;
  signals: THREE.Mesh[];
  source: boolean;
  indexSeed: number;
}

function makeCurve(points: RouteDefinition['points']) {
  return new THREE.CatmullRomCurve3(
    points.map((point) => new THREE.Vector3(point[0], point[1], point[2])),
    false,
    'catmullrom',
    0.34,
  );
}

export function createPaths(materials: WorldMaterials) {
  const group = new THREE.Group();
  const routes: RouteHandle[] = [];

  const signalGeometry = new THREE.SphereGeometry(1, 12, 8);
  const softHaloMaterial = new THREE.MeshStandardMaterial({
    color: 0xd9e9f3,
    roughness: 0.4,
    metalness: 0.2,
    transparent: true,
    opacity: 0.58,
    envMapIntensity: 0.9,
    depthWrite: false,
  });

  const build = (definition: RouteDefinition, source: boolean, index: number) => {
    const curve = makeCurve(definition.points);
    const segments = source ? 120 : 84;

    let halo: THREE.Mesh<THREE.TubeGeometry, THREE.MeshStandardMaterial> | null = null;
    let glowMesh: THREE.Mesh<THREE.TubeGeometry, THREE.MeshStandardMaterial>;

    if (source) {
      halo = new THREE.Mesh(
        new THREE.TubeGeometry(curve, segments, 0.58, 8, false),
        softHaloMaterial,
      );
      halo.castShadow = false;
      halo.receiveShadow = false;
      group.add(halo);

      glowMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, segments, 0.21, 8, false),
        materials.routeGlow,
      );
      glowMesh.castShadow = false;
      glowMesh.receiveShadow = false;
      group.add(glowMesh);
    } else {
      const base = new THREE.Mesh(
        new THREE.TubeGeometry(curve, segments, 0.62, 8, false),
        materials.routeBase,
      );
      base.scale.y = 0.2;
      base.receiveShadow = true;
      base.castShadow = true;
      group.add(base);

      glowMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, segments, 0.16, 8, false),
        materials.routeGlow,
      );
      glowMesh.scale.y = 0.34;
      glowMesh.position.y = 0.09;
      glowMesh.castShadow = false;
      glowMesh.receiveShadow = true;
      group.add(glowMesh);
    }

    const signalCount = source ? 3 : 3;
    const signals: THREE.Mesh[] = [];
    for (let signalIndex = 0; signalIndex < signalCount; signalIndex += 1) {
      const signal = new THREE.Mesh(
        signalGeometry,
        source ? materials.signalSoft : materials.signal,
      );
      const scale = source ? 0.19 : 0.22;
      signal.scale.setScalar(scale);
      signal.castShadow = false;
      signal.visible = false;
      group.add(signal);
      signals.push(signal);
    }

    routes.push({
      id: definition.id,
      curve,
      glow: glowMesh,
      halo,
      reveal: definition.reveal,
      signalSpeed: definition.signalSpeed ?? 0.12,
      signals,
      source,
      indexSeed: index * 1.37,
    });
  };

  ROUTES.forEach((route, index) => build(route, false, index));
  SOURCE_ROUTES.forEach((route, index) => build(route, true, index + ROUTES.length));

  /* Small crown markers where the main route passes a junction. */
  const markerGeometry = new THREE.TorusGeometry(1.15, 0.045, 6, 40);
  const markerMaterial = new THREE.MeshStandardMaterial({
    color: 0xdfeff8,
    emissive: 0x8fbfd9,
    emissiveIntensity: 0.5,
    roughness: 0.4,
    metalness: 0.2,
  });
  const markers: Array<[number, number, number]> = [
    [8, 1.28, 42],
    [18, 1.28, -2],
    [38, 1.28, -18],
    [38, 1.28, -60],
  ];
  markers.forEach(([x, y, z]) => {
    const marker = new THREE.Mesh(markerGeometry, markerMaterial);
    marker.rotation.x = HALF_PI;
    marker.position.set(x, y, z);
    group.add(marker);
  });

  return { group, routes };
}

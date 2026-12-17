import * as THREE from 'three';
import type { WorldMaterials } from './materials';
import { addBox, addGlowSprite, addTorus, addTube, type TreeSpot, addFoliage } from './helpers';
import { APIVUE_POSITION } from './worldData';

/* ============================================================
   The landform of the APIvue universe: a pale valley floor,
   soft perimeter hills, a shallow river, an architectural pool
   and the atmosphere that gives the miniature world its depth.
   ============================================================ */

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = clamp01((value - edge0) / (edge1 - edge0 || 1));
  return t * t * (3 - 2 * t);
};

export function terrainHeight(x: number, z: number) {
  const dx = Math.abs(x - 8);
  const dz = Math.abs(z + 34);
  const rim = smoothstep(0.5, 0.98, Math.max(dx / 168, dz / 182));
  const apivueDistance = Math.hypot(x - APIVUE_POSITION[0], z - APIVUE_POSITION[2]);
  const apivueDamp = smoothstep(44, 104, apivueDistance);
  const broad =
    Math.sin(x * 0.017 + 0.8) * Math.cos(z * 0.014 - 0.4) * 5.4 +
    Math.sin(x * 0.033 - 1.4) * Math.cos(z * 0.028 + 0.9) * 2.1 +
    Math.sin((x + z) * 0.011 + 2.2) * 2.6;
  return broad * rim * rim * apivueDamp;
}

function createGround(materials: WorldMaterials) {
  const geometry = new THREE.PlaneGeometry(680, 580, 86, 74);
  geometry.rotateX(-Math.PI / 2);

  const position = geometry.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(position.count * 3);
  const low = new THREE.Color(0xb3cbdc);
  const high = new THREE.Color(0x8fadc3);
  const tint = new THREE.Color();
  const zone = new THREE.Color();
  const zones = [
    { x: -42, z: 54, color: 0x86a8c2, radius: 46 },
    { x: 18, z: 20, color: 0x8fb4cf, radius: 48 },
    { x: 38, z: -36, color: 0x7fb2b2, radius: 44 },
    { x: 0, z: -110, color: 0x7fa5c1, radius: 52 },
  ];

  for (let index = 0; index < position.count; index += 1) {
    const x = position.getX(index);
    const z = position.getZ(index);
    const height = terrainHeight(x, z);
    position.setY(index, height);
    tint.copy(low).lerp(high, clamp01(height / 7));

    zones.forEach((zoneDef) => {
      const distance = Math.hypot(x - zoneDef.x, z - zoneDef.z);
      const influence = 1 - smoothstep(zoneDef.radius * 0.42, zoneDef.radius, distance);
      if (influence > 0.001) {
        zone.setHex(zoneDef.color);
        tint.lerp(zone, influence * 0.26);
      }
    });

    colors[index * 3] = tint.r;
    colors[index * 3 + 1] = tint.g;
    colors[index * 3 + 2] = tint.b;
  }

  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.97,
    metalness: 0,
    vertexColors: true,
    envMapIntensity: 0.28,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  return mesh;
}

function createRiver(materials: WorldMaterials) {
  const group = new THREE.Group();
  const points: Array<[number, number, number]> = [
    [-96, -0.3, 168],
    [-92, -0.3, 106],
    [-85, -0.3, 48],
    [-72, -0.3, -14],
    [-54, -0.3, -88],
    [-30, -0.3, -156],
    [6, -0.3, -216],
    [46, -0.3, -268],
  ];

  const bank = addTube(group, materials.stoneLight, points, 7.2, 96, 10);
  bank.scale.y = 0.055;
  bank.position.y = -0.05;
  bank.receiveShadow = true;

  const water = addTube(group, materials.water, points, 6.1, 96, 10);
  water.scale.y = 0.05;
  water.position.y = -0.04;
  water.receiveShadow = true;

  return group;
}

function createPool(materials: WorldMaterials) {
  const group = new THREE.Group();
  group.position.set(APIVUE_POSITION[0], 0, APIVUE_POSITION[2] + 22);
  group.scale.set(1.55, 1, 1);

  const basin = new THREE.Mesh(
    new THREE.CylinderGeometry(11.6, 12.4, 0.42, 64),
    materials.stoneLight,
  );
  basin.position.y = 0.2;
  basin.receiveShadow = true;
  group.add(basin);

  const water = new THREE.Mesh(new THREE.CircleGeometry(10.2, 64), materials.water);
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.44;
  water.receiveShadow = true;
  group.add(water);

  const rim = new THREE.Mesh(new THREE.RingGeometry(10.2, 11.4, 64), materials.ceramicBright);
  rim.rotation.x = -Math.PI / 2;
  rim.position.y = 0.45;
  rim.receiveShadow = true;
  group.add(rim);

  addTorus(group, materials.metal, 11.9, 0.1, [0, 0.5, 0], [Math.PI / 2, 0, 0]);

  // A slim fountain spine at the far edge of the pool.
  addBox(group, materials.ceramicBright, [0.5, 3.4, 0.5], [0, 1.9, -8.6], 0.06);
  addBox(group, materials.metal, [3.4, 0.16, 0.16], [0, 3.4, -8.6], 0.04);
  addGlowSprite(group, 0xd9eefb, 4.4, [0, 3.6, -8.6], 0.45);

  return group;
}

function createSky(materials: WorldMaterials) {
  const group = new THREE.Group();

  const skyGeometry = new THREE.SphereGeometry(560, 40, 24);
  const skyMaterial = new THREE.ShaderMaterial({
    uniforms: {
      topColor: { value: new THREE.Color(0xdcebf6) },
      middleColor: { value: new THREE.Color(0xcadfec) },
      bottomColor: { value: new THREE.Color(0xbcd3e3) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDirection;
      void main() {
        vDirection = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 topColor;
      uniform vec3 middleColor;
      uniform vec3 bottomColor;
      varying vec3 vDirection;
      void main() {
        float height = normalize(vDirection).y;
        float upper = smoothstep(0.02, 0.86, height);
        float lower = smoothstep(-0.32, 0.06, height);
        vec3 color = mix(bottomColor, middleColor, lower);
        color = mix(color, topColor, upper);
        gl_FragColor = vec4(color, 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });

  const dome = new THREE.Mesh(skyGeometry, skyMaterial);
  dome.frustumCulled = false;
  group.add(dome);

  addGlowSprite(group, 0xfdfefe, 250, [150, 150, -300], 0.42);
  addGlowSprite(group, 0xffffff, 62, [150, 150, -300], 0.72);

  return group;
}

function createClouds(materials: WorldMaterials) {
  const count = 46;
  const geometry = new THREE.SphereGeometry(1, 12, 8);
  const cloudMaterial = materials.cloud;
  const mesh = new THREE.InstancedMesh(geometry, cloudMaterial, count);
  const dummy = new THREE.Object3D();
  let seed = 0;

  const random = () => {
    seed += 1;
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };

  for (let index = 0; index < count; index += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 210 + random() * 190;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius - 30;
    const y = 84 + random() * 58;
    const scaleX = 15 + random() * 22;
    const scaleY = 1.8 + random() * 2.8;
    const scaleZ = 9 + random() * 12;
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, random() * Math.PI, 0);
    dummy.scale.set(scaleX, scaleY, scaleZ);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
  }

  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.frustumCulled = false;
  return mesh;
}

function createHorizon(materials: WorldMaterials) {
  const group = new THREE.Group();
  const slabs: Array<[number, number, number, number, number, number]> = [
    [-210, -180, 14, 52, 18, 0.1],
    [-150, -250, 20, 38, 26, -0.2],
    [-70, -280, 30, 44, 34, 0.15],
    [30, -292, 24, 28, 30, -0.1],
    [140, -258, 26, 48, 22, 0.2],
    [226, -170, 18, 36, 20, -0.15],
    [262, -40, 24, 18, 26, 0.1],
    [-272, -50, 22, 16, 24, -0.2],
    [-252, 84, 16, 12, 18, 0.16],
    [198, 130, 22, 12, 26, -0.12],
  ];

  slabs.forEach(([x, z, width, height, depth, rotation]) => {
    addBox(
      group,
      materials.stoneDeep,
      [width, height, depth],
      [x, height / 2 - 1.2, z],
      0.6,
      [0, rotation, 0],
      false,
    );
  });

  // Soft low mesas near the valley rim.
  const mesaMaterial = materials.stone;
  const mesas: Array<[number, number, number, number]> = [
    [-150, 120, 46, 3.2],
    [120, -140, 56, 4.4],
    [-180, -120, 40, 2.6],
    [178, 40, 38, 2.2],
  ];
  mesas.forEach(([x, z, radius, height]) => {
    const mesa = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius * 1.18, height, 9),
      mesaMaterial,
    );
    mesa.position.set(x, height / 2 - 0.8, z);
    mesa.receiveShadow = true;
    group.add(mesa);
  });

  return group;
}

function createFoliage(materials: WorldMaterials) {
  const group = new THREE.Group();
  const spots: TreeSpot[] = [];

  const ring = (
    cx: number,
    cz: number,
    radius: number,
    count: number,
    start: number,
    end: number,
    scaleBase: number,
  ) => {
    for (let index = 0; index < count; index += 1) {
      const t = count === 1 ? 0.5 : index / (count - 1);
      const angle = start + (end - start) * t;
      const variation = 0.82 + ((index * 37) % 11) / 26;
      spots.push({
        x: cx + Math.cos(angle) * radius * (0.92 + ((index * 13) % 7) / 40),
        z: cz + Math.sin(angle) * radius * (0.92 + ((index * 17) % 5) / 30),
        scale: scaleBase * variation,
        tone: index % 3,
      });
    }
  };

  const back = Math.PI * 0.94;
  const sideEnd = Math.PI * 1.86;
  ring(-42, 54, 21, 9, back, sideEnd, 0.9);
  ring(-42, 54, 16.5, 4, Math.PI * 1.12, Math.PI * 1.7, 0.75);

  ring(-2, 20, 16.5, 6, Math.PI * 0.92, Math.PI * 1.78, 0.85);
  ring(38, 20, 17, 7, Math.PI * 0.9, Math.PI * 1.9, 0.85);

  ring(18, -36, 15.5, 6, Math.PI * 0.86, Math.PI * 1.8, 0.8);
  ring(58, -36, 16.5, 6, Math.PI * 0.88, Math.PI * 1.8, 0.85);

  // The APIvue campus is ringed with evenly spaced topiary.
  const apivueX = APIVUE_POSITION[0];
  const apivueZ = APIVUE_POSITION[2];
  for (let index = 0; index < 14; index += 1) {
    const angle = (index / 14) * Math.PI * 2 + Math.PI / 14;
    if (Math.abs(Math.sin(angle)) < 0.2) continue;
    spots.push({
      x: apivueX + Math.cos(angle) * 31,
      z: apivueZ + Math.sin(angle) * 31,
      scale: 0.72 + (index % 3) * 0.09,
      tone: index % 3,
    });
  }

  // A handful of trees along the route corridor.
  const corridor: Array<[number, number, number]> = [
    [-58, 42, 0.66],
    [-22, 46, 0.58],
    [-15, 34, 0.52],
    [12, 29, 0.54],
    [26, 34, 0.6],
    [48, 12, 0.62],
    [53, -6, 0.56],
    [30, -14, 0.5],
    [10, -8, 0.5],
    [46, -54, 0.6],
    [26, -62, 0.54],
    [-6, -80, 0.62],
    [-18, -96, 0.56],
  ];
  corridor.forEach(([x, z, scale], index) => {
    spots.push({ x, z, scale, tone: index % 3 });
  });

  addFoliage(group, spots, {
    trunk: materials.trunk,
    foliage: materials.foliage,
    foliageDeep: materials.foliageDeep,
  });

  return group;
}

export interface TerrainResult {
  group: THREE.Group;
  clouds: THREE.InstancedMesh;
}

export function createTerrain(materials: WorldMaterials): TerrainResult {
  const group = new THREE.Group();
  group.add(createGround(materials));
  group.add(createRiver(materials));
  group.add(createPool(materials));
  group.add(createSky(materials));
  group.add(createHorizon(materials));
  group.add(createFoliage(materials));

  const clouds = createClouds(materials);
  group.add(clouds);

  return { group, clouds };
}

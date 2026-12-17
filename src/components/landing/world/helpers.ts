import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/* ============================================================
   Geometry and presentation helpers shared by the whole world.
   ============================================================ */

export type Vec3 = [number, number, number];

export function roundedBoxGeometry(width: number, height: number, depth: number, radius = 0.12) {
  const limit = Math.min(width, height, depth) / 2 - 0.006;
  const safe = Math.max(0.004, Math.min(radius, Math.max(0.004, limit)));
  return new RoundedBoxGeometry(width, height, depth, 2, safe);
}

export function addBox(
  parent: THREE.Object3D,
  material: THREE.Material,
  size: Vec3,
  position: Vec3,
  radius = 0.12,
  rotation: Vec3 = [0, 0, 0],
  shadows = true,
) {
  const mesh = new THREE.Mesh(roundedBoxGeometry(size[0], size[1], size[2], radius), material);
  mesh.position.set(position[0], position[1], position[2]);
  mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
  mesh.castShadow = shadows;
  mesh.receiveShadow = shadows;
  parent.add(mesh);
  return mesh;
}

export function addCylinder(
  parent: THREE.Object3D,
  material: THREE.Material,
  radiusTop: number,
  radiusBottom: number,
  height: number,
  position: Vec3,
  segments = 10,
  rotation: Vec3 = [0, 0, 0],
) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments),
    material,
  );
  mesh.position.set(position[0], position[1], position[2]);
  mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function addTorus(
  parent: THREE.Object3D,
  material: THREE.Material,
  radius: number,
  tube: number,
  position: Vec3,
  rotation: Vec3 = [0, 0, 0],
  arc = Math.PI * 2,
) {
  const mesh = new THREE.Mesh(
    new THREE.TorusGeometry(radius, tube, 8, Math.max(16, Math.round(arc * 26)), arc),
    material,
  );
  mesh.position.set(position[0], position[1], position[2]);
  mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function addTube(
  parent: THREE.Object3D,
  material: THREE.Material,
  points: Vec3[],
  radius: number,
  tubularSegments = 64,
  radialSegments = 8,
) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((point) => new THREE.Vector3(point[0], point[1], point[2])),
    false,
    'catmullrom',
    0.32,
  );
  const mesh = new THREE.Mesh(
    new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false),
    material,
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/* ------------------------------------------------------------
   Text signage
   ------------------------------------------------------------ */

function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  spacing: number,
) {
  if (spacing <= 0) {
    ctx.fillText(text, centerX, centerY);
    return;
  }
  const characters = [...text];
  const widths = characters.map((character) => ctx.measureText(character).width);
  const total = widths.reduce((sum, width) => sum + width, 0) + spacing * (characters.length - 1);
  let cursor = centerX - total / 2;
  characters.forEach((character, index) => {
    ctx.fillText(character, cursor + widths[index] / 2, centerY);
    cursor += widths[index] + spacing;
  });
}

export interface LabelOptions {
  width?: number;
  color?: string;
  weight?: number;
  letterSpacing?: number;
  uppercase?: boolean;
  opacity?: number;
  subtext?: string;
  subtextColor?: string;
  align?: 'center' | 'left';
}

export function addLabel(
  parent: THREE.Object3D,
  text: string,
  position: Vec3,
  options: LabelOptions = {},
) {
  const {
    width = 9,
    color = '#172b3a',
    weight = 700,
    letterSpacing = 0,
    uppercase = false,
    opacity = 0.94,
    subtext,
    subtextColor = '#526b7e',
    align = 'center',
  } = options;

  const content = uppercase ? text.toUpperCase() : text;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const anchorX = align === 'center' ? canvas.width / 2 : 54;
  const fontFamily = "'Roboto', 'Segoe UI', system-ui, sans-serif";

  let fontSize = 132;
  ctx.font = `${weight} ${fontSize}px ${fontFamily}`;
  const measured = ctx.measureText(content).width + letterSpacing * (content.length - 1);
  if (measured > canvas.width - 72) {
    fontSize = Math.max(48, Math.floor(fontSize * ((canvas.width - 72) / measured)));
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `${weight} ${fontSize}px ${fontFamily}`;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  const shadowOffset = Math.max(2, fontSize * 0.028);
  drawSpacedText(ctx, content, anchorX + shadowOffset, 108 + shadowOffset, letterSpacing);
  ctx.fillStyle = color;
  drawSpacedText(ctx, content, anchorX, 108, letterSpacing);

  if (subtext) {
    const subSize = Math.max(28, Math.round(fontSize * 0.29));
    ctx.font = `500 ${subSize}px ${fontFamily}`;
    ctx.fillStyle = subtextColor;
    drawSpacedText(ctx, subtext.toUpperCase(), anchorX, 108 + fontSize * 0.72, subSize * 0.22);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    opacity,
    depthWrite: false,
    toneMapped: false,
  });
  const sprite = new THREE.Sprite(material);
  const height = width * (canvas.height / canvas.width);
  sprite.scale.set(width, height, 1);
  sprite.position.set(position[0], position[1], position[2]);
  sprite.renderOrder = 6;
  sprite.userData.isLabel = true;
  sprite.userData.labelOpacity = opacity;
  parent.add(sprite);
  return sprite;
}

/* ------------------------------------------------------------
   Soft glow sprites
   ------------------------------------------------------------ */

let radialTexture: THREE.Texture | null = null;

function getRadialTexture() {
  if (radialTexture) return radialTexture;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, 'rgba(255,255,255,0.95)');
  gradient.addColorStop(0.22, 'rgba(255,255,255,0.55)');
  gradient.addColorStop(0.5, 'rgba(255,255,255,0.18)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  radialTexture = new THREE.CanvasTexture(canvas);
  radialTexture.colorSpace = THREE.SRGBColorSpace;
  return radialTexture;
}

export function addGlowSprite(
  parent: THREE.Object3D,
  color: number,
  size: number,
  position: Vec3,
  opacity = 0.7,
) {
  const texture = getRadialTexture();
  if (!texture) return null;
  const material = new THREE.SpriteMaterial({
    map: texture,
    color,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(size, size, 1);
  sprite.position.set(position[0], position[1], position[2]);
  sprite.renderOrder = 4;
  parent.add(sprite);
  return sprite;
}

/* ------------------------------------------------------------
   Architectural details
   ------------------------------------------------------------ */

export function addSteps(
  parent: THREE.Object3D,
  material: THREE.Material,
  options: {
    width: number;
    depth: number;
    count: number;
    rise: number;
    position: Vec3;
    rotationY?: number;
  },
) {
  const { width, depth, count, rise, position, rotationY = 0 } = options;
  const group = new THREE.Group();
  group.position.set(position[0], position[1], position[2]);
  group.rotation.y = rotationY;
  parent.add(group);

  for (let index = 0; index < count; index += 1) {
    const height = rise * (index + 1);
    addBox(
      group,
      material,
      [width, height, depth / count],
      [0, height / 2, -depth / 2 + (depth / count) * (index + 0.5)],
      0.035,
    );
  }
  return group;
}

export function addColonnade(
  parent: THREE.Object3D,
  material: THREE.Material,
  options: {
    radius: number;
    from: number;
    to: number;
    count: number;
    height: number;
    thickness?: number;
    baseY?: number;
  },
) {
  const { radius, from, to, count, height, thickness = 0.42, baseY = 0 } = options;
  const group = new THREE.Group();
  parent.add(group);
  for (let index = 0; index < count; index += 1) {
    const t = count === 1 ? 0.5 : index / (count - 1);
    const angle = from + (to - from) * t;
    addBox(
      group,
      material,
      [thickness, height, thickness],
      [Math.cos(angle) * radius, baseY + height / 2, Math.sin(angle) * radius],
      0.06,
      [0, -angle, 0],
    );
  }
  return group;
}

/* ------------------------------------------------------------
   Instanced landscaping
   ------------------------------------------------------------ */

export interface TreeSpot {
  x: number;
  z: number;
  scale?: number;
  tone?: number;
}

export function addFoliage(
  parent: THREE.Object3D,
  spots: TreeSpot[],
  materials: {
    trunk: THREE.Material;
    foliage: THREE.Material;
    foliageDeep: THREE.Material;
  },
) {
  if (spots.length === 0) return;

  const trunkGeometry = new THREE.CylinderGeometry(0.1, 0.16, 1.8, 6);
  const canopyGeometry = new THREE.IcosahedronGeometry(1, 1);
  const crownGeometry = new THREE.IcosahedronGeometry(0.72, 1);

  const trunks = new THREE.InstancedMesh(trunkGeometry, materials.trunk, spots.length);
  const canopies = new THREE.InstancedMesh(canopyGeometry, materials.foliage, spots.length);
  const crowns = new THREE.InstancedMesh(crownGeometry, materials.foliageDeep, spots.length);

  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();

  spots.forEach((spot, index) => {
    const scale = spot.scale ?? 1;
    const rotation = (index * 2.399) % (Math.PI * 2);

    dummy.position.set(spot.x, 0.9 * scale, spot.z);
    dummy.rotation.set(0, rotation, 0);
    dummy.scale.set(scale, scale, scale);
    dummy.updateMatrix();
    trunks.setMatrixAt(index, dummy.matrix);

    dummy.position.set(spot.x, 2.35 * scale, spot.z);
    dummy.rotation.set(0, rotation, 0);
    dummy.scale.set(1.02 * scale, 1.18 * scale, 1.02 * scale);
    dummy.updateMatrix();
    canopies.setMatrixAt(index, dummy.matrix);

    const dx = Math.cos(rotation * 1.7) * 0.62 * scale;
    const dz = Math.sin(rotation * 1.7) * 0.62 * scale;
    dummy.position.set(spot.x + dx, 3.15 * scale, spot.z + dz);
    dummy.scale.set(scale, scale, scale);
    dummy.updateMatrix();
    crowns.setMatrixAt(index, dummy.matrix);

    const tone = spot.tone ?? (index % 3) * 0.5;
    tint.setHSL(0.55, 0.14, 0.68 + tone * 0.06);
    canopies.setColorAt(index, tint);
    tint.setHSL(0.56, 0.16, 0.6 + tone * 0.05);
    crowns.setColorAt(index, tint);
  });

  trunks.castShadow = true;
  canopies.castShadow = true;
  crowns.castShadow = true;
  trunks.receiveShadow = true;
  canopies.receiveShadow = true;
  crowns.receiveShadow = true;
  if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;
  if (crowns.instanceColor) crowns.instanceColor.needsUpdate = true;

  parent.add(trunks, canopies, crowns);
}

/* ------------------------------------------------------------
   Cleanup
   ------------------------------------------------------------ */

export function disposeObject(root: THREE.Object3D) {
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(material)) material.forEach((item) => materials.add(item));
    else if (material) materials.add(material);
  });

  materials.forEach((material) => {
    Object.values(material as unknown as Record<string, unknown>).forEach((value) => {
      if (value instanceof THREE.Texture) textures.add(value);
    });
    material.dispose();
  });

  textures.forEach((texture) => texture.dispose());
  if (radialTexture) {
    radialTexture.dispose();
    radialTexture = null;
  }
}

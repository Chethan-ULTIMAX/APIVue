import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createMaterials } from './materials';
import { createTerrain } from './terrain';
import { createKingdoms } from './kingdoms';
import { createCores, type CoreHandle } from './cores';
import { createPaths, type RouteHandle } from './paths';
import { disposeObject } from './helpers';
import {
  CAMERA_KEYFRAMES,
  CORE_DEFINITIONS,
  routeProgress,
  APIVUE_CORE_POSITION,
} from './worldData';

/* ============================================================
   APIvue world engine
   ------------------------------------------------------------
   Owns the WebGL renderer, the continuous camera journey and
   every animated element inside the miniature universe.
   ============================================================ */

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = clamp01((value - edge0) / (edge1 - edge0 || 1));
  return t * t * (3 - 2 * t);
};

export interface WorldOptions {
  reduced: boolean;
  lowPower: boolean;
}

export interface WorldController {
  ready: Promise<void>;
  setProgress: (value: number) => void;
  setPointer: (x: number, y: number) => void;
  dispose: () => void;
}

/* Catmull-Rom style component interpolation across the captured
   camera keyframes. Continuous velocity, no segment pauses. */
function cubicSampler(times: number[], values: number[]) {
  const count = values.length;
  const tangents = values.map((_, index) => {
    if (index === 0) return (values[1] - values[0]) / (times[1] - times[0]);
    if (index === count - 1) {
      return (values[count - 1] - values[count - 2]) / (times[count - 1] - times[count - 2]);
    }
    return (values[index + 1] - values[index - 1]) / (times[index + 1] - times[index - 1]);
  });

  return (progress: number) => {
    if (progress <= times[0]) return values[0];
    if (progress >= times[count - 1]) return values[count - 1];
    let index = 0;
    while (index < count - 2 && progress > times[index + 1]) index += 1;
    const t0 = times[index];
    const t1 = times[index + 1];
    const span = t1 - t0 || 1;
    const s = (progress - t0) / span;
    const s2 = s * s;
    const s3 = s2 * s;
    const h00 = 2 * s3 - 3 * s2 + 1;
    const h10 = s3 - 2 * s2 + s;
    const h01 = -2 * s3 + 3 * s2;
    const h11 = s3 - s2;
    return (
      h00 * values[index] +
      h10 * span * tangents[index] +
      h01 * values[index + 1] +
      h11 * span * tangents[index + 1]
    );
  };
}

const CAMERA_ACTIVATION: Record<string, [number, number]> = {
  github: [0.13, 0.2],
  codeforces: [0.29, 0.35],
  leetcode: [0.39, 0.46],
  tryhackme: [0.57, 0.64],
  hackthebox: [0.66, 0.73],
  apivue: [0.865, 0.94],
};

export async function createWorld(
  host: HTMLElement,
  options: WorldOptions,
): Promise<WorldController> {
  const { reduced, lowPower } = options;

  const renderer = new THREE.WebGLRenderer({
    antialias: !lowPower,
    alpha: false,
    powerPreference: 'high-performance',
    stencil: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.4 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const canvas = renderer.domElement;
  canvas.className = 'av-world-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd4e4ef);
  scene.fog = new THREE.Fog(0xd4e4ef, 300, 860);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.5, 900);
  camera.position.set(8, 34, 134);

  /* Environment lighting */
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const room = new RoomEnvironment();
  const envTexture = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envTexture;
  scene.environmentIntensity = 0.38;
  pmrem.dispose();
  room.dispose();

  const hemisphere = new THREE.HemisphereLight(0xf3f9ff, 0x86a4b9, 0.58);
  scene.add(hemisphere);

  const keyLight = new THREE.DirectionalLight(0xfff8ef, 1.85);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(lowPower ? 1024 : 2048, lowPower ? 1024 : 2048);
  keyLight.shadow.camera.near = 12;
  keyLight.shadow.camera.far = 300;
  keyLight.shadow.camera.left = -66;
  keyLight.shadow.camera.right = 66;
  keyLight.shadow.camera.top = 66;
  keyLight.shadow.camera.bottom = -66;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.03;
  keyLight.shadow.camera.updateProjectionMatrix();
  scene.add(keyLight);
  scene.add(keyLight.target);

  const fillLight = new THREE.DirectionalLight(0xd3e6f6, 0.44);
  fillLight.position.set(-90, 54, -110);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xeef8ff, 0.34);
  rimLight.position.set(40, 28, 160);
  scene.add(rimLight);

  /* World composition */
  const materials = createMaterials();
  const terrain = createTerrain(materials);
  scene.add(terrain.group);

  const kingdoms = createKingdoms(materials);
  scene.add(kingdoms);

  const coreSystem = createCores();
  scene.add(coreSystem.group);

  const pathSystem = createPaths(materials);
  scene.add(pathSystem.group);

  const cores: CoreHandle[] = coreSystem.cores;
  const routes: RouteHandle[] = pathSystem.routes;

  /* World-space labels fade out when the camera travels close to
     them, so a kingdom label never fills the frame. */
  const labelSprites: THREE.Sprite[] = [];
  scene.traverse((child) => {
    if (child instanceof THREE.Sprite && child.userData.isLabel) {
      labelSprites.push(child);
    }
  });
  const labelPosition = new THREE.Vector3();

  /* Camera interpolation */
  const times = CAMERA_KEYFRAMES.map((key) => key.p);
  const sampleX = cubicSampler(times, CAMERA_KEYFRAMES.map((key) => key.position[0]));
  const sampleY = cubicSampler(times, CAMERA_KEYFRAMES.map((key) => key.position[1]));
  const sampleZ = cubicSampler(times, CAMERA_KEYFRAMES.map((key) => key.position[2]));
  const targetX = cubicSampler(times, CAMERA_KEYFRAMES.map((key) => key.target[0]));
  const targetY = cubicSampler(times, CAMERA_KEYFRAMES.map((key) => key.target[1]));
  const targetZ = cubicSampler(times, CAMERA_KEYFRAMES.map((key) => key.target[2]));
  const sampleFov = cubicSampler(times, CAMERA_KEYFRAMES.map((key) => key.fov ?? 42));

  const desiredPosition = new THREE.Vector3();
  const desiredTarget = new THREE.Vector3();
  const smoothTarget = new THREE.Vector3(
    targetX(CAMERA_KEYFRAMES[0].p),
    targetY(CAMERA_KEYFRAMES[0].p),
    targetZ(CAMERA_KEYFRAMES[0].p),
  );
  const rightVector = new THREE.Vector3();
  const upVector = new THREE.Vector3();
  const directionVector = new THREE.Vector3();
  const worldUp = new THREE.Vector3(0, 1, 0);

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let targetProgress = CAMERA_KEYFRAMES[0].p;
  let currentProgress = targetProgress;
  let elapsed = 0;
  let lastFrame = 0;
  let raf = 0;
  let disposed = false;
  let isVisible = true;
  let resolveReady: (() => void) | null = null;
  let readyResolved = false;

  const ready = new Promise<void>((resolve) => {
    resolveReady = resolve;
  });

  const shadowGrid = lowPower ? 14 : 9;
  let lastShadowX = Number.NaN;
  let lastShadowZ = Number.NaN;

  const resize = () => {
    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;
    if (width === 0 || height === 0) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const base = sampleFov(currentProgress);
    const aspect = camera.aspect;
    const fovMultiplier = aspect < 0.72 ? 1.44 : aspect < 0.95 ? 1.3 : aspect < 1.25 ? 1.14 : 1;
    camera.fov = base * fovMultiplier;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };

  const applyCamera = (progress: number) => {
    desiredPosition.set(sampleX(progress), sampleY(progress), sampleZ(progress));
    desiredTarget.set(targetX(progress), targetY(progress), targetZ(progress));

    if (!reduced) {
      directionVector.copy(desiredTarget).sub(desiredPosition).normalize();
      rightVector.crossVectors(directionVector, worldUp).normalize();
      upVector.crossVectors(rightVector, directionVector).normalize();
      desiredPosition.addScaledVector(rightVector, pointer.x * 1.5);
      desiredPosition.addScaledVector(upVector, pointer.y * 0.9);
    }

    camera.position.copy(desiredPosition);
    smoothTarget.lerp(desiredTarget, reduced ? 1 : 0.18);
    camera.lookAt(smoothTarget);

    if (reduced) {
      /* The static reduced-motion frame shows the complete world, so
         narrow frames pull the camera back until every kingdom fits. */
      const aspect = camera.aspect;
      const fit = aspect < 0.75 ? 1.9 : aspect < 1.1 ? 1.45 : aspect < 1.5 ? 1.2 : 1;
      if (fit > 1) {
        camera.position.sub(smoothTarget).multiplyScalar(fit).add(smoothTarget);
        camera.lookAt(smoothTarget);
        camera.updateMatrixWorld();
      }
    }

    const base = sampleFov(progress);
    const aspect = camera.aspect;
    const fovMultiplier = aspect < 0.72 ? 1.44 : aspect < 0.95 ? 1.3 : aspect < 1.25 ? 1.14 : 1;
    const nextFov = base * fovMultiplier;
    if (Math.abs(nextFov - camera.fov) > 0.02) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();
  };

  const updateShadowFrustum = (force = false) => {
    const gridX = Math.round(smoothTarget.x / shadowGrid) * shadowGrid;
    const gridZ = Math.round(smoothTarget.z / shadowGrid) * shadowGrid;
    if (!force && Math.abs(gridX - lastShadowX) < 0.001 && Math.abs(gridZ - lastShadowZ) < 0.001) {
      return;
    }
    lastShadowX = gridX;
    lastShadowZ = gridZ;
    keyLight.target.position.set(gridX, 0, gridZ);
    keyLight.target.updateMatrixWorld();
    keyLight.position.set(gridX + 76, 116, gridZ + 58);
    keyLight.updateMatrixWorld();
    renderer.shadowMap.needsUpdate = true;
  };

  const setRouteReveal = (route: RouteHandle, progress: number, time: number) => {
    const reveal = routeProgress(route.reveal, progress);
    const geometryIndex = route.glow.geometry.index;
    if (geometryIndex) {
      const total = geometryIndex.count;
      const drawCount = Math.floor((total * reveal) / 3) * 3;
      route.glow.geometry.setDrawRange(0, drawCount);
      if (route.halo) {
        const haloIndex = route.halo.geometry.index;
        if (haloIndex) {
          const haloCount = Math.floor((haloIndex.count * reveal) / 3) * 3;
          route.halo.geometry.setDrawRange(0, haloCount);
        }
      }
    }
    route.glow.visible = reveal > 0.001;
    if (route.halo) route.halo.visible = reveal > 0.001;

    const signalVisible = reveal > 0.035 && !reduced;
    route.signals.forEach((signal, index) => {
      signal.visible = signalVisible;
      if (!signalVisible) return;
      const direction = route.signalSpeed < 0 ? -1 : 1;
      const raw = (time * 0.052 + index / route.signals.length + route.indexSeed * 0.07) % 1;
      const u = direction > 0 ? raw : 1 - raw;
      if (u > reveal) {
        signal.visible = false;
        return;
      }
      route.curve.getPointAt(u, signal.position);
      signal.position.y += route.source ? 0 : 0.1;
      const pulse = 1 + Math.sin(time * 2.4 + index * 2.1 + route.indexSeed) * 0.14;
      const baseScale = route.source ? 0.38 : 0.24;
      signal.scale.setScalar(baseScale * pulse);
    });
  };

  const applyWorld = (progress: number, time: number) => {
    applyCamera(progress);
    updateShadowFrustum();

    labelSprites.forEach((label) => {
      label.getWorldPosition(labelPosition);
      const distance = labelPosition.distanceTo(camera.position);
      const fade = smoothstep(24, 64, distance);
      const material = label.material as THREE.SpriteMaterial;
      material.opacity = (label.userData.labelOpacity ?? 0.92) * fade;
      label.visible = fade > 0.02;
    });

    cores.forEach((core) => {
      const range = CAMERA_ACTIVATION[core.id] ?? [0.5, 0.6];
      const activation = smoothstep(range[0], range[1], progress);
      core.activation = activation;
      const material = core.crystal.material;
      material.emissiveIntensity =
        0.12 + activation * (core.kind === 'central' ? 1.15 : 0.85);
      material.opacity = 0.82 + activation * 0.15;
      core.inner.material.opacity = 0.24 + activation * 0.55;
      core.edges.material.opacity = 0.22 + activation * 0.4;
      if (core.glow) {
        const glowMaterial = core.glow.material as THREE.SpriteMaterial;
        glowMaterial.opacity = 0.12 + activation * (core.kind === 'central' ? 0.58 : 0.38);
        const glowScale = (core.kind === 'central' ? 30 : 8.4) * (0.92 + activation * 0.16);
        core.glow.scale.set(glowScale, glowScale, 1);
      }

      if (!reduced) {
        core.group.rotation.y += 0.0008 + activation * 0.0014;
        core.group.position.y = core.baseY + Math.sin(time * 0.72 + core.phase) * 0.16;
        core.inner.rotation.y = -time * 0.6;
        core.inner.rotation.x = time * 0.3;
        core.rings.forEach((ring, index) => {
          ring.rotation.z = time * (0.18 + index * 0.07) * (index % 2 === 0 ? 1 : -1);
          ring.rotation.x = Math.PI / 2 + (index - 1) * 0.35 + Math.sin(time * 0.3 + index) * 0.2;
        });
      }
    });

    routes.forEach((route) => setRouteReveal(route, progress, time));

    if (!reduced) {
      terrain.clouds.position.x = Math.sin(time * 0.012) * 8;
    }
  };

  const renderFrame = (timestamp: number) => {
    raf = 0;
    if (disposed) return;
    const delta = lastFrame ? Math.min(0.05, (timestamp - lastFrame) / 1000) : 0.016;
    lastFrame = timestamp;

    if (!reduced) {
      elapsed += delta;
      const smoothing = 1 - Math.pow(0.0015, delta);
      currentProgress += (targetProgress - currentProgress) * smoothing;
      if (Math.abs(targetProgress - currentProgress) < 0.00012) currentProgress = targetProgress;
      pointer.x += (pointer.targetX - pointer.x) * Math.min(1, delta * 5);
      pointer.y += (pointer.targetY - pointer.y) * Math.min(1, delta * 5);
    } else {
      currentProgress = targetProgress;
    }

    applyWorld(currentProgress, elapsed);
    renderer.render(scene, camera);

    if (!readyResolved) {
      readyResolved = true;
      resolveReady?.();
    }

    if (!reduced && (isVisible || currentProgress !== targetProgress)) {
      raf = window.requestAnimationFrame(renderFrame);
    }
  };

  const requestFrame = () => {
    if (!raf && !disposed) raf = window.requestAnimationFrame(renderFrame);
  };

  /* Initial framing */
  currentProgress = targetProgress;
  applyCamera(currentProgress);
  smoothTarget.set(targetX(currentProgress), targetY(currentProgress), targetZ(currentProgress));
  updateShadowFrustum(true);
  resize();
  if (reduced) {
    applyWorld(0.999, 0);
    resize();
    readyResolved = true;
    resolveReady?.();
  } else {
    requestFrame();
  }

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (reduced) {
      applyWorld(currentProgress, 0);
      resize();
    }
  });
  resizeObserver.observe(host);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      isVisible = entry.isIntersecting;
      if (isVisible) {
        lastFrame = 0;
        requestFrame();
      } else if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    { threshold: 0 },
  );
  intersectionObserver.observe(host);

  const handleVisibility = () => {
    if (document.hidden) {
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    } else {
      lastFrame = 0;
      requestFrame();
    }
  };
  document.addEventListener('visibilitychange', handleVisibility);

  const setProgress = (value: number) => {
    targetProgress = clamp01(value);
    if (reduced) {
      currentProgress = targetProgress;
      applyWorld(currentProgress, 0);
      renderer.render(scene, camera);
    } else {
      requestFrame();
    }
  };

  const setPointer = (x: number, y: number) => {
    pointer.targetX = Math.max(-1, Math.min(1, x));
    pointer.targetY = Math.max(-1, Math.min(1, y));
  };

  const dispose = () => {
    disposed = true;
    if (raf) window.cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    document.removeEventListener('visibilitychange', handleVisibility);
    scene.traverse((child) => {
      if (child instanceof THREE.Sprite) {
        const material = child.material as THREE.SpriteMaterial;
        material.map?.dispose();
        material.dispose();
      }
    });
    disposeObject(scene);
    envTexture.dispose();
    renderer.dispose();
    renderer.domElement.remove();
    scene.clear();
  };

  return { ready, setProgress, setPointer, dispose };
}

export const WORLD_CENTRAL_CORE = APIVUE_CORE_POSITION;
export const WORLD_CORES = CORE_DEFINITIONS;

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { DepthZoneId } from '../types/ocean';
import { OCEAN_ZONES } from '../data/oceanZones';

interface OceanCanvasProps {
  activeZoneId: DepthZoneId;
  className?: string;
}

const _colorTarget = new THREE.Color();
const _dummy = new THREE.Object3D();
const _vec3 = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function buildCompositeManta(): THREE.Group {
  const group = new THREE.Group();

  const dorsalMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b3950,
    roughness: 0.35,
    metalness: 0.12,
    clearcoat: 0.5,
  });

  const ventralMat = new THREE.MeshStandardMaterial({
    color: 0x99d6e4,
    roughness: 0.65,
    metalness: 0.05,
  });

  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.9);
  wingShape.quadraticCurveTo(1.6, 0.7, 3.2, 0.15);
  wingShape.quadraticCurveTo(1.8, -0.55, 0.5, -0.95);
  wingShape.lineTo(0, -1.05);
  wingShape.lineTo(-0.5, -0.95);
  wingShape.quadraticCurveTo(-1.8, -0.55, -3.2, 0.15);
  wingShape.quadraticCurveTo(-1.6, 0.7, 0, 0.9);

  const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 3,
  });
  wingGeo.rotateX(Math.PI / 2);
  wingGeo.center();

  const wings = new THREE.Mesh(wingGeo, dorsalMat);
  group.add(wings);

  // Central fuselage
  const bodyGeo = new THREE.CapsuleGeometry(0.32, 1.35, 6, 12);
  bodyGeo.rotateX(Math.PI / 2);
  const body = new THREE.Mesh(bodyGeo, dorsalMat);
  body.position.set(0, 0.02, 0.05);
  body.scale.set(1.3, 0.58, 1);
  group.add(body);

  // Ventral belly plate
  const bellyGeo = new THREE.CapsuleGeometry(0.24, 1.0, 4, 10);
  bellyGeo.rotateX(Math.PI / 2);
  const belly = new THREE.Mesh(bellyGeo, ventralMat);
  belly.position.set(0, -0.07, 0.06);
  belly.scale.set(1.15, 0.45, 1);
  group.add(belly);

  // Two cephalic lobes
  const lobeGeo = new THREE.CapsuleGeometry(0.06, 0.34, 4, 8);
  lobeGeo.rotateX(Math.PI / 2);
  const leftLobe = new THREE.Mesh(lobeGeo, ventralMat);
  leftLobe.position.set(-0.26, -0.02, 1.05);
  leftLobe.rotation.y = 0.25;
  const rightLobe = new THREE.Mesh(lobeGeo, ventralMat);
  rightLobe.position.set(0.26, -0.02, 1.05);
  rightLobe.rotation.y = -0.25;
  group.add(leftLobe, rightLobe);

  // Slender whip tail
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, -0.85),
    new THREE.Vector3(0.05, -0.04, -1.7),
    new THREE.Vector3(-0.04, 0.03, -2.5),
  ]);
  const tailGeo = new THREE.TubeGeometry(tailCurve, 16, 0.035, 6, false);
  const tail = new THREE.Mesh(tailGeo, dorsalMat);
  group.add(tail);

  return group;
}

function buildCompositeWhale(): THREE.Group {
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x0a344c,
    roughness: 0.45,
    metalness: 0.1,
  });

  const ridgeMat = new THREE.MeshStandardMaterial({
    color: 0x165370,
    roughness: 0.72,
    metalness: 0.04,
  });

  // Streamlined lathe body
  const points: THREE.Vector2[] = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const r = Math.sin(t * Math.PI) * (1 - t * 0.35) * 0.95;
    points.push(new THREE.Vector2(Math.max(r, 0.02), (0.5 - t) * 8.0));
  }
  const torsoGeo = new THREE.LatheGeometry(points, 18);
  torsoGeo.rotateX(Math.PI / 2);
  const torso = new THREE.Mesh(torsoGeo, bodyMat);
  torso.scale.set(0.95, 0.88, 1);
  group.add(torso);

  // Pectoral fins
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.quadraticCurveTo(0.9, -0.3, 1.9, -1.1);
  finShape.quadraticCurveTo(0.8, -1.0, 0, -0.45);
  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  finGeo.rotateX(Math.PI / 2);

  const leftFin = new THREE.Mesh(finGeo, ridgeMat);
  leftFin.position.set(-0.55, -0.2, 1.1);
  leftFin.rotation.z = -0.2;
  leftFin.scale.x = -1;

  const rightFin = new THREE.Mesh(finGeo, ridgeMat);
  rightFin.position.set(0.55, -0.2, 1.1);
  rightFin.rotation.z = 0.2;
  group.add(leftFin, rightFin);

  // Dorsal fin
  const dorsalShape = new THREE.Shape();
  dorsalShape.moveTo(0, 0);
  dorsalShape.quadraticCurveTo(-0.3, 0.45, -0.65, 0.52);
  dorsalShape.quadraticCurveTo(-0.4, 0.1, -0.5, 0);
  const dorsalGeo = new THREE.ExtrudeGeometry(dorsalShape, { depth: 0.06, bevelEnabled: false });
  dorsalGeo.rotateY(Math.PI / 2);
  const dorsal = new THREE.Mesh(dorsalGeo, ridgeMat);
  dorsal.position.set(-0.03, 0.55, -1.5);
  group.add(dorsal);

  // Horizontal tail flukes
  const flukeShape = new THREE.Shape();
  flukeShape.moveTo(0, 0);
  flukeShape.quadraticCurveTo(0.85, -0.15, 1.35, -0.55);
  flukeShape.quadraticCurveTo(0.55, -0.45, 0, -0.35);
  flukeShape.quadraticCurveTo(-0.55, -0.45, -1.35, -0.55);
  flukeShape.quadraticCurveTo(-0.85, -0.15, 0, 0);
  const flukeGeo = new THREE.ExtrudeGeometry(flukeShape, { depth: 0.07, bevelEnabled: false });
  flukeGeo.rotateX(Math.PI / 2);
  const fluke = new THREE.Mesh(flukeGeo, ridgeMat);
  fluke.position.set(0, 0.02, -3.9);
  group.add(fluke);

  return group;
}

export function OceanCanvas({ activeZoneId, className = '' }: OceanCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeZoneRef = useRef<DepthZoneId>(activeZoneId);

  useEffect(() => {
    activeZoneRef.current = activeZoneId;
  }, [activeZoneId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareGl();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const initialZone = OCEAN_ZONES.find((z) => z.id === activeZoneRef.current) || OCEAN_ZONES[0];
    scene.background = new THREE.Color(initialZone.fogColorHex);
    scene.fog = new THREE.FogExp2(initialZone.fogColorHex, 0.032);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 120);
    camera.position.set(0, 0.6, 12);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Lighting rig
    const hemiLight = new THREE.HemisphereLight(0x48d6e8, 0x031522, 1.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xbbeeff, 1.6);
    keyLight.position.set(4, 18, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x48d6e8, 0.85);
    rimLight.position.set(-10, -4, -8);
    scene.add(rimLight);

    // Volumetric light rays
    const rayGroup = new THREE.Group();
    const rayGeos: THREE.BufferGeometry[] = [];
    const rayMats: THREE.MeshBasicMaterial[] = [];

    for (let i = 0; i < 6; i++) {
      const rayGeo = new THREE.CylinderGeometry(0.4 + i * 0.12, 2.8 + i * 0.3, 28, 12, 1, true);
      const rayMat = new THREE.MeshBasicMaterial({
        color: 0x6ae6f5,
        transparent: true,
        opacity: 0.06,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const rayMesh = new THREE.Mesh(rayGeo, rayMat);
      rayMesh.position.set((i - 2.5) * 4.8, 7.5, -6 - (i % 3) * 3.5);
      rayMesh.rotation.z = (i - 2.5) * 0.06;
      rayGroup.add(rayMesh);
      rayGeos.push(rayGeo);
      rayMats.push(rayMat);
    }
    scene.add(rayGroup);

    // Instanced marine snow / bioluminescent plankton
    const particleCount = 180;
    const particleGeo = new THREE.SphereGeometry(0.035, 6, 6);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0x8be9f7,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    particles.frustumCulled = false;

    const particleSeeds = new Float32Array(particleCount * 4);
    for (let i = 0; i < particleCount; i++) {
      particleSeeds[i * 4] = (Math.random() - 0.5) * 34;
      particleSeeds[i * 4 + 1] = (Math.random() - 0.5) * 20;
      particleSeeds[i * 4 + 2] = (Math.random() - 0.5) * 22 - 4;
      particleSeeds[i * 4 + 3] = 0.5 + Math.random() * 1.4;
      _dummy.position.set(particleSeeds[i * 4], particleSeeds[i * 4 + 1], particleSeeds[i * 4 + 2]);
      _dummy.scale.setScalar(particleSeeds[i * 4 + 3]);
      _dummy.updateMatrix();
      particles.setMatrixAt(i, _dummy.matrix);
    }
    particles.instanceMatrix.needsUpdate = true;
    particles.computeBoundingSphere();
    scene.add(particles);

    // Instanced rising bubbles
    const bubbleCount = 65;
    const bubbleGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const bubbleMat = new THREE.MeshStandardMaterial({
      color: 0xdff8fc,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.42,
    });
    const bubbles = new THREE.InstancedMesh(bubbleGeo, bubbleMat, bubbleCount);
    bubbles.frustumCulled = false;

    const bubbleSeeds = new Float32Array(bubbleCount * 4);
    for (let i = 0; i < bubbleCount; i++) {
      bubbleSeeds[i * 4] = (Math.random() - 0.5) * 28;
      bubbleSeeds[i * 4 + 1] = (Math.random() - 0.5) * 20;
      bubbleSeeds[i * 4 + 2] = (Math.random() - 0.5) * 14 - 2;
      bubbleSeeds[i * 4 + 3] = 0.4 + Math.random() * 1.2;
    }
    scene.add(bubbles);

    // Composite 3D marine subjects
    const manta = buildCompositeManta();
    manta.position.set(-7, 1.4, -7);
    manta.scale.setScalar(0.85);
    scene.add(manta);

    const whale = buildCompositeWhale();
    whale.position.set(8, -1.8, -18);
    whale.scale.setScalar(1.1);
    scene.add(whale);

    // Instanced small pelagic fish school
    const fishCount = 32;
    const fishGeo = new THREE.ConeGeometry(0.08, 0.36, 6);
    fishGeo.rotateX(Math.PI / 2);
    const fishMat = new THREE.MeshStandardMaterial({
      color: 0x67cee0,
      roughness: 0.35,
      metalness: 0.35,
    });
    const fishSchool = new THREE.InstancedMesh(fishGeo, fishMat, fishCount);
    fishSchool.frustumCulled = false;
    const fishSeeds = new Float32Array(fishCount * 3);
    for (let i = 0; i < fishCount; i++) {
      fishSeeds[i * 3] = (Math.random() - 0.5) * 5;
      fishSeeds[i * 3 + 1] = (Math.random() - 0.5) * 2.5;
      fishSeeds[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    scene.add(fishSchool);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let currentRayStrength = initialZone.rayOpacity;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed || contextLost) return;

      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      const zone = OCEAN_ZONES.find((z) => z.id === activeZoneRef.current) || OCEAN_ZONES[0];
      _colorTarget.setHex(zone.fogColorHex);

      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(_colorTarget, 1 - Math.exp(-3.2 * delta));
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(_colorTarget, 1 - Math.exp(-3.2 * delta));
        const targetDensity = zone.id === 'hadal' || zone.id === 'abyssal' ? 0.048 : 0.03;
        scene.fog.density = THREE.MathUtils.damp(scene.fog.density, targetDensity, 2.5, delta);
      }

      currentRayStrength = THREE.MathUtils.damp(currentRayStrength, zone.rayOpacity, 3.0, delta);
      const targetKeyIntensity = zone.id === 'sunlit' ? 1.7 : zone.id === 'twilight' ? 0.85 : 0.25;
      keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, targetKeyIntensity, 3.0, delta);

      for (let i = 0; i < rayMats.length; i++) {
        rayMats[i].opacity = currentRayStrength * (0.14 + Math.sin(elapsed * 0.4 + i) * 0.035);
      }

      if (!prefersReducedMotion) {
        // Gentle camera parallax
        camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerX * 0.85, 2.2, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.6 - pointerY * 0.45, 2.2, delta);
        camera.lookAt(0, 0, -8);

        // Animate marine snow
        for (let i = 0; i < particleCount; i++) {
          const px = particleSeeds[i * 4] + Math.sin(elapsed * 0.25 + i) * 0.35;
          let py = particleSeeds[i * 4 + 1] - elapsed * 0.12 * particleSeeds[i * 4 + 3];
          py = ((((py + 10) % 20) + 20) % 20) - 10;
          _dummy.position.set(px, py, particleSeeds[i * 4 + 2]);
          _dummy.scale.setScalar(particleSeeds[i * 4 + 3]);
          _dummy.updateMatrix();
          particles.setMatrixAt(i, _dummy.matrix);
        }
        particles.instanceMatrix.needsUpdate = true;

        // Animate rising bubbles
        for (let i = 0; i < bubbleCount; i++) {
          const bx = bubbleSeeds[i * 4] + Math.sin(elapsed * 0.9 + i * 0.7) * 0.25;
          let by = bubbleSeeds[i * 4 + 1] + elapsed * 0.55 * bubbleSeeds[i * 4 + 3];
          by = ((((by + 10) % 20) + 20) % 20) - 10;
          _dummy.position.set(bx, by, bubbleSeeds[i * 4 + 2]);
          _dummy.scale.setScalar(bubbleSeeds[i * 4 + 3]);
          _dummy.updateMatrix();
          bubbles.setMatrixAt(i, _dummy.matrix);
        }
        bubbles.instanceMatrix.needsUpdate = true;

        // Glide Manta Ray along curved path
        const mantaPhase = elapsed * 0.16;
        _vec3.set(
          Math.sin(mantaPhase) * 8.5,
          1.2 + Math.sin(mantaPhase * 2) * 0.7,
          -8 + Math.cos(mantaPhase) * 4.5
        );
        manta.position.copy(_vec3);
        manta.rotation.y = Math.atan2(
          Math.cos(mantaPhase) * 8.5,
          -Math.sin(mantaPhase) * 4.5
        );
        manta.rotation.z = Math.sin(elapsed * 1.4) * 0.08;

        // Distant Whale glide
        const whaleX = (((elapsed * 0.75) % 44) - 22);
        whale.position.set(whaleX, -1.6 + Math.sin(elapsed * 0.35) * 0.5, -19);
        whale.rotation.y = Math.PI / 2;
        whale.rotation.z = Math.sin(elapsed * 0.7) * 0.04;

        // Pelagic fish school
        const schoolCenterX = Math.cos(elapsed * 0.24) * 7.5;
        const schoolCenterZ = -10 + Math.sin(elapsed * 0.24) * 4.0;
        const schoolDir = Math.atan2(-Math.sin(elapsed * 0.24) * 7.5, Math.cos(elapsed * 0.24) * 4.0);
        for (let i = 0; i < fishCount; i++) {
          _dummy.position.set(
            schoolCenterX + fishSeeds[i * 3] + Math.sin(elapsed * 1.8 + i) * 0.2,
            0.3 + fishSeeds[i * 3 + 1] + Math.cos(elapsed * 1.4 + i) * 0.15,
            schoolCenterZ + fishSeeds[i * 3 + 2]
          );
          _dummy.rotation.set(0, schoolDir, 0);
          _dummy.scale.setScalar(0.9 + (i % 3) * 0.15);
          _dummy.updateMatrix();
          fishSchool.setMatrixAt(i, _dummy.matrix);
        }
        fishSchool.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      rayGeos.forEach((g) => g.dispose());
      rayMats.forEach((m) => m.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      bubbleGeo.dispose();
      bubbleMat.dispose();
      fishGeo.dispose();
      fishMat.dispose();
      envRT.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
}

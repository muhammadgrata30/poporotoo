import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#050505');

  const keyGeo = new THREE.PlaneGeometry(14, 6);
  const keyMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(3.5, 3.35, 3.15),
    side: THREE.DoubleSide,
  });
  const keyPanel = new THREE.Mesh(keyGeo, keyMat);
  keyPanel.position.set(4, 7, 5);
  keyPanel.lookAt(0, 0, 0);
  envScene.add(keyPanel);

  const rimGeo = new THREE.PlaneGeometry(3, 16);
  const rimMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(2.7, 2.85, 3.15),
    side: THREE.DoubleSide,
  });
  const rimPanel = new THREE.Mesh(rimGeo, rimMat);
  rimPanel.position.set(-8, 2, 3);
  rimPanel.lookAt(0, 0, 0);
  envScene.add(rimPanel);

  const bounceGeo = new THREE.PlaneGeometry(16, 4);
  const bounceMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.45, 1.25, 1.02),
    side: THREE.DoubleSide,
  });
  const bouncePanel = new THREE.Mesh(bounceGeo, bounceMat);
  bouncePanel.position.set(2, -7, 4);
  bouncePanel.lookAt(0, 0, 0);
  envScene.add(bouncePanel);

  const specGeo = new THREE.PlaneGeometry(2.2, 12);
  const specMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(4.3, 4.15, 3.95),
    side: THREE.DoubleSide,
  });
  const specPanel = new THREE.Mesh(specGeo, specMat);
  specPanel.position.set(7, 1, -6);
  specPanel.lookAt(0, 0, 0);
  envScene.add(specPanel);

  const envRT = pmrem.fromScene(envScene, 0.03);

  keyGeo.dispose();
  keyMat.dispose();
  rimGeo.dispose();
  rimMat.dispose();
  bounceGeo.dispose();
  bounceMat.dispose();
  specGeo.dispose();
  specMat.dispose();
  pmrem.dispose();

  return envRT;
}

function createLiquidRibbonGeometry(points, segments = 360, radius = 0.4, radialSegments = 56) {
  const curve = new THREE.CatmullRomCurve3(points, true, 'catmullrom', 0.55);
  const geo = new THREE.TubeGeometry(curve, segments, radius, radialSegments, true);

  const pos = geo.attributes.position;
  const ringVerts = radialSegments + 1;

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const center = curve.getPointAt(t % 1);
    const swell =
      0.58 +
      0.42 * Math.sin(t * Math.PI * 4.0 + 0.6) +
      0.22 * Math.cos(t * Math.PI * 6.0 - 0.8);

    for (let j = 0; j < ringVerts; j += 1) {
      const idx = i * ringVerts + j;
      const vx = pos.getX(idx) - center.x;
      const vy = pos.getY(idx) - center.y;
      const vz = pos.getZ(idx) - center.z;
      const angle = (j / radialSegments) * Math.PI * 2;
      const ribbonWarp = 1.0 + 0.34 * Math.cos(angle * 2.0 + t * Math.PI * 4.0);
      pos.setXYZ(
        idx,
        center.x + vx * swell * ribbonWarp,
        center.y + vy * swell * (2.0 - ribbonWarp) * 0.88,
        center.z + vz * swell
      );
    }
  }

  geo.computeVertexNormals();
  return geo;
}

function attachLiquidShader(material, uniforms, speedFactor = 1.0, ampFactor = 1.0) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uMouse = uniforms.uMouse;
    shader.uniforms.uSpread = uniforms.uSpread;
    shader.uniforms.uCalm = uniforms.uCalm;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
       uniform float uTime;
       uniform vec2 uMouse;
       uniform float uSpread;
       uniform float uCalm;

       vec3 liquidDisplace(vec3 p, float t) {
         float s = ${speedFactor.toFixed(2)};
         float a = ${ampFactor.toFixed(2)} * mix(1.0, 0.42, clamp(uCalm, 0.0, 1.0));
         float ang = atan(p.y, p.x);
         // Smooth radial expansion as sculpture transitions to encircle About portrait
         vec2 radialDir = length(p.xy) > 0.001 ? normalize(p.xy) : vec2(0.0);
         vec3 baseP = vec3(p.xy + radialDir * (uSpread * 0.42), p.z);

         // Traveling orbital liquid flow along the ribbon
         float flow = sin(ang * 3.0 - t * 1.15 * s) * 0.11 * a;
         float w1 = sin(baseP.x * 1.35 + t * 0.85 * s + baseP.y * 0.75) * 0.11 * a;
         float w2 = cos(baseP.y * 1.55 - t * 0.72 * s + baseP.z * 0.95) * 0.11 * a;
         float w3 = sin((baseP.z + baseP.x) * 1.85 + t * 1.05 * s) * 0.07 * a;
         float ripple = sin(length(baseP.xy - uMouse * 1.5) * 2.2 - t * 1.3) * 0.038 * a;

         return baseP + vec3(w1 + flow * radialDir.x + ripple, w2 + flow * radialDir.y, w3 - ripple * 0.5);
       }`
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      `#include <beginnormal_vertex>
       float eps = 0.035;
       vec3 p0 = liquidDisplace(position, uTime);
       vec3 px = liquidDisplace(position + vec3(eps, 0.0, 0.0), uTime) - p0;
       vec3 py = liquidDisplace(position + vec3(0.0, eps, 0.0), uTime) - p0;
       vec3 pz = liquidDisplace(position + vec3(0.0, 0.0, eps), uTime) - p0;
       vec3 nShift = vec3(
         dot(objectNormal, vec3(1.0, -px.y / eps, -px.z / eps)),
         dot(objectNormal, vec3(-py.x / eps, 1.0, -py.z / eps)),
         dot(objectNormal, vec3(-pz.x / eps, -pz.y / eps, 1.0))
       );
       objectNormal = normalize(mix(objectNormal, nShift, 0.65));`
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       transformed = liquidDisplace(transformed, uTime);`
    );
  };
  material.needsUpdate = true;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function HeroLiquidChrome({ bridgeMode = null, compact = false }) {
  const containerRef = useRef(null);
  const [webglSupported] = useState(() => Boolean(window.WebGLRenderingContext));

  useEffect(() => {
    if (!webglSupported) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(compact ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      50
    );
    camera.position.set(0, 0, 7.6);

    const envRT = createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const ambientLight = new THREE.AmbientLight('#dcd6cb', 0.36);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#fff6ea', 2.45);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#cfd9e8', 3.3, 22);
    rimLight.position.set(-4, -2, 4);
    scene.add(rimLight);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uSpread: { value: 0 },
      uCalm: { value: 0 },
    };

    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(2.05, 0.24, 0);
    sculptureGroup.rotation.z = -0.34;
    scene.add(sculptureGroup);

    const primaryPoints = [
      new THREE.Vector3(-1.35, -2.15, 0.35),
      new THREE.Vector3(-0.35, -1.05, 0.95),
      new THREE.Vector3(0.95, -0.45, 0.25),
      new THREE.Vector3(1.55, 0.95, -0.35),
      new THREE.Vector3(0.45, 2.05, 0.65),
      new THREE.Vector3(-0.75, 1.35, -0.85),
      new THREE.Vector3(-0.15, 0.15, -1.05),
      new THREE.Vector3(-1.45, -0.95, -0.45),
    ];

    const primaryGeo = createLiquidRibbonGeometry(
      primaryPoints,
      compact ? 140 : 360,
      0.38,
      compact ? 26 : 56
    );
    const primaryMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#eae6de'),
      metalness: 1.0,
      roughness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.025,
      envMapIntensity: 2.2,
      iridescence: 0.2,
      iridescenceIOR: 1.36,
    });
    attachLiquidShader(primaryMat, uniforms, 1.0, 1.0);
    const primaryMesh = new THREE.Mesh(primaryGeo, primaryMat);
    sculptureGroup.add(primaryMesh);

    const secondaryPoints = [
      new THREE.Vector3(-0.9, -1.5, -0.4),
      new THREE.Vector3(0.35, -1.65, 0.65),
      new THREE.Vector3(1.35, -0.15, 0.8),
      new THREE.Vector3(0.65, 1.45, -0.35),
      new THREE.Vector3(-0.55, 1.65, 0.45),
      new THREE.Vector3(-1.1, 0.25, -0.7),
    ];
    const secondaryGeo = createLiquidRibbonGeometry(
      secondaryPoints,
      compact ? 110 : 260,
      0.2,
      compact ? 22 : 42
    );
    const secondaryMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f5f1ea'),
      metalness: 1.0,
      roughness: 0.028,
      clearcoat: 1.0,
      clearcoatRoughness: 0.018,
      envMapIntensity: 2.35,
    });
    attachLiquidShader(secondaryMat, uniforms, 1.24, 0.88);
    const secondaryMesh = new THREE.Mesh(secondaryGeo, secondaryMat);
    sculptureGroup.add(secondaryMesh);

    let entranceProgress = prefersReducedMotion ? 1 : 0;
    const targetMouse = new THREE.Vector2(0, 0);
    const smoothMouse = new THREE.Vector2(0, 0);
    let smoothProgress = 0;
    let smoothBridgeProgress = 0;
    let smoothPinOrbit = 0;
    let smoothExit = 0;

    const onPointerMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const updateResponsivePlacement = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    updateResponsivePlacement();
    window.addEventListener('resize', updateResponsivePlacement);

    const clock = new THREE.Clock();
    let rafId;

    const animate = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Frame-rate independent exponential smoothing synced gracefully with Lenis inertia
      const damp = 1 - Math.exp(-dt * 4.2);
      const mouseDamp = 1 - Math.exp(-dt * 3.4);

      const aboutStage = document.querySelector('.about-hero-stage');
      const bridgeStage = document.querySelector('.hero-bridge-stage');
      let targetProgress = 0;
      let targetBridgeProgress = 0;
      let targetPinOrbit = 0;
      let targetExit = 0;

      if (bridgeStage && bridgeMode) {
        const bRect = bridgeStage.getBoundingClientRect();
        const bSpacer = bridgeStage.parentElement?.classList.contains('pin-spacer')
          ? bridgeStage.parentElement
          : null;
        const bStartTop = bSpacer ? bSpacer.getBoundingClientRect().top : bRect.top;
        const heroToBridgeDist = Math.max(1, window.scrollY + bStartTop);
        targetProgress = Math.max(0, Math.min(1, window.scrollY / heroToBridgeDist));

        if (bSpacer) {
          const bSpacerRect = bSpacer.getBoundingClientRect();
          const bSpan = Math.max(1, bSpacerRect.height - bRect.height);
          targetBridgeProgress = Math.max(0, Math.min(1, -bSpacerRect.top / bSpan));
        }

        if (aboutStage) {
          const aRect = aboutStage.getBoundingClientRect();
          const vh = Math.max(1, window.innerHeight);
          const aSpacer = aboutStage.parentElement?.classList.contains('pin-spacer')
            ? aboutStage.parentElement
            : null;
          if (aSpacer) {
            const sRect = aSpacer.getBoundingClientRect();
            const pinScrollSpan = Math.max(1, sRect.height - aRect.height);
            targetPinOrbit = Math.max(0, Math.min(1, -sRect.top / pinScrollSpan));
          }
          const pastAbout = -aRect.bottom + vh * 0.45;
          targetExit = Math.max(0, Math.min(1, pastAbout / (vh * 0.5)));
        }
      } else if (aboutStage) {
        const rect = aboutStage.getBoundingClientRect();
        const vh = Math.max(1, window.innerHeight);
        // Check if wrapped in GSAP pin-spacer
        const spacer = aboutStage.parentElement?.classList.contains('pin-spacer')
          ? aboutStage.parentElement
          : null;
        const pinStartTop = spacer ? spacer.getBoundingClientRect().top : rect.top;
        const heroToAboutDist = Math.max(1, window.scrollY + pinStartTop);

        targetProgress = Math.max(0, Math.min(1, window.scrollY / heroToAboutDist));

        if (spacer) {
          const sRect = spacer.getBoundingClientRect();
          const pinScrollSpan = Math.max(1, sRect.height - rect.height);
          // 0..1 while #about is pinned in the viewport
          targetPinOrbit = Math.max(0, Math.min(1, -sRect.top / pinScrollSpan));
        }

        // Only exit & fade out after the pinned hold releases and #about scrolls above viewport
        const pastAbout = -rect.bottom + vh * 0.45;
        targetExit = Math.max(0, Math.min(1, pastAbout / (vh * 0.5)));
      }

      smoothProgress += (targetProgress - smoothProgress) * damp;
      smoothBridgeProgress += (targetBridgeProgress - smoothBridgeProgress) * damp;
      smoothPinOrbit += (targetPinOrbit - smoothPinOrbit) * damp;
      smoothExit += (targetExit - smoothExit) * damp;

      const eased = easeInOutCubic(smoothProgress);
      const bridgeEased = easeInOutCubic(smoothBridgeProgress);
      const bridgeBell = Math.sin(smoothBridgeProgress * Math.PI);

      if (!prefersReducedMotion) {
        uniforms.uTime.value =
          elapsed + smoothProgress * 1.15 + smoothBridgeProgress * 1.4 + smoothPinOrbit * 0.85;
        entranceProgress = Math.min(1, entranceProgress + dt * 0.62);
      }

      // Bridge Mode 3D Metamorphosis
      let spreadVal = eased;
      let calmVal = 0;
      let camZ = 7.6;
      let camFov = 38;
      let scaleBoost = 0;
      let torsionY = 0;
      let torsionZ = 0;
      let dropY = 0;

      if (bridgeMode === '1') {
        // Option 01 — The Horizon Eclipse: close-up squeeze + full 180deg torsion + radial halo release
        spreadVal = eased * 0.35 + bridgeEased * 0.72;
        camZ = 7.6 - bridgeBell * 1.45;
        scaleBoost = bridgeBell * 0.16;
        torsionY = bridgeEased * Math.PI;
        torsionZ = bridgeBell * 0.42;
      } else if (bridgeMode === '2') {
        // Option 02 — Orbital Gravity Chamber: camera dollies into the expanding liquid vortex
        spreadVal = eased * 0.25 + bridgeEased * 0.95 + bridgeBell * 0.28;
        camZ = 7.6 - bridgeBell * 2.55;
        camFov = 38 + bridgeBell * 7;
        scaleBoost = bridgeBell * 0.45;
        torsionY = bridgeEased * 2.4;
        torsionZ = -bridgeBell * 0.55;
      } else if (bridgeMode === '3') {
        // Option 03 — Crystallization & Phase Shift: waves calm down into poised symmetrical ring
        spreadVal = eased * 0.3 + bridgeEased * 0.78;
        calmVal = bridgeEased * 0.9;
        camZ = 7.6 - bridgeBell * 0.8;
        dropY = -bridgeBell * 0.12;
        torsionY = bridgeEased * 1.25;
      }

      uniforms.uSpread.value = spreadVal;
      uniforms.uCalm.value = calmVal;

      if (Math.abs(camera.position.z - camZ) > 0.002) {
        camera.position.z = camZ;
      }
      if (Math.abs(camera.fov - camFov) > 0.02) {
        camera.fov = camFov;
        camera.updateProjectionMatrix();
      }

      smoothMouse.lerp(targetMouse, mouseDamp);
      uniforms.uMouse.value.copy(smoothMouse);

      const isMobile = container.clientWidth < 900;
      const easeOut = 1 - Math.pow(1 - entranceProgress, 3);

      // Pose A (Hero): upper-right diagonal; Mid (Bridge): centered dive; Pose B (About): right-aligned behind portrait
      const startX = isMobile ? 0.35 : 2.05;
      const bridgeCenterX = 0.0;
      const endX = isMobile ? 0.0 : 1.56;
      const startY = isMobile ? -0.35 : 0.24;
      const endY = isMobile ? -0.05 : 0.1;
      const startZ = isMobile ? -0.5 : 0.0;
      const endZ = -0.55;
      const startScale = isMobile ? 0.84 : 1.04;
      const endScale = isMobile ? 0.98 : 1.38;
      const startRotZ = -0.34;
      const endRotZ = -0.12;

      const bridgeHalfIn = bridgeMode ? Math.min(1, bridgeEased * 2) : 1;
      const bridgeHalfOut = bridgeMode ? Math.max(0, (bridgeEased - 0.5) * 2) : eased;
      const preBridgeX = THREE.MathUtils.lerp(
        startX,
        bridgeCenterX,
        easeInOutCubic(eased * 0.55 + bridgeHalfIn * 0.45)
      );
      const curX = THREE.MathUtils.lerp(preBridgeX, endX, easeInOutCubic(bridgeHalfOut));
      const curY =
        THREE.MathUtils.lerp(startY, endY, eased) +
        dropY +
        (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.55) * 0.07) +
        smoothExit * 3.8;
      const curZ = THREE.MathUtils.lerp(startZ, endZ, eased);
      const curScale = THREE.MathUtils.lerp(startScale, endScale, eased) + scaleBoost;

      sculptureGroup.position.set(curX, curY, curZ);
      sculptureGroup.scale.setScalar(curScale * (0.86 + 0.14 * easeOut));

      // Smooth flowing continuous rotation + gentle orbit while pinned in About
      const idleRotY = prefersReducedMotion ? 0.25 : elapsed * 0.15;
      const idleRotX = prefersReducedMotion ? 0.1 : Math.sin(elapsed * 0.32) * 0.1;
      sculptureGroup.rotation.y =
        idleRotY + smoothMouse.x * 0.34 + eased * 1.1 + torsionY + smoothPinOrbit * 0.65;
      sculptureGroup.rotation.x = idleRotX - smoothMouse.y * 0.2 - eased * 0.14;
      sculptureGroup.rotation.z =
        THREE.MathUtils.lerp(startRotZ, endRotZ, eased) +
        torsionZ +
        (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.24) * 0.05) +
        smoothPinOrbit * 0.18;

      secondaryMesh.rotation.z = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.28) * 0.18;
      secondaryMesh.rotation.y = prefersReducedMotion ? 0 : -elapsed * 0.08;

      rimLight.position.x = -4 + smoothMouse.x * 2.5 + Math.sin(elapsed * 0.4) * 0.8;
      rimLight.position.y = -2 + smoothMouse.y * 2.0;

      container.style.opacity = String(Math.max(0, 1 - smoothExit));

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', updateResponsivePlacement);
      primaryGeo.dispose();
      primaryMat.dispose();
      secondaryGeo.dispose();
      secondaryMat.dispose();
      envRT.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported, bridgeMode, compact]);

  if (!webglSupported) {
    return (
      <div className="hero-webgl-fallback" aria-hidden="true">
        <div className="fallback-orb" />
      </div>
    );
  }

  return <div ref={containerRef} className="hero-liquid-canvas" aria-hidden="true" />;
}

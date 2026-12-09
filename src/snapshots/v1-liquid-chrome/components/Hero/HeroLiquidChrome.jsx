import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#050505');

  // Primary warm ivory overhead softbox (gives champagne-silver chrome highlights)
  const keyGeo = new THREE.PlaneGeometry(14, 6);
  const keyMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 3.05, 2.85), side: THREE.DoubleSide });
  const keyPanel = new THREE.Mesh(keyGeo, keyMat);
  keyPanel.position.set(4, 7, 5);
  keyPanel.lookAt(0, 0, 0);
  envScene.add(keyPanel);

  // Cool crisp silver rim strip on left
  const rimGeo = new THREE.PlaneGeometry(3, 16);
  const rimMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.55, 2.8), side: THREE.DoubleSide });
  const rimPanel = new THREE.Mesh(rimGeo, rimMat);
  rimPanel.position.set(-8, 2, 3);
  rimPanel.lookAt(0, 0, 0);
  envScene.add(rimPanel);

  // Warm bronze/champagne lower bounce strip
  const bounceGeo = new THREE.PlaneGeometry(16, 4);
  const bounceMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.15, 0.92), side: THREE.DoubleSide });
  const bouncePanel = new THREE.Mesh(bounceGeo, bounceMat);
  bouncePanel.position.set(2, -7, 4);
  bouncePanel.lookAt(0, 0, 0);
  envScene.add(bouncePanel);

  // Sharp specular accent bar behind-right
  const specGeo = new THREE.PlaneGeometry(2.2, 12);
  const specMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4.0, 3.9, 3.7), side: THREE.DoubleSide });
  const specPanel = new THREE.Mesh(specGeo, specMat);
  specPanel.position.set(7, 1, -6);
  specPanel.lookAt(0, 0, 0);
  envScene.add(specPanel);

  const envRT = pmrem.fromScene(envScene, 0.035);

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

function createLiquidRibbonGeometry(points, segments = 320, radius = 0.42, radialSegments = 52) {
  const curve = new THREE.CatmullRomCurve3(points, true, 'catmullrom', 0.55);
  const geo = new THREE.TubeGeometry(curve, segments, radius, radialSegments, true);

  // Sculpt variable organic thickness along the spline so it tapers like liquid mercury
  const pos = geo.attributes.position;
  const ringVerts = radialSegments + 1;

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const center = curve.getPointAt(t % 1);
    // Asymmetric organic taper + swell lobes
    const swell =
      0.58 +
      0.46 * Math.sin(t * Math.PI * 4.0 + 0.6) +
      0.24 * Math.cos(t * Math.PI * 6.0 - 0.8);

    for (let j = 0; j < ringVerts; j += 1) {
      const idx = i * ringVerts + j;
      const vx = pos.getX(idx) - center.x;
      const vy = pos.getY(idx) - center.y;
      const vz = pos.getZ(idx) - center.z;
      // Slightly flatten one axis for a ribbon-like chrome fold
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

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
       uniform float uTime;
       uniform vec2 uMouse;

       vec3 liquidDisplace(vec3 p, float t) {
         float s = ${speedFactor.toFixed(2)};
         float a = ${ampFactor.toFixed(2)};
         float w1 = sin(p.x * 1.45 + t * 0.95 * s + p.y * 0.8) * 0.14 * a;
         float w2 = cos(p.y * 1.75 - t * 0.78 * s + p.z * 1.1) * 0.13 * a;
         float w3 = sin((p.z + p.x) * 2.1 + t * 1.15 * s) * 0.08 * a;
         float ripple = sin(length(p.xy - uMouse * 1.6) * 2.4 - t * 1.4) * 0.045 * a;
         return p + vec3(w1 + ripple, w2, w3 - ripple * 0.6);
       }`
    );

    // Perturb both position and normal via finite differences so chrome reflections flow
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

export default function HeroLiquidChrome() {
  const containerRef = useRef(null);
  const [webglSupported] = useState(() => {
    try {
      const testCanvas = document.createElement('canvas');
      return Boolean(
        window.WebGLRenderingContext &&
          (testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'))
      );
    } catch {
      return false;
    }
  });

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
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

    // Subtle moving lights to complement environment reflections
    const ambientLight = new THREE.AmbientLight('#dcd6cb', 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#fff6ea', 2.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#cfd9e8', 3.2, 20);
    rimLight.position.set(-4, -2, 4);
    scene.add(rimLight);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    const sculptureGroup = new THREE.Group();
    // Larger sculpture angled diagonally toward upper-right quadrant
    sculptureGroup.position.set(2.1, 0.46, 0);
    sculptureGroup.rotation.z = -0.34;
    scene.add(sculptureGroup);

    // Primary sweeping liquid chrome ribbon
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

    const primaryGeo = createLiquidRibbonGeometry(primaryPoints, 320, 0.42, 52);
    const primaryMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#e8e4dc'),
      metalness: 1.0,
      roughness: 0.045,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 2.15,
      iridescence: 0.18,
      iridescenceIOR: 1.35,
    });
    attachLiquidShader(primaryMat, uniforms, 1.0, 1.0);
    const primaryMesh = new THREE.Mesh(primaryGeo, primaryMat);
    sculptureGroup.add(primaryMesh);

    // Secondary interwoven liquid chrome tendril moving at offset phase
    const secondaryPoints = [
      new THREE.Vector3(-0.9, -1.5, -0.4),
      new THREE.Vector3(0.35, -1.65, 0.65),
      new THREE.Vector3(1.35, -0.15, 0.8),
      new THREE.Vector3(0.65, 1.45, -0.35),
      new THREE.Vector3(-0.55, 1.65, 0.45),
      new THREE.Vector3(-1.1, 0.25, -0.7),
    ];
    const secondaryGeo = createLiquidRibbonGeometry(secondaryPoints, 240, 0.22, 40);
    const secondaryMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f4f0e8'),
      metalness: 1.0,
      roughness: 0.03,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 2.3,
    });
    attachLiquidShader(secondaryMat, uniforms, 1.28, 0.85);
    const secondaryMesh = new THREE.Mesh(secondaryGeo, secondaryMat);
    sculptureGroup.add(secondaryMesh);

    // Entrance scale animation
    let entranceProgress = prefersReducedMotion ? 1 : 0;
    const targetMouse = new THREE.Vector2(0, 0);
    const smoothMouse = new THREE.Vector2(0, 0);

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

      if (w < 900) {
        sculptureGroup.position.set(0.35, -0.35, -0.5);
        sculptureGroup.scale.setScalar(0.84);
      } else {
        sculptureGroup.position.set(2.1, 0.46, 0);
        sculptureGroup.scale.setScalar(1.14);
      }
    };
    updateResponsivePlacement();
    window.addEventListener('resize', updateResponsivePlacement);

    const clock = new THREE.Clock();
    let rafId;

    const animate = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        uniforms.uTime.value = elapsed;
        entranceProgress = Math.min(1, entranceProgress + dt * 0.9);
      }

      smoothMouse.lerp(targetMouse, 0.045);
      uniforms.uMouse.value.copy(smoothMouse);

      const easeOut = 1 - Math.pow(1 - entranceProgress, 3);
      const baseScale = container.clientWidth < 900 ? 0.84 : 1.14;
      sculptureGroup.scale.setScalar(baseScale * (0.86 + 0.14 * easeOut));

      // Gentle autonomous floating + mouse-reactive diagonal angle
      const idleRotY = prefersReducedMotion ? 0.25 : elapsed * 0.14;
      const idleRotX = prefersReducedMotion ? 0.1 : Math.sin(elapsed * 0.35) * 0.12;
      sculptureGroup.rotation.y = idleRotY + smoothMouse.x * 0.4;
      sculptureGroup.rotation.x = idleRotX - smoothMouse.y * 0.26;
      sculptureGroup.rotation.z = -0.34 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.24) * 0.06);
      sculptureGroup.position.y =
        (container.clientWidth < 900 ? -0.35 : 0.46) +
        (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.6) * 0.1);

      // Secondary tendril counter-flows subtly
      secondaryMesh.rotation.z = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.28) * 0.18;
      secondaryMesh.rotation.y = prefersReducedMotion ? 0 : -elapsed * 0.06;

      // Dynamic light shift for alive reflections
      rimLight.position.x = -4 + smoothMouse.x * 2.5 + Math.sin(elapsed * 0.4) * 0.8;
      rimLight.position.y = -2 + smoothMouse.y * 2.0;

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
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported]);

  if (!webglSupported) {
    return (
      <div className="hero-webgl-fallback" aria-hidden="true">
        <div className="fallback-orb" />
      </div>
    );
  }

  return <div ref={containerRef} className="hero-liquid-canvas" aria-hidden="true" />;
}

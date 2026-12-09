import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createChromeStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#020203');

  const addPanel = (w, h, color, pos) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(...color),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
    return { geo, mat };
  };

  // High-contrast obsidian + razor white studio softboxes for liquid mercury specular contrast
  const disposables = [
    addPanel(18, 5.5, [7.5, 7.5, 7.8], [5.5, 6.2, 4.5]),
    addPanel(3.2, 18, [6.4, 6.6, 7.0], [-7.2, 2.5, 4.0]),
    addPanel(18, 3.6, [3.2, 3.25, 3.5], [1.5, -7.2, 3.5]),
    addPanel(2.6, 15, [8.2, 8.2, 8.5], [7.2, -0.5, -4.2]),
  ];

  const envRT = pmrem.fromScene(envScene, 0.025);
  disposables.forEach(({ geo, mat }) => {
    geo.dispose();
    mat.dispose();
  });
  pmrem.dispose();

  return envRT;
}

function createSculptedFlowTube(points, radius = 0.52, segments = 320, radialSegments = 52) {
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.62);
  const geo = new THREE.TubeGeometry(curve, segments, radius, radialSegments, false);
  const pos = geo.attributes.position;
  const ringVerts = radialSegments + 1;

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const center = curve.getPointAt(t);
    // Taper needle-sharp at bottom-left tip (t->0), voluptuous organic swell mid-crest, wide exit top-right
    const taper =
      Math.pow(Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.5), 1.35) *
      (0.55 + 0.68 * Math.sin(t * Math.PI * 1.85 + 0.35));

    for (let j = 0; j < ringVerts; j += 1) {
      const idx = i * ringVerts + j;
      const vx = pos.getX(idx) - center.x;
      const vy = pos.getY(idx) - center.y;
      const vz = pos.getZ(idx) - center.z;
      const ang = (j / radialSegments) * Math.PI * 2;
      const ribbonFlatten = 1.0 + 0.42 * Math.cos(ang * 2.0 + t * Math.PI * 3.0);
      pos.setXYZ(
        idx,
        center.x + vx * taper * ribbonFlatten,
        center.y + vy * taper * (1.85 - ribbonFlatten) * 0.85,
        center.z + vz * taper * 1.12
      );
    }
  }

  geo.computeVertexNormals();
  return geo;
}

export default function IntroChromeCanvas({ variant = 'flow', progressRef }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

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

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const aspect = (host.clientWidth || window.innerWidth) / Math.max(1, host.clientHeight || window.innerHeight);
    const camera = new THREE.PerspectiveCamera(36, aspect, 0.1, 60);
    camera.position.set(0, 0, 9.2);

    const envRT = createChromeStudioEnv(renderer);
    scene.environment = envRT.texture;

    const uniforms = {
      uTime: { value: 0 },
      uProg: { value: 0 },
    };

    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#25262b'),
      metalness: 1.0,
      roughness: 0.04,
      envMapIntensity: 2.75,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 1.0,
      ior: 2.35,
    });

    chromeMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.uTime;
      shader.uniforms.uProg = uniforms.uProg;

      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;
         uniform float uProg;`
      );
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float wave = sin(transformed.x * 1.15 - uTime * 1.45 + transformed.y * 0.75) * 0.14;
         float crest = cos(transformed.y * 1.35 + uTime * 1.05) * 0.09;
         transformed.z += wave + crest;
         transformed.y += wave * 0.45;`
      );
    };

    // Match reference compositions:
    // "collapse" -> corner sweep bottom-right behind staggered letters (Image 1)
    // "flow" -> sweeping diagonal liquid wave slicing from bottom-left cresting to top-right (Image 3)
    const curvePoints =
      variant === 'collapse'
        ? [
            new THREE.Vector3(-0.35, -3.55, -0.45),
            new THREE.Vector3(1.45, -2.15, 0.3),
            new THREE.Vector3(3.15, -0.55, 0.9),
            new THREE.Vector3(4.55, 1.35, 0.15),
            new THREE.Vector3(6.2, 3.05, -0.55),
          ]
        : [
            new THREE.Vector3(-2.35, -3.55, -0.55),
            new THREE.Vector3(-0.55, -0.55, 0.85),
            new THREE.Vector3(1.55, 0.15, 0.45),
            new THREE.Vector3(3.55, -0.45, 0.95),
            new THREE.Vector3(4.25, 1.45, 0.25),
            new THREE.Vector3(5.85, 2.95, -0.45),
          ];

    const ribbonGeo = createSculptedFlowTube(
      curvePoints,
      variant === 'collapse' ? 0.78 : 0.88,
      300,
      48
    );

    const ribbonMesh = new THREE.Mesh(ribbonGeo, chromeMat);
    const group = new THREE.Group();
    group.add(ribbonMesh);

    if (variant === 'flow') {
      const secondaryCurve = [
        new THREE.Vector3(1.1, -0.4, -0.9),
        new THREE.Vector3(3.2, 0.65, -0.35),
        new THREE.Vector3(5.6, 2.75, -0.95),
      ];
      const subGeo = createSculptedFlowTube(secondaryCurve, 0.42, 180, 32);
      const subMesh = new THREE.Mesh(subGeo, chromeMat);
      group.add(subMesh);
    }

    scene.add(group);

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.8);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#dce4ff', 1.9);
    rimLight.position.set(-6, 2, 5);
    scene.add(rimLight);

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const prog = progressRef?.current ?? 0;

      uniforms.uTime.value = elapsed;
      uniforms.uProg.value = prog;

      if (variant === 'flow') {
        group.rotation.y = Math.sin(elapsed * 0.55) * 0.06 + (prog - 0.5) * 0.14;
        group.rotation.z = Math.cos(elapsed * 0.42) * 0.03;
        group.position.x = (1 - Math.min(1, prog * 1.8)) * 0.65;
      } else {
        group.rotation.y = Math.sin(elapsed * 0.6) * 0.05;
        group.rotation.z = prog * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      group.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose();
        }
      });
      chromeMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement && host.contains(renderer.domElement)) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [variant, progressRef]);

  return <div ref={hostRef} className="ic-webgl-layer" aria-hidden="true" />;
}

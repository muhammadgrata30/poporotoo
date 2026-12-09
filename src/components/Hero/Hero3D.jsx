import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * 5 Master-Level Japanese Architectural Sculptures:
 * 1. 'enso': Floating 3D Calligraphic Enso Loop & Balanced River Stones (墨絵 • 円相)
 * 2. 'kintsugi': Fractured Ceramic Medallion with 24K Gold Seam Inlays (金継ぎ)
 * 3. 'karesansui': Concentric Raked Sand Ripples & Basalt Triad Stones (枯山水)
 * 4. 'kiriko': Prismatic Edo Cut Crystal Polyhedron (江戸切子)
 * 5. 'ando': Floating Hinoki Timber Beam & Cast Concrete Monolith (安藤忠雄 • 建築)
 */
export default function Hero3D({ activeTheme = 'enso', onInteractionChange }) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
    isDragging: false,
    prevPointerX: 0,
    prevPointerY: 0,
    dragVelX: 0,
    dragVelY: 0,
    shockwave: 0,
    time: 0,
    activeTheme: activeTheme,
  });

  const sceneRef = useRef(null);
  const themeGroupRef = useRef(null);

  useEffect(() => {
    stateRef.current.activeTheme = activeTheme;
  }, [activeTheme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('WebGL init error:', e);
      return;
    }

    // Natural Architectural Daylight (Zen Softbox & Natural Sunbeam)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffaf0, 2.4);
    sunLight.position.set(6, 8, 7);
    scene.add(sunLight);

    const shadowFill = new THREE.DirectionalLight(0xe8edf2, 1.2);
    shadowFill.position.set(-6, -4, -4);
    scene.add(shadowFill);

    const themeGroup = new THREE.Group();
    themeGroupRef.current = themeGroup;
    scene.add(themeGroup);

    let animObjects = {
      update: () => {},
      dispose: () => {},
    };

    // ── 1. ENSO & SUMI-E INK VOID (円相) ──
    const buildEnsoTheme = (group) => {
      const ensoGroup = new THREE.Group();
      group.add(ensoGroup);

      // Dimensional Calligraphic Enso Loop (tapered brushed ceramic)
      const ensoGeo = new THREE.TorusGeometry(1.85, 0.3, 32, 120);
      const ensoMat = new THREE.MeshStandardMaterial({
        color: 0x121315,
        roughness: 0.88,
        metalness: 0.08,
      });
      const ensoMesh = new THREE.Mesh(ensoGeo, ensoMat);
      ensoMesh.rotation.x = 0.38;
      ensoMesh.rotation.y = 0.18;
      ensoGroup.add(ensoMesh);

      // Balanced Smooth Japanese River Stones
      const stones = [];
      const stoneMat = new THREE.MeshStandardMaterial({
        color: 0x282a2e,
        roughness: 0.72,
        metalness: 0.12,
      });
      const vermilionMat = new THREE.MeshStandardMaterial({
        color: 0xd9381e, // Crimson Hanko accent
        roughness: 0.5,
        metalness: 0.2,
      });

      for (let i = 0; i < 4; i++) {
        const sGeo = new THREE.SphereGeometry(0.36 + i * 0.08, 32, 24);
        sGeo.scale(1.25, 0.55, 0.95);
        const mesh = new THREE.Mesh(sGeo, i === 0 ? vermilionMat : stoneMat);
        const yBase = (i - 1.5) * 0.88;
        mesh.position.set((i % 2 === 0 ? 0.35 : -0.35), yBase, 0.15);
        mesh.userData = { yBase, seed: i * 1.4 };
        ensoGroup.add(mesh);
        stones.push(mesh);
      }

      return {
        update: (time, shock) => {
          ensoMesh.rotation.z += 0.0022;
          ensoMesh.rotation.y += 0.0014;

          stones.forEach((s) => {
            const u = s.userData;
            s.position.y = u.yBase + Math.sin(time * 0.8 + u.seed) * 0.09 + (shock * 0.4);
            s.rotation.y += 0.003;
            s.rotation.x = Math.sin(time * 0.6 + u.seed) * 0.04;
          });
        },
        dispose: () => {
          ensoGeo.dispose();
          ensoMat.dispose();
          stoneMat.dispose();
          vermilionMat.dispose();
        },
      };
    };

    // ── 2. KINTSUGI CERAMIC MEDALLION (金継ぎ) ──
    const buildKintsugiTheme = (group) => {
      const kintsugiGroup = new THREE.Group();
      group.add(kintsugiGroup);

      // Fractured Dark Yakisugi Ceramic Disk
      const diskGeo = new THREE.CylinderGeometry(1.9, 1.9, 0.22, 64);
      const ceramicMat = new THREE.MeshStandardMaterial({
        color: 0x181a1d,
        roughness: 0.78,
        metalness: 0.2,
      });
      const disk = new THREE.Mesh(diskGeo, ceramicMat);
      disk.rotation.x = Math.PI / 3.2;
      kintsugiGroup.add(disk);

      // 24K Gold Lacquer Veins running through the fractures
      const goldVeinGeo1 = new THREE.TorusGeometry(1.4, 0.028, 16, 80);
      const goldVeinMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37, // 24K Pure Gold
        roughness: 0.15,
        metalness: 0.95,
      });
      const vein1 = new THREE.Mesh(goldVeinGeo1, goldVeinMat);
      vein1.rotation.x = Math.PI / 2.8;
      vein1.rotation.y = 0.4;
      kintsugiGroup.add(vein1);

      const goldVeinGeo2 = new THREE.TorusGeometry(1.85, 0.024, 16, 100);
      const vein2 = new THREE.Mesh(goldVeinGeo2, goldVeinMat);
      vein2.rotation.x = Math.PI / 3.4;
      vein2.rotation.z = Math.PI / 4;
      kintsugiGroup.add(vein2);

      // Gold Dust Powder Motes (Kinpumpkin)
      const powderCount = 45;
      const powderGeo = new THREE.BufferGeometry();
      const powderPos = new Float32Array(powderCount * 3);
      for (let i = 0; i < powderCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const rad = 1.2 + Math.random() * 1.5;
        powderPos[i * 3] = Math.cos(theta) * rad;
        powderPos[i * 3 + 1] = (Math.random() - 0.5) * 1.8;
        powderPos[i * 3 + 2] = Math.sin(theta) * rad;
      }
      powderGeo.setAttribute('position', new THREE.BufferAttribute(powderPos, 3));
      const powderMat = new THREE.PointsMaterial({
        color: 0xd4af37,
        size: 0.08,
        transparent: true,
        opacity: 0.75,
      });
      const powder = new THREE.Points(powderGeo, powderMat);
      kintsugiGroup.add(powder);

      return {
        update: (time, shock) => {
          kintsugiGroup.rotation.y += 0.0035;
          kintsugiGroup.rotation.x = Math.sin(time * 0.6) * 0.08;

          vein1.rotation.z += 0.004;
          vein2.rotation.z -= 0.003;

          const scale = 1.0 + shock * 0.22;
          disk.scale.set(scale, scale, scale);
        },
        dispose: () => {
          diskGeo.dispose();
          ceramicMat.dispose();
          goldVeinGeo1.dispose();
          goldVeinGeo2.dispose();
          goldVeinMat.dispose();
          powderGeo.dispose();
          powderMat.dispose();
        },
      };
    };

    // ── 3. KARESANSUI DRY GARDEN (枯山水) ──
    const buildKaresansuiTheme = (group) => {
      const gardenGroup = new THREE.Group();
      group.add(gardenGroup);

      // Concentric Raked Sand Ripple Rings (5 tiered ripples)
      const rippleRings = [];
      const sandRingMat = new THREE.MeshStandardMaterial({
        color: 0xdfdad0, // Sand gravel
        roughness: 0.9,
        wireframe: true,
      });

      for (let r = 1; r <= 5; r++) {
        const rad = r * 0.55;
        const rGeo = new THREE.TorusGeometry(rad, 0.02, 12, 80);
        const ring = new THREE.Mesh(rGeo, sandRingMat);
        ring.rotation.x = Math.PI / 2.3;
        gardenGroup.add(ring);
        rippleRings.push(ring);
      }

      // Sanzon-Ishigumi: 3 Basalt Rock Monoliths (Heaven, Earth, Humanity)
      const rocks = [];
      const basaltMat = new THREE.MeshStandardMaterial({
        color: 0x22262a,
        roughness: 0.85,
        flatShading: true,
      });
      const mossMat = new THREE.MeshStandardMaterial({
        color: 0x3d4a3e, // Deep Kyoto Moss
        roughness: 0.95,
        flatShading: true,
      });

      // Rock 1: Central Tall Monolith (Heaven)
      const rock1Geo = new THREE.DodecahedronGeometry(0.85, 0);
      rock1Geo.scale(0.8, 1.4, 0.9);
      const rock1 = new THREE.Mesh(rock1Geo, basaltMat);
      rock1.position.set(0, 0.2, 0);
      gardenGroup.add(rock1);
      rocks.push(rock1);

      // Rock 2: Low Stable Rock (Earth)
      const rock2Geo = new THREE.DodecahedronGeometry(0.65, 0);
      rock2Geo.scale(1.3, 0.7, 1.1);
      const rock2 = new THREE.Mesh(rock2Geo, mossMat);
      rock2.position.set(-1.1, -0.4, 0.4);
      gardenGroup.add(rock2);
      rocks.push(rock2);

      // Rock 3: Angled Complementary Rock (Humanity)
      const rock3Geo = new THREE.DodecahedronGeometry(0.55, 0);
      const rock3 = new THREE.Mesh(rock3Geo, basaltMat);
      rock3.position.set(1.0, -0.2, -0.3);
      gardenGroup.add(rock3);
      rocks.push(rock3);

      return {
        update: (time, shock) => {
          gardenGroup.rotation.y += 0.0028;

          rippleRings.forEach((ring, idx) => {
            const wave = Math.sin(time * 1.4 + idx * 0.7) * 0.025;
            ring.position.y = wave + (shock * (idx + 1) * 0.06);
          });

          rock1.rotation.y += 0.002;
          rock2.rotation.y += 0.0015;
          rock3.rotation.y += 0.0018;
        },
        dispose: () => {
          rippleRings.forEach((r) => r.geometry.dispose());
          sandRingMat.dispose();
          rocks.forEach((r) => r.geometry.dispose());
          basaltMat.dispose();
          mossMat.dispose();
        },
      };
    };

    // ── 4. EDO KIRIKO CUT GLASS (江戸切子) ──
    const buildKirikoTheme = (group) => {
      const kirikoGroup = new THREE.Group();
      group.add(kirikoGroup);

      // Faceted Edo Kiriko Polyhedral Crystal (Asanoha / Hemp Leaf Facets)
      const kirikoGeo = new THREE.IcosahedronGeometry(1.65, 1);
      const kirikoMat = new THREE.MeshPhysicalMaterial({
        color: 0x16202c, // Prussian Indigo Glass
        roughness: 0.08,
        metalness: 0.45,
        transmission: 0.65,
        ior: 1.58,
        flatShading: true,
        clearcoat: 1.0,
      });
      const kirikoMesh = new THREE.Mesh(kirikoGeo, kirikoMat);
      kirikoMesh.rotation.x = 0.45;
      kirikoGroup.add(kirikoMesh);

      // Traditional Asanoha Wireframe Facet Lines
      const facetLineMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      });
      const facetLines = new THREE.Mesh(kirikoGeo, facetLineMat);
      facetLines.scale.setScalar(1.012);
      kirikoMesh.add(facetLines);

      // Orbiting Cut Glass Shards
      const shardCount = 8;
      const shards = [];
      const shardGeo = new THREE.OctahedronGeometry(0.24, 0);
      const shardMat = new THREE.MeshPhysicalMaterial({
        color: 0xd9e5f0,
        roughness: 0.1,
        metalness: 0.8,
        flatShading: true,
      });

      for (let i = 0; i < shardCount; i++) {
        const shard = new THREE.Mesh(shardGeo, shardMat);
        const ang = (i / shardCount) * Math.PI * 2;
        const rad = 2.6 + (i % 2) * 0.4;
        shard.position.set(Math.cos(ang) * rad, Math.sin(ang * 2) * 0.6, Math.sin(ang) * rad);
        shard.userData = { ang, rad, speed: 0.4 + (i % 3) * 0.15 };
        kirikoGroup.add(shard);
        shards.push(shard);
      }

      return {
        update: (time, shock) => {
          kirikoMesh.rotation.y += 0.005;
          kirikoMesh.rotation.x = Math.sin(time * 0.5) * 0.1;

          const s = 1.0 + shock * 0.22;
          kirikoMesh.scale.set(s, s, s);

          shards.forEach((sh) => {
            const u = sh.userData;
            const curA = u.ang + time * u.speed * 0.6;
            const curR = u.rad + shock * 0.7;
            sh.position.x = Math.cos(curA) * curR;
            sh.position.z = Math.sin(curA) * curR;
            sh.rotation.x += 0.02;
            sh.rotation.y += 0.03;
          });
        },
        dispose: () => {
          kirikoGeo.dispose();
          kirikoMat.dispose();
          facetLineMat.dispose();
          shardGeo.dispose();
          shardMat.dispose();
        },
      };
    };

    // ── 5. TADAO ANDO ARCHITECTURAL CONCRETE & HINOKI TIMBER (安藤忠雄) ──
    const buildAndoTheme = (group) => {
      const andoGroup = new THREE.Group();
      group.add(andoGroup);

      // Cast Concrete Monolith Slab
      const concreteGeo = new THREE.BoxGeometry(1.6, 2.8, 0.45);
      const concreteMat = new THREE.MeshStandardMaterial({
        color: 0x9e9c96, // Tadao Ando smooth grey concrete
        roughness: 0.75,
        metalness: 0.1,
      });
      const concreteSlab = new THREE.Mesh(concreteGeo, concreteMat);
      concreteSlab.rotation.y = 0.25;
      concreteSlab.rotation.x = 0.15;
      andoGroup.add(concreteSlab);

      // P-CON Tie-Hole Formwork Dots (Architectural concrete signature)
      const pconGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.47, 16);
      pconGeo.rotateX(Math.PI / 2);
      const pconMat = new THREE.MeshBasicMaterial({ color: 0x44423e });
      
      const dots = [
        [-0.55, 0.95], [0.55, 0.95],
        [-0.55, 0], [0.55, 0],
        [-0.55, -0.95], [0.55, -0.95],
      ];
      dots.forEach(([dx, dy]) => {
        const dot = new THREE.Mesh(pconGeo, pconMat);
        dot.position.set(dx, dy, 0);
        concreteSlab.add(dot);
      });

      // Cantilevered Floating Japanese Hinoki Timber Beam
      const hinokiGeo = new THREE.BoxGeometry(0.5, 3.4, 0.4);
      const hinokiMat = new THREE.MeshStandardMaterial({
        color: 0xc8a97e, // Natural Hinoki Cypress Wood
        roughness: 0.65,
        metalness: 0.05,
      });
      const hinokiBeam = new THREE.Mesh(hinokiGeo, hinokiMat);
      hinokiBeam.position.set(0.6, 0.2, 0.5);
      hinokiBeam.rotation.z = Math.PI / 4.2;
      hinokiBeam.rotation.y = -0.3;
      andoGroup.add(hinokiBeam);

      return {
        update: (time, shock) => {
          andoGroup.rotation.y += 0.003;
          andoGroup.rotation.x = Math.sin(time * 0.4) * 0.08;

          concreteSlab.position.y = Math.sin(time * 0.8) * 0.06;
          hinokiBeam.position.y = 0.2 + Math.cos(time * 0.8) * 0.06 + (shock * 0.5);
        },
        dispose: () => {
          concreteGeo.dispose();
          concreteMat.dispose();
          pconGeo.dispose();
          pconMat.dispose();
          hinokiGeo.dispose();
          hinokiMat.dispose();
        },
      };
    };

    const loadTheme = (name) => {
      while (themeGroup.children.length > 0) {
        themeGroup.remove(themeGroup.children[0]);
      }
      animObjects.dispose();

      if (name === 'kintsugi') {
        animObjects = buildKintsugiTheme(themeGroup);
      } else if (name === 'karesansui') {
        animObjects = buildKaresansuiTheme(themeGroup);
      } else if (name === 'kiriko') {
        animObjects = buildKirikoTheme(themeGroup);
      } else if (name === 'ando') {
        animObjects = buildAndoTheme(themeGroup);
      } else {
        animObjects = buildEnsoTheme(themeGroup);
      }
    };

    loadTheme(activeTheme);

    let currentLoadedTheme = activeTheme;

    // Interaction handling
    const state = stateRef.current;
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      state.targetMouseX = x;
      state.targetMouseY = y;

      if (state.isDragging) {
        const deltaX = e.clientX - state.prevPointerX;
        const deltaY = e.clientY - state.prevPointerY;
        state.dragVelX = deltaX * 0.0055;
        state.dragVelY = deltaY * 0.0055;
        state.prevPointerX = e.clientX;
        state.prevPointerY = e.clientY;
      }
    };

    const handlePointerDown = (e) => {
      state.isDragging = true;
      state.prevPointerX = e.clientX;
      state.prevPointerY = e.clientY;
      if (onInteractionChange) onInteractionChange('dragging');
    };

    const handlePointerUp = () => {
      state.isDragging = false;
      if (onInteractionChange) onInteractionChange('idle');
    };

    const handleClick = () => {
      state.shockwave = 1.0;
    };

    window.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    container.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (state.activeTheme !== currentLoadedTheme) {
        currentLoadedTheme = state.activeTheme;
        loadTheme(currentLoadedTheme);
      }

      const delta = clock.getDelta();
      state.time += delta;

      state.mouseX += (state.targetMouseX - state.mouseX) * 0.04;
      state.mouseY += (state.targetMouseY - state.mouseY) * 0.04;

      state.shockwave *= 0.92;

      themeGroup.rotation.y += 0.0025 + state.dragVelX;
      themeGroup.rotation.x += 0.0012 + state.dragVelY;

      state.dragVelX *= 0.93;
      state.dragVelY *= 0.93;

      themeGroup.position.x = state.mouseX * 0.35;
      themeGroup.position.y = state.mouseY * 0.25;

      animObjects.update(state.time, state.shockwave);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      container.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);

      animObjects.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, [onInteractionChange]);

  return (
    <div
      ref={mountRef}
      className="hero-zen-3d-canvas"
      title="Click for shockwave • Drag to orbit"
    />
  );
}

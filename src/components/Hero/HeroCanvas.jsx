import { useRef, useState, useEffect, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import './HeroCanvas.css';

/* ─── WebGL availability check ───────────────────────────────── */
function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/* ─── Awwwards Style Geometric Wireframe (Black on White) ────── */
function GeometricWireframe() {
  const ref = useRef(null);
  
  useFrame(({ clock, mouse }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.08 + mouse.x * 0.15;
    ref.current.rotation.x = t * 0.04 + mouse.y * 0.1;
  });

  return (
    <mesh ref={ref} scale={2.8}>
      <icosahedronGeometry args={[1, 2]} />
      <meshBasicMaterial 
        color="#000000" 
        wireframe 
        transparent 
        opacity={0.12} 
      />
    </mesh>
  );
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function CSSFallback() {
  return (
    <div className="hero-canvas-fallback">
      <div className="fallback-ring ring-1" />
      <div className="fallback-ring ring-2" />
      <div className="fallback-ring ring-3" />
    </div>
  );
}

export default function HeroCanvas() {
  const [webGL, setWebGL] = useState(null);

  useEffect(() => {
    setWebGL(isWebGLAvailable());
  }, []);

  if (webGL === null) return null;
  if (!webGL) return <CSSFallback />;

  return (
    <CanvasErrorBoundary fallback={<CSSFallback />}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 60 }}
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <GeometricWireframe />
      </Canvas>
    </CanvasErrorBoundary>
  );
}

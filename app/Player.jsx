"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Center } from "@react-three/drei";
import { useMemo, Suspense, Component } from "react";
import { Color } from "three";
function Speaker({ color }) {
  const { scene } = useGLTF("/velocity.glb", false, false);
  const model = useMemo(() => {
    const o = scene.clone(true);
    o.traverse((m) => {
      if (m.material?.name === "Flame") {
        m.material = m.material.clone();
        m.material.color = new Color(color);
      }
    });
    return o;
  }, [scene, color]);
  return (
    <Center>
      <primitive object={model} />
    </Center>
  );
}
class Fallback extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p>WebGL unavailable. Download the GLB to inspect it.</p>
    ) : (
      this.props.children
    );
  }
}
export default function Player({ color, rotate = true }) {
  return (
    <Fallback>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [3, 2, 6], fov: 38 }}
        fallback={<p>WebGL is required for live rotation.</p>}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[3, 6, 4]} intensity={3} />
        <directionalLight position={[-4, 2, -3]} intensity={2} />
        <Suspense fallback={null}>
          <Speaker color={color} />
        </Suspense>
        <OrbitControls
          enablePan={false}
          autoRotate={rotate}
          autoRotateSpeed={1.6}
          minDistance={4.6}
          maxDistance={10}
        />
      </Canvas>
    </Fallback>
  );
}

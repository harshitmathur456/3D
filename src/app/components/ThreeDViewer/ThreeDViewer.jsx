"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

// Cube
function Cube() {
  return (
    <mesh rotation={[0.5, 0.5, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#2563eb" />
    </mesh>
  );
}

// Sphere
function Sphere() {
  return (
    <mesh>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshStandardMaterial color="#22c55e" />
    </mesh>
  );
}

// Cylinder
function Cylinder() {
  return (
    <mesh>
      <cylinderGeometry args={[1, 1, 2.5, 32]} />
      <meshStandardMaterial color="#f97316" />
    </mesh>
  );
}

export default function ThreeDViewer({ model }) {

  const modelName = model?.toLowerCase() || "";

  return (

    <div className="mt-8 h-[600px] w-[950px] rounded-2xl overflow-hidden bg-white">

      <Canvas camera={{ position: [4, 4, 4], fov: 50 }}>

        <ambientLight intensity={2} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
        />

        {modelName.includes("cube") && <Cube />}

        {modelName.includes("sphere") && <Sphere />}

        {modelName.includes("cylinder") && <Cylinder />}

        <OrbitControls
          enableZoom
          enablePan
          enableRotate
        />

      </Canvas>

    </div>

  );

}
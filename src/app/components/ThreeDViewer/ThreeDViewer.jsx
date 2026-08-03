"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

/* ---------------- Cube ---------------- */

function Cube() {
  return (
    <mesh rotation={[0.5, 0.5, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#3b82f6" />
    </mesh>
  );
}

/* ---------------- Sphere ---------------- */

function Sphere() {
  return (
    <mesh>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshStandardMaterial color="#22c55e" />
    </mesh>
  );
}

/* ---------------- Cylinder ---------------- */

function Cylinder() {
  return (
    <mesh>
      <cylinderGeometry args={[1, 1, 2.5, 32]} />
      <meshStandardMaterial color="#f97316" />
    </mesh>
  );
}

/* ---------------- Cone ---------------- */

function Cone() {
  return (
    <mesh>
      <coneGeometry args={[1.5, 3, 32]} />
      <meshStandardMaterial color="#ef4444" />
    </mesh>
  );
}

/* ---------------- Torus ---------------- */

function Torus() {
  return (
    <mesh>
      <torusGeometry args={[1.5, 0.5, 32, 100]} />
      <meshStandardMaterial color="#8b5cf6" />
    </mesh>
  );
}

/* ---------------- Pyramid ---------------- */

function Pyramid() {
  return (
    <mesh>
      <coneGeometry args={[2, 3, 4]} />
      <meshStandardMaterial color="#facc15" />
    </mesh>
  );
}

/* ===================================================== */

export default function ThreeDViewer({ model }) {

  const modelName = model?.toLowerCase() || "";
  console.log("3D Viewer Model:", modelName);

  return (

    <div className="mt-8 h-[650px] w-[950px] rounded-2xl overflow-hidden bg-white shadow-2xl">

      <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>

        <ambientLight intensity={2} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={3}
        />

        <pointLight
          position={[-5, 5, 5]}
          intensity={2}
        />

        {modelName.includes("cube") && <Cube />}

        {modelName.includes("sphere") && <Sphere />}

        {modelName.includes("cylinder") && <Cylinder />}

        {modelName.includes("cone") && <Cone />}

        {modelName.includes("torus") && <Torus />}

        {modelName.includes("pyramid") && <Pyramid />}

        <OrbitControls
          enableZoom
          enableRotate
          enablePan
        />

      </Canvas>

    </div>

  );

}
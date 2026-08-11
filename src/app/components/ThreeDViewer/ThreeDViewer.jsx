"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import ModelLoader from "../ModelLoader/ModelLoader";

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

export default function ThreeDViewer({ model, asset }) {

  const modelName = model?.toLowerCase() || "";

  return (

    <div className="mt-8 h-[650px] w-[950px] rounded-2xl overflow-hidden bg-white shadow-2xl">

<Canvas
  shadows
  camera={{
    position: [0, 1.5, 5],
    fov: 45,
  }}
  gl={{
    antialias: true,
  }}
>

  <color attach="background" args={["#f5f5f5"]} />

  <ambientLight intensity={2.5} />

  <directionalLight
    position={[10, 10, 10]}
    intensity={5}
    castShadow
  />

  <directionalLight
    position={[-10, 5, -10]}
    intensity={2}
  />

  <Environment preset="studio" />

  {asset ? (
    <ModelLoader asset={asset} />
  ) : (
    <>
      {/* Purane Cube/Sphere wale code */}
    </>
  )}

  <OrbitControls
    autoRotate
    autoRotateSpeed={1}
    enableZoom
  />

</Canvas>

    </div>

  );

}
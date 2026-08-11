"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import ModelLoader from "../ModelLoader/ModelLoader";

/* ---------------- Geometry Components ---------------- */

function Cube() {
  return (
    <mesh rotation={[0.5, 0.5, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#3b82f6" roughness={0.3} metalness={0.2} />
    </mesh>
  );
}

function Sphere() {
  return (
    <mesh>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshStandardMaterial color="#22c55e" roughness={0.2} metalness={0.1} />
    </mesh>
  );
}

function Cylinder() {
  return (
    <mesh>
      <cylinderGeometry args={[1, 1, 2.5, 32]} />
      <meshStandardMaterial color="#f97316" roughness={0.3} metalness={0.2} />
    </mesh>
  );
}

function Cone() {
  return (
    <mesh>
      <coneGeometry args={[1.5, 3, 32]} />
      <meshStandardMaterial color="#ef4444" roughness={0.3} metalness={0.2} />
    </mesh>
  );
}

function Torus() {
  return (
    <mesh rotation={[0.4, 0.2, 0]}>
      <torusGeometry args={[1.5, 0.5, 32, 100]} />
      <meshStandardMaterial color="#8b5cf6" roughness={0.2} metalness={0.3} />
    </mesh>
  );
}

function Pyramid() {
  return (
    <mesh>
      <coneGeometry args={[2, 2.8, 4]} />
      <meshStandardMaterial color="#facc15" roughness={0.3} metalness={0.2} />
    </mesh>
  );
}

function Octahedron() {
  return (
    <mesh rotation={[0.4, 0.4, 0]}>
      <octahedronGeometry args={[1.8, 0]} />
      <meshStandardMaterial color="#ec4899" roughness={0.2} metalness={0.3} />
    </mesh>
  );
}

function Prism() {
  return (
    <mesh rotation={[0.2, 0.5, 0]}>
      <cylinderGeometry args={[1.5, 1.5, 2.5, 3]} />
      <meshStandardMaterial color="#06b6d4" roughness={0.3} metalness={0.2} />
    </mesh>
  );
}

function renderGeometryShape(modelName) {
  const name = (modelName || "").toLowerCase();
  if (name.includes("sphere")) return <Sphere />;
  if (name.includes("cylinder")) return <Cylinder />;
  if (name.includes("cone")) return <Cone />;
  if (name.includes("torus")) return <Torus />;
  if (name.includes("pyramid")) return <Pyramid />;
  if (name.includes("octahedron")) return <Octahedron />;
  if (name.includes("prism")) return <Prism />;
  return <Cube />;
}

export default function ThreeDViewer({ model, asset }) {
  const modelName = model || "3D Object";

  return (
    <div className="mt-8 flex flex-col gap-3 w-full max-w-5xl">
      {/* Header Info Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-900/90 px-4 py-3 backdrop-blur border border-slate-800 shadow-lg">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-200">🧊 Interactive 3D Model</span>
          <span className="rounded-full bg-blue-500/10 px-3 py-0.5 text-xs font-mono font-semibold text-blue-400 border border-blue-500/20">
            {modelName}
          </span>
        </div>
        <span className="text-xs text-slate-400 font-medium">💡 Drag to rotate 360° • Scroll to zoom</span>
      </div>

      {/* 3D Canvas Container */}
      <div className="h-[620px] w-full rounded-2xl overflow-hidden bg-slate-950 shadow-2xl border border-slate-800 relative">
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
          <color attach="background" args={["#090d16"]} />

          <ambientLight intensity={2.5} />

          <directionalLight position={[10, 10, 10]} intensity={5} castShadow />

          <directionalLight position={[-10, 5, -10]} intensity={2} />

          <Environment preset="studio" />

          {asset ? (
            <ModelLoader asset={asset} />
          ) : (
            renderGeometryShape(modelName)
          )}

          <OrbitControls autoRotate autoRotateSpeed={1} enableZoom />
        </Canvas>
      </div>
    </div>
  );
}
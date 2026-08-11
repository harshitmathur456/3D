"use client";

import React, { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Grid, Text, Html } from "@react-three/drei";
import { parse } from "mathjs";

/* ---------------- Color Palette Generators ---------------- */

function getColorHSL(hueStart, hueEnd, ratio) {
  const hue = hueStart + (hueEnd - hueStart) * ratio;
  return new THREE.Color().setHSL(hue, 0.9, 0.5);
}

function computeGradientColor(ratio, palette) {
  const c = new THREE.Color();
  switch (palette) {
    case "neon":
      // Purple to Pink to Cyan
      if (ratio < 0.5) c.setHSL(0.78 - ratio * 0.4, 1.0, 0.5);
      else c.setHSL(0.58 - (ratio - 0.5) * 0.4, 1.0, 0.5);
      break;
    case "volcano":
      // Red to Orange to Yellow to White
      c.setHSL(0.0 + ratio * 0.16, 1.0, 0.2 + ratio * 0.6);
      break;
    case "ocean":
      // Dark Blue to Teal to Cyan
      c.setHSL(0.65 - ratio * 0.2, 0.9, 0.3 + ratio * 0.4);
      break;
    case "emerald":
      // Slate to Emerald to Mint
      c.setHSL(0.35 + ratio * 0.1, 0.8, 0.2 + ratio * 0.5);
      break;
    case "rainbow":
    default:
      // Blue to Cyan to Green to Red
      c.setHSL((1.0 - ratio) * 0.65, 0.9, 0.5);
      break;
  }
  return c;
}

/* ---------------- Animated Surface Geometry Mesh ---------------- */

function SurfaceMesh({
  equation,
  resolution = 60,
  range = 10,
  isWireframe = false,
  isAnimated = false,
  ampScale = 1.0,
  freqScale = 1.0,
  colorPalette = "rainbow",
  onHoverPoint,
  onClickPoint,
}) {
  const meshRef = useRef();

  const { compiled, planeGeo, posAttr, baseZValues, count } = useMemo(() => {
    try {
      let exprStr = equation.trim();
      const eqMatch = exprStr.match(/^\s*([a-zA-Z](?:\([a-zA-Z\s,]*\))?)\s*=\s*(.*)$/);
      if (eqMatch) {
        exprStr = eqMatch[2].trim();
      } else if (exprStr.includes("=") && !exprStr.includes("==")) {
        const parts = exprStr.split("=");
        exprStr = `(${parts[0].trim()}) - (${parts[1].trim()})`;
      }

      const parsedNode = parse(exprStr);
      const compiledFunc = parsedNode.compile();

      const symbols = new Set(
        parsedNode.filter((n) => n.isSymbolNode).map((n) => n.name)
      );

      const hasY = symbols.has("y");

      const geo = new THREE.PlaneGeometry(range * 2, range * 2, resolution, resolution);
      const pos = geo.attributes.position;
      const cnt = pos.count;
      const zArr = new Float32Array(cnt);

      for (let i = 0; i < cnt; i++) {
        const rawX = pos.getX(i);
        const rawY = pos.getY(i);

        let val = 0;
        try {
          if (hasY) {
            val = compiledFunc.evaluate({ x: rawX, y: rawY });
          } else {
            val = compiledFunc.evaluate({ x: rawX });
          }
        } catch (err) {
          val = 0;
        }

        if (isNaN(val) || !isFinite(val)) val = 0;
        zArr[i] = val;
      }

      return {
        compiled: compiledFunc,
        planeGeo: geo,
        posAttr: pos,
        baseZValues: zArr,
        count: cnt,
      };
    } catch (err) {
      console.error("3D Mesh Generation Error:", err);
      return { compiled: null, planeGeo: null, posAttr: null, baseZValues: null, count: 0 };
    }
  }, [equation, resolution, range]);

  // Dynamic animation and scaling frame loop
  useFrame(({ clock }) => {
    if (!posAttr || !baseZValues) return;

    const time = clock.getElapsedTime();
    const colors = new Float32Array(count * 3);

    let localMinZ = Infinity;
    let localMaxZ = -Infinity;

    // First pass to compute Z positions with sliders & animation
    for (let i = 0; i < count; i++) {
      const rawX = posAttr.getX(i);
      const rawY = posAttr.getY(i);
      
      let baseZ = baseZValues[i] * ampScale;

      if (isAnimated) {
        const dist = Math.sqrt(rawX * rawX + rawY * rawY);
        baseZ += Math.sin(dist * 0.8 - time * 3.0) * 0.6;
      }

      // Clamp height bounds
      baseZ = Math.max(-range * 3, Math.min(range * 3, baseZ));
      posAttr.setZ(i, baseZ);

      if (baseZ < localMinZ) localMinZ = baseZ;
      if (baseZ > localMaxZ) localMaxZ = baseZ;
    }

    const zRange = localMaxZ - localMinZ || 1;

    // Second pass to compute vertex color gradients
    for (let i = 0; i < count; i++) {
      const zVal = posAttr.getZ(i);
      const ratio = (zVal - localMinZ) / zRange;
      const colorObj = computeGradientColor(ratio, colorPalette);

      colors[i * 3] = colorObj.r;
      colors[i * 3 + 1] = colorObj.g;
      colors[i * 3 + 2] = colorObj.b;
    }

    planeGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    posAttr.needsUpdate = true;
    planeGeo.computeVertexNormals();
  });

  if (!planeGeo) return null;

  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      <mesh
        ref={meshRef}
        geometry={planeGeo}
        onPointerMove={(e) => {
          e.stopPropagation();
          onHoverPoint({
            x: e.point.x,
            y: e.point.z,
            z: e.point.y,
          });
        }}
        onPointerOut={() => onHoverPoint(null)}
        onClick={(e) => {
          e.stopPropagation();
          onClickPoint({
            x: e.point.x,
            y: e.point.z,
            z: e.point.y,
          });
        }}
      >
        <meshStandardMaterial
          vertexColors
          side={THREE.DoubleSide}
          wireframe={isWireframe}
          roughness={0.25}
          metalness={0.15}
        />
      </mesh>
    </group>
  );
}

/* ---------------- 3D Pinpoint Marker with Crosshair Projection ---------------- */

function PinpointMarker({ point, label, color = "#f59e0b", isTarget = false, range = 10 }) {
  if (!point) return null;

  const { x, y, z } = point;

  return (
    <group position={[x, z, y]}>
      {/* Target Marker Sphere */}
      <mesh>
        <sphereGeometry args={[isTarget ? 0.35 : 0.25, 32, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
      </mesh>

      {/* Pulsing Base Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.48, 32]} />
        <meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.7} />
      </mesh>

      {/* Projection Line Down to Z=0 Grid */}
      <line>
        <bufferGeometry
          attach="geometry"
          onUpdate={(geo) =>
            geo.setFromPoints([
              new THREE.Vector3(0, 0, 0),
              new THREE.Vector3(0, -z, 0),
            ])
          }
        />
        <lineBasicMaterial color={color} opacity={0.6} transparent />
      </line>

      {/* Projection Line to X axis */}
      <line>
        <bufferGeometry
          attach="geometry"
          onUpdate={(geo) =>
            geo.setFromPoints([
              new THREE.Vector3(0, 0, 0),
              new THREE.Vector3(-x, 0, 0),
            ])
          }
        />
        <lineDashedMaterial color="#ef4444" dashSize={0.2} gapSize={0.1} opacity={0.5} transparent />
      </line>

      {/* Projection Line to Y axis */}
      <line>
        <bufferGeometry
          attach="geometry"
          onUpdate={(geo) =>
            geo.setFromPoints([
              new THREE.Vector3(0, 0, 0),
              new THREE.Vector3(0, 0, -y),
            ])
          }
        />
        <lineDashedMaterial color="#3b82f6" dashSize={0.2} gapSize={0.1} opacity={0.5} transparent />
      </line>

      {/* Floating 3D Tooltip Card */}
      <Html position={[0, 0.65, 0]} center distanceFactor={25}>
        <div className="pointer-events-none whitespace-nowrap rounded-lg bg-slate-900/90 px-3 py-1.5 text-xs font-mono font-bold text-white shadow-2xl border border-slate-700 backdrop-blur flex flex-col gap-0.5">
          <div className="text-[10px] text-amber-400 font-semibold uppercase">{label}</div>
          <div>
            X: <span className="text-red-400">{x.toFixed(2)}</span> | Y: <span className="text-blue-400">{y.toFixed(2)}</span> | Z: <span className="text-emerald-400">{z.toFixed(2)}</span>
          </div>
        </div>
      </Html>
    </group>
  );
}

/* ---------------- 3D Axes & Scale Ticks ---------------- */

function Axes3D({ range = 10 }) {
  const ticks = useMemo(() => {
    const arr = [];
    const step = range <= 5 ? 2 : range <= 10 ? 5 : 5;
    for (let i = -range; i <= range; i += step) {
      if (i !== 0) arr.push(i);
    }
    return arr;
  }, [range]);

  return (
    <group>
      {/* Grid Floor */}
      <Grid
        infiniteGrid={false}
        args={[range * 2, range * 2]}
        sectionSize={2}
        sectionColor="#3b82f6"
        cellColor="#475569"
        fadeDistance={50}
        position={[0, -0.01, 0]}
      />

      {/* X Axis Red */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[range * 2, 0.06, 0.06]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      <Text position={[range + 0.8, 0, 0]} fontSize={0.7} color="#ef4444" fontWeight="bold">
        +X
      </Text>
      <Text position={[-range - 0.8, 0, 0]} fontSize={0.7} color="#ef4444" fontWeight="bold">
        -X
      </Text>

      {ticks.map((t) => (
        <group key={`x-tick-${t}`} position={[t, 0, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.04, 0.25, 0.25]} />
            <meshBasicMaterial color="#f87171" />
          </mesh>
          <Text position={[0, -0.4, 0]} fontSize={0.4} color="#f87171">
            {t}
          </Text>
        </group>
      ))}

      {/* Z Height Axis Green */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.06, range * 2, 0.06]} />
        <meshBasicMaterial color="#22c55e" />
      </mesh>
      <Text position={[0, range + 0.8, 0]} fontSize={0.7} color="#22c55e" fontWeight="bold">
        +Z (Height)
      </Text>

      {ticks.map((t) => (
        <group key={`z-tick-${t}`} position={[0, t, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.25, 0.04, 0.25]} />
            <meshBasicMaterial color="#4ade80" />
          </mesh>
          <Text position={[0.4, 0, 0]} fontSize={0.4} color="#4ade80">
            {t}
          </Text>
        </group>
      ))}

      {/* Y Axis Blue */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.06, 0.06, range * 2]} />
        <meshBasicMaterial color="#3b82f6" />
      </mesh>
      <Text position={[0, 0, range + 0.8]} fontSize={0.7} color="#3b82f6" fontWeight="bold">
        +Y
      </Text>
      <Text position={[0, 0, -range - 0.8]} fontSize={0.7} color="#3b82f6" fontWeight="bold">
        -Y
      </Text>

      {ticks.map((t) => (
        <group key={`y-tick-${t}`} position={[0, 0, t]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.25, 0.25, 0.04]} />
            <meshBasicMaterial color="#60a5fa" />
          </mesh>
          <Text position={[0, -0.4, 0]} fontSize={0.4} color="#60a5fa">
            {t}
          </Text>
        </group>
      ))}
    </group>
  );
}

/* ---------------- Camera Preset Controller ---------------- */

function CameraPresetHandler({ preset, range }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  React.useEffect(() => {
    if (!preset) return;
    switch (preset) {
      case "top":
        camera.position.set(0, range * 2.5, 0.001);
        break;
      case "front":
        camera.position.set(0, 0, range * 2.5);
        break;
      case "side":
        camera.position.set(range * 2.5, 0, 0);
        break;
      case "iso":
      default:
        camera.position.set(range * 1.5, range * 1.2, range * 1.8);
        break;
    }
    camera.lookAt(0, 0, 0);
  }, [preset, range, camera]);

  return null;
}

/* ---------------- Main Component ---------------- */

export default function ThreeDGraphViewer({ equation }) {
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [isAnimated, setIsAnimated] = useState(false);
  const [resolution, setResolution] = useState(60);
  const [range, setRange] = useState(10);
  const [colorPalette, setColorPalette] = useState("rainbow");
  const [cameraPreset, setCameraPreset] = useState("iso");

  // Dynamic multipliers
  const [ampScale, setAmpScale] = useState(1.0);

  // Manual X and Y inputs
  const [inputX, setInputX] = useState(2);
  const [inputY, setInputY] = useState(2);

  // Pinpoint states
  const [hoverPoint, setHoverPoint] = useState(null);
  const [pinnedPoint, setPinnedPoint] = useState(null);

  // Calculate target Z for custom (X, Y) input
  const customTargetPoint = useMemo(() => {
    if (!equation) return null;
    try {
      let exprStr = equation.trim();
      const eqMatch = exprStr.match(/^\s*([a-zA-Z](?:\([a-zA-Z\s,]*\))?)\s*=\s*(.*)$/);
      if (eqMatch) {
        exprStr = eqMatch[2].trim();
      } else if (exprStr.includes("=") && !exprStr.includes("==")) {
        const parts = exprStr.split("=");
        exprStr = `(${parts[0].trim()}) - (${parts[1].trim()})`;
      }

      const compiled = parse(exprStr).compile();
      const numX = Number(inputX) || 0;
      const numY = Number(inputY) || 0;

      let calculatedZ = 0;
      try {
        calculatedZ = compiled.evaluate({ x: numX, y: numY });
      } catch (e) {
        calculatedZ = compiled.evaluate({ x: numX });
      }

      if (isNaN(calculatedZ) || !isFinite(calculatedZ)) calculatedZ = 0;
      calculatedZ *= ampScale;

      return { x: numX, y: numY, z: calculatedZ };
    } catch (e) {
      return { x: Number(inputX) || 0, y: Number(inputY) || 0, z: 0 };
    }
  }, [equation, inputX, inputY, ampScale]);

  if (!equation) return null;

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Control Panel Header */}
      <div className="flex flex-col gap-3 rounded-2xl bg-slate-900/90 p-4 text-white backdrop-blur shadow-xl border border-slate-800">
        
        {/* Row 1: Equation & Quick Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-blue-400">Equation:</span>
            <code className="rounded-lg bg-slate-800 px-3.5 py-1.5 text-sm font-mono text-emerald-400 border border-slate-700 shadow-inner">
              {equation}
            </code>
          </div>

          {/* Interactive Feature Buttons */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              onClick={() => setIsAnimated((prev) => !prev)}
              className={`rounded-lg px-3 py-1.5 transition font-semibold flex items-center gap-1.5 border ${
                isAnimated
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-emerald-500 shadow-lg animate-pulse"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
              }`}
            >
              🌊 Animated Waves: {isAnimated ? "ON" : "OFF"}
            </button>

            <button
              onClick={() => setWireframe((prev) => !prev)}
              className={`rounded-lg px-3 py-1.5 transition font-semibold border ${
                wireframe
                  ? "bg-blue-600 text-white border-blue-500 shadow-md"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
              }`}
            >
              🕸️ Wireframe: {wireframe ? "ON" : "OFF"}
            </button>

            <button
              onClick={() => setAutoRotate((prev) => !prev)}
              className={`rounded-lg px-3 py-1.5 transition font-semibold border ${
                autoRotate
                  ? "bg-purple-600 text-white border-purple-500 shadow-md"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
              }`}
            >
              🔄 Auto-Spin: {autoRotate ? "ON" : "OFF"}
            </button>
          </div>
        </div>

        {/* Row 2: Sliders & View Settings */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-3 text-xs">
          
          {/* Custom X, Y Point Input */}
          <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="font-semibold text-amber-400">🎯 Input (X, Y):</span>
            <div className="flex items-center gap-1 font-mono">
              <span className="text-red-400">X:</span>
              <input
                type="number"
                step="0.5"
                value={inputX}
                onChange={(e) => setInputX(e.target.value)}
                className="w-14 rounded bg-slate-800 px-2 py-0.5 text-white border border-slate-700 focus:outline-none text-xs"
              />
              <span className="text-blue-400 ml-1">Y:</span>
              <input
                type="number"
                step="0.5"
                value={inputY}
                onChange={(e) => setInputY(e.target.value)}
                className="w-14 rounded bg-slate-800 px-2 py-0.5 text-white border border-slate-700 focus:outline-none text-xs"
              />
              {customTargetPoint && (
                <span className="ml-2 text-emerald-400 font-bold">
                  Z = {customTargetPoint.z.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {/* Amplitude Multiplier Slider */}
          <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="text-slate-400 font-medium">Height Scale:</span>
            <input
              type="range"
              min="0.2"
              max="3.0"
              step="0.1"
              value={ampScale}
              onChange={(e) => setAmpScale(Number(e.target.value))}
              className="w-24 accent-blue-500 cursor-pointer"
            />
            <span className="font-mono text-blue-400 w-8">{ampScale.toFixed(1)}x</span>
          </div>

          {/* Palette Selector */}
          <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800">
            <span className="text-slate-400 font-medium">Theme:</span>
            <select
              value={colorPalette}
              onChange={(e) => setColorPalette(e.target.value)}
              className="bg-transparent text-white focus:outline-none cursor-pointer"
            >
              <option value="rainbow" className="bg-slate-900">🌈 Rainbow</option>
              <option value="neon" className="bg-slate-900">⚡ Neon Cyber</option>
              <option value="volcano" className="bg-slate-900">🌋 Volcano Heat</option>
              <option value="ocean" className="bg-slate-900">🌊 Deep Ocean</option>
              <option value="emerald" className="bg-slate-900">🌲 Emerald</option>
            </select>
          </div>

          {/* Camera Angles */}
          <div className="flex items-center gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            <span className="text-[11px] text-slate-400 px-1 font-medium">Camera:</span>
            <button
              onClick={() => setCameraPreset("iso")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition ${
                cameraPreset === "iso" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Isometric
            </button>
            <button
              onClick={() => setCameraPreset("top")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition ${
                cameraPreset === "top" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Top (XY)
            </button>
            <button
              onClick={() => setCameraPreset("front")}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition ${
                cameraPreset === "front" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Front (XZ)
            </button>
          </div>

        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div className="relative h-[650px] w-full rounded-2xl overflow-hidden bg-slate-950 shadow-2xl border border-slate-800 cursor-crosshair">
        <Canvas
          shadows
          camera={{
            position: [range * 1.5, range * 1.2, range * 1.8],
            fov: 45,
          }}
          gl={{ antialias: true }}
        >
          <color attach="background" args={["#090d16"]} />

          <ambientLight intensity={1.5} />
          <directionalLight position={[20, 30, 20]} intensity={2.5} castShadow />
          <directionalLight position={[-20, 15, -20]} intensity={1.0} />

          <CameraPresetHandler preset={cameraPreset} range={range} />
          <Axes3D range={range} />

          <SurfaceMesh
            equation={equation}
            resolution={resolution}
            range={range}
            isWireframe={wireframe}
            isAnimated={isAnimated}
            ampScale={ampScale}
            colorPalette={colorPalette}
            onHoverPoint={setHoverPoint}
            onClickPoint={setPinnedPoint}
          />

          {customTargetPoint && (
            <PinpointMarker
              point={customTargetPoint}
              label="Custom Input"
              color="#f59e0b"
              isTarget={true}
              range={range}
            />
          )}

          {hoverPoint && (
            <PinpointMarker
              point={hoverPoint}
              label="Hover Cursor"
              color="#38bdf8"
              range={range}
            />
          )}

          {pinnedPoint && (
            <PinpointMarker
              point={pinnedPoint}
              label="Pinned Coordinate"
              color="#ec4899"
              range={range}
            />
          )}

          <OrbitControls
            autoRotate={autoRotate}
            autoRotateSpeed={1.5}
            enableZoom={true}
            enablePan={true}
            maxPolarAngle={Math.PI / 2 + 0.1}
          />
        </Canvas>

        {/* Live Coordinate Inspector Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
          {(hoverPoint || pinnedPoint) && (
            <div className="rounded-xl bg-slate-900/90 p-3 text-xs text-white backdrop-blur border border-cyan-500/40 shadow-xl flex flex-col gap-1">
              <span className="font-semibold text-cyan-400 flex items-center gap-1.5">
                🔍 Student Pinpoint Inspector
              </span>
              {hoverPoint && (
                <div className="font-mono text-slate-300">
                  Hover: X: <span className="text-red-400 font-bold">{hoverPoint.x.toFixed(2)}</span> | Y: <span className="text-blue-400 font-bold">{hoverPoint.y.toFixed(2)}</span> | Z: <span className="text-emerald-400 font-bold">{hoverPoint.z.toFixed(2)}</span>
                </div>
              )}
              {pinnedPoint && (
                <div className="font-mono text-slate-300 border-t border-slate-800 pt-1 mt-1">
                  Pinned: X: <span className="text-red-400 font-bold">{pinnedPoint.x.toFixed(2)}</span> | Y: <span className="text-blue-400 font-bold">{pinnedPoint.y.toFixed(2)}</span> | Z: <span className="text-emerald-400 font-bold">{pinnedPoint.z.toFixed(2)}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Color Palette Elevation Legend */}
        <div className="absolute bottom-4 left-4 rounded-xl bg-slate-900/85 p-3 text-xs text-slate-300 backdrop-blur border border-slate-800 flex flex-col gap-1.5 shadow-lg">
          <div className="font-semibold text-slate-200">Heightmap Elevation Scale:</div>
          <div className="h-2.5 w-40 rounded shadow-inner overflow-hidden border border-slate-700 bg-gradient-to-r from-blue-600 via-emerald-400 to-red-500" />
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>Min Z</span>
            <span>Max Z</span>
          </div>
          <div className="text-[10px] text-slate-400 border-t border-slate-800 pt-1 mt-1">
            💡 Click on surface to pin coordinates. Use sliders to morph height.
          </div>
        </div>
      </div>
    </div>
  );
}

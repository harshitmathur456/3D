"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Globe3DViewer({ locations = [], selectedLocation, onSelectLocation }) {
  const mountRef = useRef(null);
  const globeGroupRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 700;
    const height = container.clientHeight || 550;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 240;

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Globe Group
    const globeGroup = new THREE.Group();
    globeGroupRef.current = globeGroup;
    scene.add(globeGroup);

    // 1. Earth Sphere Surface
    const radius = 70;
    const sphereGeometry = new THREE.SphereGeometry(radius, 64, 64);

    // Create Canvas Texture for 3D Globe with Continent Grid
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    // Deep Ocean Background
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, 512);
    oceanGrad.addColorStop(0, "#031738");
    oceanGrad.addColorStop(0.5, "#0b3269");
    oceanGrad.addColorStop(1, "#02122b");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, 1024, 512);

    // Latitude & Longitude Grid Lines
    ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= 1024; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
    }
    for (let j = 0; j <= 512; j += 32) {
      ctx.beginPath();
      ctx.moveTo(0, j);
      ctx.lineTo(1024, j);
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    const globeMaterial = new THREE.MeshPhongMaterial({
      map: texture,
      shininess: 30,
      specular: new THREE.Color("#38bdf8"),
    });

    const earthMesh = new THREE.Mesh(sphereGeometry, globeMaterial);
    globeGroup.add(earthMesh);

    // 2. Atmosphere Glow Halo
    const atmosphereGeo = new THREE.SphereGeometry(radius + 3, 64, 64);
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#38bdf8"),
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.3,
    });
    const atmosphere = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    globeGroup.add(atmosphere);

    // 3. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    // Helper: Convert (Lat, Lng) to 3D Coordinates
    function latLngToVector(lat, lng, r) {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      const x = -(r * Math.sin(phi) * Math.cos(theta));
      const z = r * Math.sin(phi) * Math.sin(theta);
      const y = r * Math.cos(phi);
      return new THREE.Vector3(x, y, z);
    }

    // 4. Render 3D Location Pin Markers
    locations.forEach((loc) => {
      const pos = latLngToVector(loc.lat, loc.lng, radius + 1.5);

      const isSelected = selectedLocation?.name === loc.name;
      const markerGeo = new THREE.SphereGeometry(isSelected ? 3.8 : 2.5, 16, 16);
      const markerMat = new THREE.MeshBasicMaterial({
        color: isSelected ? "#f97316" : loc.name === "Paris" ? "#ef4444" : "#f59e0b",
      });
      const markerMesh = new THREE.Mesh(markerGeo, markerMat);
      markerMesh.position.copy(pos);
      globeGroup.add(markerMesh);

      // Marker Beam Line
      const topPos = pos.clone().multiplyScalar(1.08);
      const lineGeo = new THREE.BufferGeometry().setFromPoints([pos, topPos]);
      const lineMat = new THREE.LineBasicMaterial({
        color: isSelected ? "#f97316" : "#fbbf24",
        linewidth: 2,
      });
      const lineMesh = new THREE.Line(lineGeo, lineMat);
      globeGroup.add(lineMesh);
    });

    // Focus rotation on selected location
    if (selectedLocation) {
      const targetPhi = (90 - selectedLocation.lat) * (Math.PI / 180);
      const targetTheta = (selectedLocation.lng + 180) * (Math.PI / 180);
      globeGroup.rotation.y = -targetTheta;
      globeGroup.rotation.x = targetPhi - Math.PI / 2;
    }

    // Interactive Dragging Controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      globeGroup.rotation.y += deltaX * 0.008;
      globeGroup.rotation.x += deltaY * 0.008;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    // Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isDragging) {
        globeGroup.rotation.y += 0.0015; // smooth ambient rotation
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      dom.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [selectedLocation, locations]);

  return (
    <div className="relative w-full h-[580px] overflow-hidden rounded-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 shadow-2xl border border-orange-500/20">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Overlay Badge */}
      <div className="absolute top-4 left-4 rounded-xl bg-slate-900/85 backdrop-blur-md px-3.5 py-2 border border-slate-700 text-xs font-mono text-slate-300 shadow-lg pointer-events-none flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping"></span>
        <span>🌍 3D Earth Globe API • Drag to Rotate</span>
      </div>

      {/* Active Focus Pill */}
      {selectedLocation && (
        <div className="absolute bottom-4 left-4 rounded-xl bg-orange-500/90 backdrop-blur-md px-4 py-2 text-white border border-orange-400 text-xs font-bold font-mono shadow-xl flex items-center gap-2">
          <span>📍 Focused: {selectedLocation.name}, {selectedLocation.country}</span>
        </div>
      )}
    </div>
  );
}

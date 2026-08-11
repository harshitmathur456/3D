"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";

const assetMap = {
  "human-heart": "heart",
  "heart": "heart",

  "human-brain": "brain",
  "brain": "brain",

  "earth": "earth",
};

export default function ModelLoader({ asset }) {

  if (!asset) return null;

  const fileName =
    assetMap[asset.toLowerCase()] || asset.toLowerCase();

  const { scene } = useGLTF(`/models/${fileName}.glb`);

  useEffect(() => {

    const box = new THREE.Box3().setFromObject(scene);

    const center = box.getCenter(new THREE.Vector3());

    scene.position.sub(center);

    const size = box.getSize(new THREE.Vector3());

    const maxAxis = Math.max(size.x, size.y, size.z);

    scene.scale.setScalar(2 / maxAxis);

    scene.traverse((child) => {

      if (child.isMesh) {

        child.castShadow = true;

        child.receiveShadow = true;

        if (child.material) {

          child.material.side = THREE.DoubleSide;

          child.material.needsUpdate = true;

          child.material.toneMapped = true;

          child.material.transparent = false;

        }

      }

    });

  }, [scene]);

  return (
    <primitive
      object={scene}
      dispose={null}
    />
  );

}
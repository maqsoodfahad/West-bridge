"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function AmbientDataField({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (((i * 73) % 100) / 100 - 0.5) * 16;
      arr[i * 3 + 1] = (((i * 41) % 100) / 100 - 0.5) * 8;
      arr[i * 3 + 2] = (((i * 29) % 100) / 100 - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.z = t * 0.04;
      meshRef.current.position.y = Math.sin(t * 0.35) * 0.12 - 0.8;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.03;
    }
  });

  return (
    <>
      <mesh ref={meshRef} rotation={[-Math.PI / 2.4, 0, 0]} position={[0, -1.35, -1.8]}>
        <planeGeometry args={[20, 12, 28, 18]} />
        <meshBasicMaterial
          color="#D4AF37"
          wireframe
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </mesh>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#F0CF6E"
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

export function FinalCtaScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      className="h-full w-full"
    >
      <AmbientDataField reducedMotion={reducedMotion} />
    </Canvas>
  );
}

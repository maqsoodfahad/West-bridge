"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function ScrollDrivenRig({
  scrollProgress,
  reducedMotion,
}: {
  scrollProgress: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const crystalARef = useRef<THREE.Mesh>(null);
  const crystalBRef = useRef<THREE.Mesh>(null);
  const crystalCRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 120;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (((i * 73) % 100) / 100 - 0.5) * 14;
      arr[i * 3 + 1] = (((i * 41) % 100) / 100 - 0.5) * 10;
      arr[i * 3 + 2] = (((i * 29) % 100) / 100 - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const s = scrollProgress.current;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        s * Math.PI * 1.4,
        Math.min(1, delta * 4)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        s * 0.55,
        Math.min(1, delta * 4)
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.12 + s * 2.5;
      ringRef.current.rotation.x = 0.7 + s * 0.8;
    }

    if (crystalARef.current) {
      crystalARef.current.rotation.x = t * 0.3 + s * 3.2;
      crystalARef.current.rotation.y = t * 0.25 + s * 2.1;
      crystalARef.current.position.y = Math.sin(t * 0.6 + s * 4) * 0.4 + 1.4;
    }

    if (crystalBRef.current) {
      crystalBRef.current.rotation.x = -t * 0.28 + s * 2.6;
      crystalBRef.current.rotation.z = t * 0.35 - s * 1.8;
      crystalBRef.current.position.y = Math.cos(t * 0.5 + s * 4) * 0.45 - 1.3;
    }

    if (crystalCRef.current) {
      crystalCRef.current.rotation.y = t * 0.32 + s * 3.0;
      crystalCRef.current.position.x = Math.sin(s * Math.PI * 2) * 1.2 + 2.8;
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.02 + s * 0.8;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={ringRef} position={[0, 0, -2]}>
        <torusGeometry args={[3.4, 0.012, 16, 120]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.22} />
      </mesh>

      <mesh ref={crystalARef} position={[-3.2, 1.4, -0.5]}>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color="#F0CF6E"
          emissive="#D4AF37"
          emissiveIntensity={0.45}
          metalness={0.85}
          roughness={0.18}
          transparent
          opacity={0.7}
        />
      </mesh>

      <mesh ref={crystalBRef} position={[3.1, -1.3, -0.8]}>
        <icosahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial
          color="#D4AF37"
          emissive="#F0CF6E"
          emissiveIntensity={0.35}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      <mesh ref={crystalCRef} position={[2.8, 1.8, -1.2]}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial
          color="#FAF9F5"
          emissive="#D4AF37"
          emissiveIntensity={0.4}
          metalness={0.85}
          roughness={0.2}
          transparent
          opacity={0.65}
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
          size={0.038}
          color="#D4AF37"
          transparent
          opacity={0.38}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export function Scroll3DBackdrop({
  scrollProgress,
  reducedMotion,
}: {
  scrollProgress: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.6} color="#FAF9F5" />
      <pointLight position={[4, 4, 4]} intensity={2.2} color="#F0CF6E" />
      <pointLight position={[-4, -4, 3]} intensity={1.6} color="#D4AF37" />
      <ScrollDrivenRig
        scrollProgress={scrollProgress}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}

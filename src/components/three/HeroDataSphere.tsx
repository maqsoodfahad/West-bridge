"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface PointerTarget {
  x: number;
  y: number;
}

interface OrbitalNodeSpec {
  radius: number;
  speed: number;
  phase: number;
  tiltX: number;
  tiltZ: number;
  scale: number;
}

const ORBITAL_NODES: OrbitalNodeSpec[] = [
  { radius: 1.72, speed: 0.42, phase: 0.0, tiltX: 0.45, tiltZ: 0.25, scale: 0.056 },
  { radius: 1.92, speed: -0.35, phase: 1.1, tiltX: -0.55, tiltZ: 0.35, scale: 0.048 },
  { radius: 1.68, speed: 0.5, phase: 2.3, tiltX: 0.2, tiltZ: -0.6, scale: 0.052 },
  { radius: 2.08, speed: 0.31, phase: 3.4, tiltX: -0.35, tiltZ: -0.4, scale: 0.045 },
  { radius: 1.84, speed: -0.44, phase: 4.5, tiltX: 0.65, tiltZ: 0.15, scale: 0.052 },
  { radius: 2.02, speed: 0.38, phase: 5.4, tiltX: -0.25, tiltZ: 0.55, scale: 0.044 },
  { radius: 1.62, speed: -0.48, phase: 0.8, tiltX: 0.5, tiltZ: -0.25, scale: 0.048 },
  { radius: 2.12, speed: 0.28, phase: 2.8, tiltX: -0.6, tiltZ: -0.15, scale: 0.05 },
];

const FRESNEL_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRESNEL_FRAGMENT_SHADER = `
  uniform vec3 uColorInner;
  uniform vec3 uColorRim;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - abs(dot(normal, viewDir)), 2.5);
    vec3 color = mix(uColorInner, uColorRim, fresnel);
    float alpha = clamp(fresnel * 0.78 + 0.05, 0.0, 0.88);
    gl_FragColor = vec4(color, alpha);
  }
`;

function DataSphereRig({
  pointer,
  reducedMotion,
}: {
  pointer: React.MutableRefObject<PointerTarget>;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerPolyRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const prismRefs = useRef<(THREE.Mesh | null)[]>([]);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const particleRef = useRef<THREE.Points>(null);
  const linesGeometryRef = useRef<THREE.BufferGeometry>(null);

  const initialLinePositions = useMemo(() => new Float32Array(16 * 2 * 3), []);
  const nodeCoordsRef = useRef<[number, number, number][]>(
    ORBITAL_NODES.map(() => [0, 0, 0])
  );

  const fresnelUniforms = useMemo(
    () => ({
      uColorInner: { value: new THREE.Color("#7E6015") },
      uColorRim: { value: new THREE.Color("#F0CF6E") },
    }),
    []
  );

  const { particlePositions, particleColors } = useMemo(() => {
    const count = 260;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorA = new THREE.Color("#F0CF6E");
    const colorB = new THREE.Color("#D4AF37");
    const colorC = new THREE.Color("#FAF9F5");

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.48 + ((i * 37) % 100) / 115;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.88;
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const mixColor = i % 5 === 0 ? colorC : i % 2 === 0 ? colorA : colorB;
      colors[i * 3] = mixColor.r;
      colors[i * 3 + 1] = mixColor.g;
      colors[i * 3 + 2] = mixColor.b;
    }
    return { particlePositions: positions, particleColors: colors };
  }, []);

  useFrame((state, delta) => {
    const t = reducedMotion ? 0.5 : state.clock.getElapsedTime();

    if (rootRef.current) {
      const scrollFactor =
        typeof window !== "undefined" ? Math.min(1, window.scrollY / 700) : 0;
      const targetRotY = pointer.current.x * 0.25 + scrollFactor * 0.65;
      const targetRotX = -pointer.current.y * 0.18 + scrollFactor * 0.22;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY + (reducedMotion ? 0 : Math.sin(t * 0.18) * 0.08),
        Math.min(1, delta * 3.5)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 3.5)
      );
    }

    if (!reducedMotion) {
      if (coreRef.current) {
        coreRef.current.rotation.y = t * 0.45;
        coreRef.current.rotation.x = t * 0.22;
        const pulse = 1 + Math.sin(t * 2.1) * 0.06;
        coreRef.current.scale.setScalar(pulse);
      }

      if (innerPolyRef.current) {
        innerPolyRef.current.rotation.y = -t * 0.2;
        innerPolyRef.current.rotation.z = t * 0.12;
      }

      if (ringARef.current) ringARef.current.rotation.z = t * 0.22;
      if (ringBRef.current) ringBRef.current.rotation.z = -t * 0.18;
      if (ringCRef.current) ringCRef.current.rotation.z = t * 0.14;

      if (particleRef.current) {
        particleRef.current.rotation.y = t * 0.065;
        particleRef.current.rotation.x = Math.sin(t * 0.12) * 0.07;
      }

      prismRefs.current.forEach((prism, idx) => {
        if (!prism) return;
        prism.rotation.x = t * (0.35 + idx * 0.1);
        prism.rotation.y = t * (0.45 + idx * 0.08);
      });
    }

    const posAttr = linesGeometryRef.current?.getAttribute("position") as
      | THREE.BufferAttribute
      | undefined;
    const lineArr = posAttr?.array as Float32Array | undefined;

    ORBITAL_NODES.forEach((spec, idx) => {
      const angle = t * spec.speed + spec.phase;
      const x0 = Math.cos(angle) * spec.radius;
      const z0 = Math.sin(angle) * spec.radius;

      const y1 = z0 * Math.sin(spec.tiltX);
      const z1 = z0 * Math.cos(spec.tiltX);
      const x2 = x0 * Math.cos(spec.tiltZ) - y1 * Math.sin(spec.tiltZ);
      const y2 = x0 * Math.sin(spec.tiltZ) + y1 * Math.cos(spec.tiltZ);

      nodeCoordsRef.current[idx][0] = x2;
      nodeCoordsRef.current[idx][1] = y2;
      nodeCoordsRef.current[idx][2] = z1;

      const mesh = nodeRefs.current[idx];
      if (mesh) {
        mesh.position.set(x2, y2, z1);
      }

      if (lineArr) {
        const coreOffset = idx * 6;
        lineArr[coreOffset] = 0;
        lineArr[coreOffset + 1] = 0;
        lineArr[coreOffset + 2] = 0;
        lineArr[coreOffset + 3] = x2;
        lineArr[coreOffset + 4] = y2;
        lineArr[coreOffset + 5] = z1;
      }
    });

    if (lineArr && posAttr) {
      for (let i = 0; i < ORBITAL_NODES.length; i++) {
        const next = (i + 1) % ORBITAL_NODES.length;
        const offset = (ORBITAL_NODES.length + i) * 6;
        const a = nodeCoordsRef.current[i];
        const b = nodeCoordsRef.current[next];
        lineArr[offset] = a[0];
        lineArr[offset + 1] = a[1];
        lineArr[offset + 2] = a[2];
        lineArr[offset + 3] = b[0];
        lineArr[offset + 4] = b[1];
        lineArr[offset + 5] = b[2];
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Central Glowing Digital Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.36, 1]} />
        <meshStandardMaterial
          color="#FFF3CC"
          emissive="#D4AF37"
          emissiveIntensity={2.5}
          roughness={0.15}
          metalness={0.65}
        />
      </mesh>

      {/* Volumetric Core Glow Layers */}
      <mesh>
        <sphereGeometry args={[0.56, 32, 32]} />
        <meshBasicMaterial
          color="#F0CF6E"
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.82, 32, 32]} />
        <meshBasicMaterial
          color="#D4AF37"
          transparent
          opacity={0.1}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle Inner Architectural Cage */}
      <mesh ref={innerPolyRef}>
        <icosahedronGeometry args={[0.98, 1]} />
        <meshBasicMaterial
          color="#F0CF6E"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      {/* Primary Transparent Physical Glass Sphere */}
      <mesh>
        <sphereGeometry args={[1.34, 64, 64]} />
        <meshPhysicalMaterial
          color="#F5E6B8"
          transparent
          opacity={0.18}
          roughness={0.05}
          metalness={0.08}
          reflectivity={1}
          clearcoat={1}
          clearcoatRoughness={0.04}
          ior={1.5}
          depthWrite={false}
        />
      </mesh>

      {/* Smooth Fresnel Glass Rim Shell */}
      <mesh>
        <sphereGeometry args={[1.35, 64, 64]} />
        <shaderMaterial
          vertexShader={FRESNEL_VERTEX_SHADER}
          fragmentShader={FRESNEL_FRAGMENT_SHADER}
          uniforms={fresnelUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Crisp Equatorial Precision Rings */}
      <mesh ref={ringARef} rotation={[1.15, 0.3, 0]}>
        <torusGeometry args={[1.72, 0.009, 16, 128]} />
        <meshBasicMaterial color="#F0CF6E" transparent opacity={0.48} />
      </mesh>

      <mesh ref={ringBRef} rotation={[-0.85, 0.45, 0.2]}>
        <torusGeometry args={[1.94, 0.007, 16, 128]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.52} />
      </mesh>

      <mesh ref={ringCRef} rotation={[0.45, -0.9, 0.4]}>
        <torusGeometry args={[2.14, 0.006, 16, 128]} />
        <meshBasicMaterial color="#FAF9F5" transparent opacity={0.22} />
      </mesh>

      {/* Subtle Floating Metallic Gold Prisms */}
      <Float
        speed={reducedMotion ? 0 : 1.7}
        rotationIntensity={0.35}
        floatIntensity={0.35}
      >
        <mesh
          ref={(el) => {
            prismRefs.current[0] = el;
          }}
          position={[-1.82, 0.25, -0.35]}
        >
          <octahedronGeometry args={[0.13, 0]} />
          <meshStandardMaterial
            color="#F0CF6E"
            emissive="#D4AF37"
            emissiveIntensity={0.75}
            metalness={0.9}
            roughness={0.14}
          />
        </mesh>
      </Float>

      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={0.35}
        floatIntensity={0.35}
      >
        <mesh
          ref={(el) => {
            prismRefs.current[1] = el;
          }}
          position={[1.85, -0.2, -0.4]}
        >
          <octahedronGeometry args={[0.12, 0]} />
          <meshStandardMaterial
            color="#FAF9F5"
            emissive="#F0CF6E"
            emissiveIntensity={0.6}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
      </Float>

      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={0.3}
        floatIntensity={0.3}
      >
        <mesh
          ref={(el) => {
            prismRefs.current[2] = el;
          }}
          position={[0.28, 1.82, -0.3]}
        >
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#F0CF6E"
            emissiveIntensity={0.85}
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>
      </Float>

      {/* Orbiting Luminous Data Nodes */}
      {ORBITAL_NODES.map((spec, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            nodeRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[spec.scale, 16, 16]} />
          <meshStandardMaterial
            color="#FFF5D6"
            emissive="#F0CF6E"
            emissiveIntensity={2.1}
            roughness={0.15}
          />
        </mesh>
      ))}

      {/* Dynamic Connection Lines */}
      <lineSegments>
        <bufferGeometry ref={linesGeometryRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[initialLinePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#D4AF37"
          transparent
          opacity={0.34}
          depthWrite={false}
        />
      </lineSegments>

      {/* Orbiting Glowing Gold & Platinum Particle Cloud */}
      <points ref={particleRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particleColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export function HeroDataSphere({
  pointer,
  reducedMotion,
}: {
  pointer: React.MutableRefObject<PointerTarget>;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.6], fov: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.45} color="#FAF9F5" />
      <pointLight
        position={[0, 0, 0]}
        intensity={4.5}
        color="#F0CF6E"
        distance={8}
      />
      <pointLight position={[4, 3, 4]} intensity={2.6} color="#F0CF6E" />
      <pointLight position={[-4, -3, 3]} intensity={2.0} color="#D4AF37" />
      <directionalLight position={[2, 5, 4]} intensity={1.5} color="#FFFFFF" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={2.8}
          color="#F0CF6E"
          position={[0, 4, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FAF9F5"
          position={[-5, 2, 3]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[4, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#D4AF37"
          position={[5, -2, 2]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[5, 4, 1]}
        />
      </Environment>

      <DataSphereRig pointer={pointer} reducedMotion={reducedMotion} />
    </Canvas>
  );
}

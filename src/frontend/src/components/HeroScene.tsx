import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";

function PhoneMesh() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.4) * 0.25;
      groupRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Phone body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 2.4, 0.12]} />
        <meshStandardMaterial color="#0a0a1a" roughness={0.1} metalness={0.9} />
      </mesh>
      {/* Screen */}
      <mesh position={[0, 0, 0.065]}>
        <boxGeometry args={[1.05, 2.1, 0.01]} />
        <meshStandardMaterial
          color="#1a0a3a"
          roughness={0.0}
          metalness={0.1}
          emissive="#5020a0"
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* Play button */}
      <mesh position={[0, 0, 0.075]}>
        <cylinderGeometry args={[0.22, 0.22, 0.01, 32]} />
        <meshStandardMaterial
          color="#7040e0"
          emissive="#8050ff"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>
      {/* Top notch */}
      <mesh position={[0, 1.1, 0.07]}>
        <capsuleGeometry args={[0.06, 0.2, 4, 8]} />
        <meshStandardMaterial color="#050510" roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );
}

function OrbitRing({
  radius,
  speed,
  color,
  tilt,
}: { radius: number; speed: number; color: string; tilt: number }) {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * speed;
    }
  });
  return (
    <mesh ref={ringRef} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.012, 8, 64]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        roughness={0.3}
        metalness={0.5}
      />
    </mesh>
  );
}

function Particles() {
  const count = 80;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#a070ff" size={0.04} transparent opacity={0.7} />
    </points>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ background: "transparent" }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#8060ff" />
      <pointLight position={[-3, -2, 2]} intensity={1.5} color="#c060ff" />
      <pointLight position={[0, 0, 4]} intensity={1} color="#ffffff" />
      <PhoneMesh />
      <OrbitRing radius={2.2} speed={0.5} color="#7040e0" tilt={Math.PI / 6} />
      <OrbitRing radius={3} speed={-0.3} color="#c060c0" tilt={Math.PI / 3} />
      <OrbitRing radius={1.6} speed={0.8} color="#4080ff" tilt={-Math.PI / 5} />
      <Particles />
    </Canvas>
  );
}

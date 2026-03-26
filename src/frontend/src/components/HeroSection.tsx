import {
  Float,
  MeshWobbleMaterial,
  OrbitControls,
  Stars,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "motion/react";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

const STAT_ITEMS = [
  { key: "price", label: "Rs. 10 Starting" },
  { key: "styles", label: "28+ Styles" },
  { key: "cats", label: "7 Categories" },
];

function FloatingDress() {
  const mesh = useRef<Mesh>(null);
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1.2}>
      <mesh ref={mesh} position={[2.5, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.8, 2.2, 8]} />
        <MeshWobbleMaterial
          color="#ec4899"
          factor={0.1}
          speed={1}
          metalness={0.3}
          roughness={0.3}
        />
      </mesh>
    </Float>
  );
}

function FloatingTee() {
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh position={[-2.5, 0.5, -1]}>
        <boxGeometry args={[1.2, 1.4, 0.15]} />
        <meshStandardMaterial color="#f97316" metalness={0.1} roughness={0.5} />
      </mesh>
    </Float>
  );
}

function FloatingTop() {
  return (
    <Float speed={2.5} rotationIntensity={0.4} floatIntensity={1.0}>
      <mesh position={[0, 2, -0.5]}>
        <capsuleGeometry args={[0.35, 0.8, 8, 16]} />
        <meshStandardMaterial color="#0ea5e9" metalness={0.2} roughness={0.4} />
      </mesh>
    </Float>
  );
}

function OrbitRing({
  radius,
  color,
  speed,
}: { radius: number; color: string; speed: number }) {
  const mesh = useRef<Mesh>(null);
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.getElapsedTime() * speed * 0.5;
      mesh.current.rotation.z = state.clock.getElapsedTime() * speed;
    }
  });
  return (
    <mesh ref={mesh}>
      <torusGeometry args={[radius, 0.03, 8, 80]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        metalness={0.8}
        roughness={0.1}
      />
    </mesh>
  );
}

function CentralOrb() {
  const mesh = useRef<Mesh>(null);
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.getElapsedTime() * 0.3;
      mesh.current.rotation.x =
        Math.sin(state.clock.getElapsedTime() * 0.5) * 0.2;
    }
  });
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1, 2]} />
      <MeshWobbleMaterial
        color="#0f6e73"
        factor={0.15}
        speed={1.5}
        metalness={0.6}
        roughness={0.2}
        emissive="#0f6e73"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

function Scene3D() {
  return (
    <>
      <Stars
        radius={80}
        depth={50}
        count={2000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} color="#00e5ff" intensity={3} />
      <pointLight position={[-5, -3, -3]} color="#ec4899" intensity={2} />
      <pointLight position={[0, 8, 2]} color="#ffffff" intensity={1} />
      <pointLight position={[0, -5, 0]} color="#0f6e73" intensity={2} />
      <CentralOrb />
      <OrbitRing radius={2.2} color="#00e5ff" speed={0.3} />
      <OrbitRing radius={3.0} color="#ec4899" speed={-0.2} />
      <OrbitRing radius={3.8} color="#a78bfa" speed={0.15} />
      <FloatingDress />
      <FloatingTee />
      <FloatingTop />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI * 0.65}
        minPolarAngle={Math.PI * 0.35}
      />
    </>
  );
}

export function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        height: "100vh",
        background:
          "linear-gradient(135deg, #0B1F2D 0%, #0d2438 50%, #071520 100%)",
      }}
    >
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <Canvas camera={{ position: [0, 0, 7], fov: 60 }}>
            <Scene3D />
          </Canvas>
        </Suspense>
      </div>

      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(15,110,115,0.25) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      <div className="absolute inset-0 flex items-center pointer-events-none">
        <div className="container mx-auto px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-xl"
          >
            <div
              className="inline-block text-xs font-bold uppercase tracking-[0.3em] px-4 py-2 rounded-full mb-6"
              style={{
                background: "rgba(15,110,115,0.25)",
                border: "1px solid rgba(0,229,255,0.3)",
                color: "#00e5ff",
              }}
            >
              ✦ NEW COLLECTION 2025
            </div>

            <h1
              className="font-display font-black uppercase leading-none mb-6"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                color: "#ffffff",
                textShadow: "0 0 60px rgba(0,229,255,0.3)",
                letterSpacing: "-0.02em",
              }}
            >
              STYLE
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #00e5ff, #ec4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                BEYOND
              </span>
              <br />
              LIMITS
            </h1>

            <p
              className="text-lg mb-8"
              style={{ color: "rgba(255,255,255,0.7)", maxWidth: "400px" }}
            >
              Discover fashion that speaks to your soul. T-shirts, dresses, tops
              &amp; more — all from just{" "}
              <span style={{ color: "#00e5ff", fontWeight: 700 }}>Rs. 10</span>.
            </p>

            <div className="flex gap-4 pointer-events-auto">
              <motion.a
                href="#products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                data-ocid="hero.primary_button"
                className="teal-btn inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white uppercase tracking-wider text-sm"
              >
                SHOP NOW →
              </motion.a>
              <motion.a
                href="#products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                data-ocid="hero.secondary_button"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm"
                style={{
                  border: "1px solid rgba(255,255,255,0.3)",
                  color: "rgba(255,255,255,0.85)",
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(10px)",
                }}
              >
                VIEW ALL
              </motion.a>
            </div>

            <div className="flex gap-4 mt-10">
              {STAT_ITEMS.map((stat) => (
                <div
                  key={stat.key}
                  className="text-center px-4 py-3 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <div
                    className="text-xs font-semibold"
                    style={{ color: "rgba(255,255,255,0.6)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "rgba(255,255,255,0.4)" }}
      >
        <div className="text-xs uppercase tracking-widest">Scroll</div>
        <div
          className="w-px h-12"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,229,255,0.5), transparent)",
          }}
        />
      </div>
    </section>
  );
}

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { OrbitControls, Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const CarBody = () => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group
        ref={groupRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.05 : 1}
      >
        {/* Main body */}
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[3.2, 0.6, 1.4]} />
          <meshStandardMaterial color={hovered ? "#ff3333" : "#dc2626"} metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Cabin */}
        <mesh position={[0.2, 0.8, 0]}>
          <boxGeometry args={[1.6, 0.5, 1.2]} />
          <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} transparent opacity={0.7} />
        </mesh>

        {/* Hood slope */}
        <mesh position={[-0.9, 0.55, 0]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[1.2, 0.15, 1.3]} />
          <meshStandardMaterial color={hovered ? "#ff3333" : "#dc2626"} metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Trunk slope */}
        <mesh position={[1.2, 0.55, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[0.8, 0.12, 1.3]} />
          <meshStandardMaterial color={hovered ? "#ff3333" : "#dc2626"} metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Front wheel left */}
        <mesh position={[-1, 0, 0.75]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.7} />
        </mesh>
        {/* Front wheel right */}
        <mesh position={[-1, 0, -0.75]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.7} />
        </mesh>
        {/* Rear wheel left */}
        <mesh position={[1, 0, 0.75]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.7} />
        </mesh>
        {/* Rear wheel right */}
        <mesh position={[1, 0, -0.75]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.7} />
        </mesh>

        {/* Headlights */}
        <mesh position={[-1.6, 0.35, 0.45]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
        </mesh>
        <mesh position={[-1.6, 0.35, -0.45]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
        </mesh>

        {/* Tail lights */}
        <mesh position={[1.6, 0.35, 0.45]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={3} />
        </mesh>
        <mesh position={[1.6, 0.35, -0.45]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={3} />
        </mesh>
      </group>
    </Float>
  );
};

const Particles = () => {
  const ref = useRef<THREE.Points>(null);
  const count = 200;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 15;
  }

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#dc2626" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
};

const GroundRing = () => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <mesh ref={ref} position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[2, 2.05, 64]} />
      <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={0.5} transparent opacity={0.4} />
    </mesh>
  );
};

const Car3D = () => {
  return (
    <div className="w-full h-[400px] md:h-[500px]">
      <Canvas camera={{ position: [4, 2, 4], fov: 45 }} dpr={[1, 2]}>
        <fog attach="fog" args={["#0d0d0d", 8, 20]} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
        <pointLight position={[-3, 2, -3]} intensity={0.5} color="#dc2626" />
        <pointLight position={[3, 1, 3]} intensity={0.3} color="#ff6666" />
        <spotLight position={[0, 8, 0]} intensity={0.8} angle={0.3} penumbra={1} color="#ffffff" />

        <CarBody />
        <Particles />
        <GroundRing />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 4}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};

export default Car3D;

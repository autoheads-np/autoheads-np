import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { OrbitControls, Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const CarBody = () => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      // Subtle mouse-based rotation
      groupRef.current.rotation.x += (mousePos.y - groupRef.current.rotation.x) * 0.01;
      groupRef.current.rotation.z += (mousePos.x - groupRef.current.rotation.z) * 0.01;
    }
  });

  const handleMouseMove = (e: any) => {
    const rect = e.target.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group
        ref={groupRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.08 : 1}
        onPointerMove={handleMouseMove}
      >
        {/* Main body with glowing edge */}
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[3.2, 0.6, 1.4]} />
          <meshStandardMaterial 
            color={hovered ? "#ff3333" : "#dc2626"} 
            metalness={0.85} 
            roughness={0.15}
            emissive={hovered ? "#ff0000" : "#330000"}
            emissiveIntensity={hovered ? 0.6 : 0.1}
          />
        </mesh>

        {/* Cabin */}
        <mesh position={[0.2, 0.8, 0]}>
          <boxGeometry args={[1.6, 0.5, 1.2]} />
          <meshStandardMaterial 
            color="#111111" 
            metalness={0.95} 
            roughness={0.05} 
            transparent 
            opacity={0.75}
            emissive="#1a1a1a"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Hood slope */}
        <mesh position={[-0.9, 0.55, 0]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[1.2, 0.15, 1.3]} />
          <meshStandardMaterial 
            color={hovered ? "#ff3333" : "#dc2626"} 
            metalness={0.8} 
            roughness={0.2}
            emissive={hovered ? "#ff0000" : "#330000"}
            emissiveIntensity={hovered ? 0.4 : 0.05}
          />
        </mesh>

        {/* Trunk slope */}
        <mesh position={[1.2, 0.55, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[0.8, 0.12, 1.3]} />
          <meshStandardMaterial 
            color={hovered ? "#ff3333" : "#dc2626"} 
            metalness={0.8} 
            roughness={0.2}
            emissive={hovered ? "#ff0000" : "#330000"}
            emissiveIntensity={hovered ? 0.4 : 0.05}
          />
        </mesh>

        {/* Front wheel left */}
        <mesh position={[-1, 0, 0.75]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.6} />
        </mesh>
        {/* Front wheel right */}
        <mesh position={[-1, 0, -0.75]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.6} />
        </mesh>
        {/* Rear wheel left */}
        <mesh position={[1, 0, 0.75]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.6} />
        </mesh>
        {/* Rear wheel right */}
        <mesh position={[1, 0, -0.75]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.6} />
        </mesh>

        {/* Enhanced Headlights */}
        <mesh position={[-1.6, 0.35, 0.45]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive="#ffffff" 
            emissiveIntensity={hovered ? 3 : 2.5}
          />
        </mesh>
        <mesh position={[-1.6, 0.35, -0.45]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive="#ffffff" 
            emissiveIntensity={hovered ? 3 : 2.5}
          />
        </mesh>

        {/* Enhanced Tail lights - pulsing effect */}
        <mesh position={[1.6, 0.35, 0.45]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial 
            color="#ff0000" 
            emissive="#ff0000" 
            emissiveIntensity={hovered ? 4 : 3}
          />
        </mesh>
        <mesh position={[1.6, 0.35, -0.45]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial 
            color="#ff0000" 
            emissive="#ff0000" 
            emissiveIntensity={hovered ? 4 : 3}
          />
        </mesh>
      </group>
    </Float>
  );
};

const Particles = () => {
  const ref = useRef<THREE.Points>(null);
  const count = 300;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20;
  }

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#dc2626" transparent opacity={0.8} sizeAttenuation />
    </points>
  );
};

const GroundRing = () => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.5;
      ref.current.scale.x = 1 + Math.sin(state.clock.elapsedTime) * 0.1;
      ref.current.scale.y = 1 + Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <mesh ref={ref} position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[2, 2.1, 64]} />
      <meshStandardMaterial 
        color="#dc2626" 
        emissive="#dc2626" 
        emissiveIntensity={0.7} 
        transparent 
        opacity={0.5}
      />
    </mesh>
  );
};

const EnhancedRing = () => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * -0.3;
    }
  });

  return (
    <mesh ref={ref} position={[0, -0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[2.3, 2.35, 64]} />
      <meshStandardMaterial 
        color="#ff6666" 
        emissive="#ff6666" 
        emissiveIntensity={0.5} 
        transparent 
        opacity={0.3}
      />
    </mesh>
  );
};

const Car3D = () => {
  const [isAutoRotate, setIsAutoRotate] = useState(true);

  return (
    <div className="w-full h-[400px] md:h-[500px] relative group cursor-pointer">
      <Canvas 
        camera={{ position: [4, 2, 4], fov: 45 }} 
        dpr={[1, 2]}
        onCreated={(state) => {
          state.camera.position.set(4, 2, 4);
        }}
      >
        <fog attach="fog" args={["#0d0d0d", 8, 25]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-3, 2, -3]} intensity={0.7} color="#dc2626" />
        <pointLight position={[3, 1, 3]} intensity={0.5} color="#ff6666" />
        <spotLight position={[0, 8, 0]} intensity={1} angle={0.4} penumbra={1} color="#ffffff" />

        <CarBody />
        <Particles />
        <GroundRing />
        <EnhancedRing />

        <OrbitControls
          enableZoom={true}
          enablePan={true}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 4}
          autoRotate={isAutoRotate}
          autoRotateSpeed={2}
          zoomSpeed={0.5}
        />
      </Canvas>

      {/* Interactive hint */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
        onMouseEnter={() => setIsAutoRotate(false)}
        onMouseLeave={() => setIsAutoRotate(true)}
      >
        <div className="text-center bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-xs text-primary">
          drag to rotate • scroll to zoom
        </div>
      </div>
    </div>
  );
};

export default Car3D;

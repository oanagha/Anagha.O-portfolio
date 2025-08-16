import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Sphere, Box, Torus, Octahedron, Cone } from '@react-three/drei';
import * as THREE from 'three';

function FloatingPoints() {
  const ref = useRef<THREE.Points>(null!);
  
  const sphere = useMemo(() => {
    const positions = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 8;
      ref.current.rotation.y -= delta / 12;
      ref.current.rotation.z -= delta / 20;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#4CAF50"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
        />
      </Points>
    </group>
  );
}

function TechSkillsGeometry() {
  const meshRefs = [useRef<THREE.Mesh>(null!), useRef<THREE.Mesh>(null!), useRef<THREE.Mesh>(null!)];
  
  useFrame((state) => {
    meshRefs.forEach((ref, index) => {
      if (ref.current) {
        ref.current.rotation.x = state.clock.elapsedTime * (0.1 + index * 0.05);
        ref.current.rotation.y = state.clock.elapsedTime * (0.15 + index * 0.03);
        ref.current.position.y = Math.sin(state.clock.elapsedTime + index * 2) * 0.3;
        ref.current.position.x = Math.cos(state.clock.elapsedTime * 0.5 + index * 2) * 1.5;
      }
    });
  });

  return (
    <>
      <mesh ref={meshRefs[0]} position={[4, 1, -6]}>
        <Box args={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial color="#3B82F6" wireframe opacity={0.15} transparent />
        </Box>
      </mesh>
      
      <mesh ref={meshRefs[1]} position={[-4, -1, -4]}>
        <Octahedron args={[0.6]}>
          <meshStandardMaterial color="#8B5CF6" wireframe opacity={0.12} transparent />
        </Octahedron>
      </mesh>
      
      <mesh ref={meshRefs[2]} position={[2, -2, -8]}>
        <Cone args={[0.5, 1.2, 6]}>
          <meshStandardMaterial color="#F59E0B" wireframe opacity={0.1} transparent />
        </Cone>
      </mesh>
    </>
  );
}

function ExperienceTimeline() {
  const lineRef = useRef<THREE.Mesh>(null!);
  const nodeRefs = [useRef<THREE.Mesh>(null!), useRef<THREE.Mesh>(null!)];
  
  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
    
    nodeRefs.forEach((ref, index) => {
      if (ref.current) {
        ref.current.rotation.y = state.clock.elapsedTime * (0.5 + index * 0.2);
        ref.current.position.y = Math.sin(state.clock.elapsedTime * 2 + index * Math.PI) * 0.2;
      }
    });
  });

  return (
    <group position={[-6, 0, -5]}>
      <mesh ref={lineRef}>
        <cylinderGeometry args={[0.02, 0.02, 4, 8]} />
        <meshStandardMaterial color="#10B981" opacity={0.6} transparent />
      </mesh>
      
      <mesh ref={nodeRefs[0]} position={[0, 1.5, 0]}>
        <Sphere args={[0.15]}>
          <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={0.3} />
        </Sphere>
      </mesh>
      
      <mesh ref={nodeRefs[1]} position={[0, -1.5, 0]}>
        <Sphere args={[0.12]}>
          <meshStandardMaterial color="#059669" emissive="#059669" emissiveIntensity={0.2} />
        </Sphere>
      </mesh>
    </group>
  );
}

function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.8;
      meshRef.current.position.z = -5 + Math.sin(state.clock.elapsedTime * 0.5) * 1;
    }
  });

  return (
    <mesh ref={meshRef} position={[5, 0, -5]}>
      <icosahedronGeometry args={[1.2, 1]} />
      <meshStandardMaterial 
        color="#4CAF50" 
        wireframe 
        opacity={0.15} 
        transparent 
        emissive="#4CAF50"
        emissiveIntensity={0.1}
      />
    </mesh>
  );
}

function FloatingTorus() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.25;
      meshRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 3;
      meshRef.current.position.y = 2 + Math.cos(state.clock.elapsedTime * 0.3) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={[-3, 2, -3]}>
      <Torus args={[1.2, 0.4, 16, 100]}>
        <meshStandardMaterial 
          color="#4CAF50" 
          wireframe 
          opacity={0.12} 
          transparent 
          emissive="#4CAF50"
          emissiveIntensity={0.05}
        />
      </Torus>
    </mesh>
  );
}

function OrbitingParticles() {
  const groupRef = useRef<THREE.Group>(null!);
  const particleRefs = [useRef<THREE.Mesh>(null!), useRef<THREE.Mesh>(null!), useRef<THREE.Mesh>(null!)];
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
    
    particleRefs.forEach((ref, index) => {
      if (ref.current) {
        const radius = 4 + index;
        const speed = 0.5 + index * 0.2;
        const angle = state.clock.elapsedTime * speed + (index * Math.PI * 2) / 3;
        
        ref.current.position.x = Math.cos(angle) * radius;
        ref.current.position.z = Math.sin(angle) * radius;
        ref.current.position.y = Math.sin(state.clock.elapsedTime + index) * 0.5;
        ref.current.rotation.x += 0.01;
        ref.current.rotation.y += 0.02;
      }
    });
  });

  return (
    <group ref={groupRef} position={[0, 0, -10]}>
      {particleRefs.map((ref, index) => (
        <mesh key={index} ref={ref}>
          <Sphere args={[0.1]}>
            <meshStandardMaterial 
              color={["#FF6B6B", "#4ECDC4", "#45B7D1"][index]} 
              emissive={["#FF6B6B", "#4ECDC4", "#45B7D1"][index]}
              emissiveIntensity={0.4}
            />
          </Sphere>
        </mesh>
      ))}
    </group>
  );
}

const ThreeBackground = () => {
  return (
    <div className="fixed inset-0 -z-50 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.4} color="#4CAF50" />
        <pointLight position={[-10, -10, -10]} intensity={0.2} color="#3B82F6" />
        <spotLight position={[0, 10, 0]} intensity={0.3} color="#8B5CF6" angle={0.3} />
        
        <FloatingPoints />
        <FloatingGeometry />
        <FloatingTorus />
        <TechSkillsGeometry />
        <ExperienceTimeline />
        <OrbitingParticles />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
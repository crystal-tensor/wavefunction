// @ts-nocheck
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { OrbitControls, Text, Line, Trail } from '@react-three/drei';
import * as THREE from 'three';

// Extend Three.js elements for R3F
extend({ ArrowHelper: THREE.ArrowHelper });

// Fix for missing JSX types in this environment
declare global {
  namespace JSX {
    interface IntrinsicElements {
      arrowHelper: any;
      group: any;
      mesh: any;
      sphereGeometry: any;
      meshBasicMaterial: any;
      ambientLight: any;
      pointLight: any;
    }
  }
}

interface BlochSphereProps {
  x: number;
  y: number;
  z: number;
  size?: number;
  showTrail?: boolean;
}

const BlochSphereContent: React.FC<BlochSphereProps> = ({ x, y, z, size = 2, showTrail = true }) => {
  // Mapping Bloch coordinates to Three.js coordinates
  // Bloch Z (Up) -> Three Y
  // Bloch X (Right) -> Three X
  // Bloch Y (Depth) -> Three -Z
  
  const threeVec = new THREE.Vector3(x, z, -y);
  
  const arrowLength = Math.sqrt(x*x + y*y + z*z);
  const normalizedVec = threeVec.clone().normalize();
  
  // Origin
  const origin = new THREE.Vector3(0, 0, 0);

  // Use a ref for the arrow tip to attach trail
  const arrowTipRef = useRef<THREE.Object3D>(null);

  useFrame(() => {
    if (arrowTipRef.current) {
        // Position the trail emitter at the tip of the arrow
        // The arrowHelper points from origin to direction * length
        // We can manually set the position of the trail object
        const tipPos = normalizedVec.clone().multiplyScalar(arrowLength);
        arrowTipRef.current.position.copy(tipPos);
    }
  });

  return (
    <group scale={size}>
      {/* Sphere (Wireframe) */}
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#e2e8f0" wireframe opacity={0.3} transparent />
      </mesh>
      
      {/* Inner Sphere (Transparent for depth) */}
      <mesh>
        <sphereGeometry args={[0.98, 32, 32]} />
        <meshBasicMaterial color="#f1f5f9" opacity={0.1} transparent />
      </mesh>

      {/* Axes */}
      {/* Z Axis (Up/Down) - |0> and |1> */}
      <Line points={[new THREE.Vector3(0, -1.2, 0), new THREE.Vector3(0, 1.2, 0)]} color="#94a3b8" lineWidth={1} />
      <Text position={[0, 1.3, 0]} fontSize={0.2} color="#475569">|0⟩</Text>
      <Text position={[0, -1.3, 0]} fontSize={0.2} color="#475569">|1⟩</Text>

      {/* X Axis (Left/Right) - |+> and |-> */}
      <Line points={[new THREE.Vector3(-1.2, 0, 0), new THREE.Vector3(1.2, 0, 0)]} color="#94a3b8" lineWidth={1} />
      <Text position={[1.3, 0, 0]} fontSize={0.2} color="#475569">|+⟩</Text>
      <Text position={[-1.3, 0, 0]} fontSize={0.2} color="#475569">|-⟩</Text>

      {/* Y Axis (In/Out) - |i> and |-i> */}
      <Line points={[new THREE.Vector3(0, 0, -1.2), new THREE.Vector3(0, 0, 1.2)]} color="#94a3b8" lineWidth={1} />
      <Text position={[0, 0, 1.3]} fontSize={0.2} color="#475569">|i⟩</Text>
      <Text position={[0, 0, -1.3]} fontSize={0.2} color="#475569">|-i⟩</Text>
      
      {/* State Vector Arrow */}
      {arrowLength > 0.01 && (
        <arrowHelper args={[normalizedVec, origin, arrowLength, 0xf43f5e, 0.2, 0.1]} />
      )}

      {/* Trail - attached to an invisible object that moves with the arrow tip */}
      {showTrail && (
        <group>
            <mesh ref={arrowTipRef} visible={false}>
                <boxGeometry args={[0.01, 0.01, 0.01]} />
                <meshBasicMaterial color="red" />
            </mesh>
            <Trail
                width={2}
                length={10}
                color={'#f43f5e'}
                attenuation={(t) => t * t}
                target={arrowTipRef}
            />
        </group>
      )}
    </group>
  );
};

const BlochSphere: React.FC<BlochSphereProps> = (props) => {
  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [2.5, 2, 2.5], fov: 40 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <BlochSphereContent {...props} />
        <OrbitControls enableZoom={true} enablePan={false} autoRotate={false} minDistance={2} maxDistance={10} />
      </Canvas>
    </div>
  );
};

export default BlochSphere;

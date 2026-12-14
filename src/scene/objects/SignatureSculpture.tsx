import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';

/**
 * Procedural signature sculpture: a polished gold ring + inner core that
 * evolves with scroll — ring (hero) -> connected node constellation (middle)
 * -> calm ring again (contact). Node positions are interpolated between a
 * ring layout and a sphere layout; no external model is downloaded.
 */
export function SignatureSculpture({ nodes, shadows }: { nodes: number; shadows: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const nodeMesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const layouts = useMemo(() => {
    const ringPos: THREE.Vector3[] = [];
    const spherePos: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodes; i++) {
      const a = (i / nodes) * Math.PI * 2;
      ringPos.push(new THREE.Vector3(Math.cos(a) * 2.35, Math.sin(a) * 2.35, 0));
      const y = 1 - (i / Math.max(1, nodes - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      spherePos.push(
        new THREE.Vector3(Math.cos(theta) * r * 2.1, y * 2.1, Math.sin(theta) * r * 2.1),
      );
    }
    return { ringPos, spherePos };
  }, [nodes]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = scrollState.progress;
    // Morph factor: 0 at hero, 1 mid-page, back to 0 near contact.
    const morph = Math.sin(Math.min(1, p * 1.15) * Math.PI);
    const g = group.current;
    if (g) {
      const targetX = THREE.MathUtils.lerp(2.6, -2.8, Math.min(1, p * 1.6)) + (p > 0.8 ? (p - 0.8) * 14 : 0);
      g.position.x = THREE.MathUtils.damp(g.position.x, window.innerWidth < 900 ? 0 : targetX, 2.2, delta);
      g.position.y = THREE.MathUtils.damp(g.position.y, Math.sin(p * Math.PI * 2) * 0.35, 2.2, delta);
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, scrollState.pointerX * 0.35 + p * Math.PI * 1.5, 2, delta);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, scrollState.pointerY * 0.22, 2, delta);
      const s = window.innerWidth < 900 ? 0.72 : 1;
      g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, s, 3, delta));
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.12;
      ring.current.rotation.x = Math.sin(t * 0.25) * 0.35 + morph * 0.9;
    }
    if (ring2.current) {
      ring2.current.rotation.z = -t * 0.09;
      ring2.current.rotation.y = Math.cos(t * 0.2) * 0.5 + morph * 1.2;
    }
    if (core.current) {
      core.current.rotation.y = t * 0.3;
      core.current.rotation.x = t * 0.18;
      const pulse = 1 + Math.sin(t * 1.4) * 0.04;
      core.current.scale.setScalar(pulse * (1 - morph * 0.25));
    }
    if (nodeMesh.current) {
      for (let i = 0; i < nodes; i++) {
        const a = layouts.ringPos[i];
        const b = layouts.spherePos[i];
        dummy.position.set(
          THREE.MathUtils.lerp(a.x, b.x, morph),
          THREE.MathUtils.lerp(a.y, b.y, morph) + Math.sin(t * 0.8 + i) * 0.03,
          THREE.MathUtils.lerp(a.z, b.z, morph),
        );
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        nodeMesh.current.setMatrixAt(i, dummy.matrix);
      }
      nodeMesh.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={group} position={[2.6, 0, 0]}>
      <mesh ref={ring} castShadow={shadows}>
        <torusGeometry args={[2.35, 0.055, 32, 180]} />
        <meshPhysicalMaterial
          color="#d5b67a"
          metalness={1}
          roughness={0.22}
          clearcoat={0.6}
          clearcoatRoughness={0.3}
          emissive="#3a2a0e"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[1.85, 0.028, 24, 160]} />
        <meshPhysicalMaterial color="#7cc8d9" metalness={1} roughness={0.3} emissive="#0d2b33" emissiveIntensity={0.5} />
      </mesh>
      <mesh ref={core} castShadow={shadows}>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshPhysicalMaterial
          color="#ecd3a0"
          metalness={1}
          roughness={0.16}
          flatShading
          emissive="#4a340f"
          emissiveIntensity={0.45}
        />
      </mesh>
      <instancedMesh ref={nodeMesh} args={[undefined, undefined, nodes]} frustumCulled={false}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#ecd3a0" emissive="#d5b67a" emissiveIntensity={1.6} roughness={0.3} metalness={0.6} />
      </instancedMesh>
    </group>
  );
}

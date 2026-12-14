import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../scrollState';

/**
 * Decorative luminous spline behind the sculpture; a travelling light point
 * follows it as the visitor scrolls (career-path motif). The real timeline
 * is HTML — this layer is purely decorative.
 */
export function CareerPath() {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-7, -3.4, -3.5),
        new THREE.Vector3(-3.5, -1.2, -2.5),
        new THREE.Vector3(0, -2.2, -3),
        new THREE.Vector3(3.5, 0.4, -2.5),
        new THREE.Vector3(7, 2.6, -3.5),
      ]),
    [],
  );
  const lineGeometry = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(curve.getPoints(140)),
    [curve],
  );
  const traveller = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (traveller.current) {
      const pos = curve.getPointAt(Math.min(0.999, scrollState.progress));
      traveller.current.position.copy(pos);
    }
  });

  return (
    <group>
      {/* @ts-expect-error three line element */}
      <line geometry={lineGeometry}>
        <lineBasicMaterial color="#d5b67a" transparent opacity={0.28} />
      </line>
      <mesh ref={traveller}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#ecd3a0" emissive="#d5b67a" emissiveIntensity={2.4} />
      </mesh>
    </group>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import type { ResolvedQuality } from '../../types';
import { QUALITY_SETTINGS, QualityGovernor } from '../../lib/quality';
import { SignatureSculpture } from '../objects/SignatureSculpture';
import { Particles } from '../objects/Particles';
import { CareerPath } from '../objects/CareerPath';
import { scrollState } from '../scrollState';

function CameraRig() {
  useFrame((state, delta) => {
    const cam = state.camera;
    const p = scrollState.progress;
    const targetZ = THREE.MathUtils.lerp(9.5, 7.6, Math.sin(p * Math.PI));
    cam.position.z = THREE.MathUtils.damp(cam.position.z, targetZ, 2, delta);
    cam.position.x = THREE.MathUtils.damp(cam.position.x, scrollState.pointerX * 0.55, 2.5, delta);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, -scrollState.pointerY * 0.35, 2.5, delta);
    cam.lookAt(0, 0, 0);
  });
  return null;
}

function FrameSampler({
  enabled,
  tier,
  onTier,
}: {
  enabled: boolean;
  tier: ResolvedQuality;
  onTier: (t: ResolvedQuality) => void;
}) {
  const governor = useRef(new QualityGovernor(tier));
  const acc = useRef({ time: 0, frames: 0 });
  useEffect(() => {
    governor.current = new QualityGovernor(tier);
  }, [tier]);
  useFrame((_, delta) => {
    if (!enabled) return;
    acc.current.time += delta * 1000;
    acc.current.frames += 1;
    if (acc.current.frames >= 90) {
      const avg = acc.current.time / acc.current.frames;
      acc.current = { time: 0, frames: 0 };
      const next = governor.current.sample(avg);
      if (next !== tier) onTier(next);
    }
  });
  return null;
}

function ContextGuard({ onLost }: { onLost: () => void }) {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const canvas = gl.domElement;
    const handler = (e: Event) => {
      e.preventDefault();
      onLost();
    };
    canvas.addEventListener('webglcontextlost', handler);
    return () => canvas.removeEventListener('webglcontextlost', handler);
  }, [gl, onLost]);
  return null;
}

export default function WebGLScene({
  quality,
  autoAdapt,
  onAutoTier,
  onContextLost,
}: {
  quality: ResolvedQuality;
  autoAdapt: boolean;
  onAutoTier: (t: ResolvedQuality) => void;
  onContextLost: () => void;
}) {
  const settings = QUALITY_SETTINGS[quality];
  const [visible, setVisible] = useState(!document.hidden);

  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return (
    <div className="scene-layer" aria-hidden="true">
      <Canvas
        dpr={settings.dpr}
        shadows={settings.shadows}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 9.5], fov: 45, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
      >
        <fog attach="fog" args={['#080b12', 11, 24]} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[6, 8, 6]} intensity={1.6} color="#fff2d9" castShadow={settings.shadows} />
        <pointLight position={[-7, -3, 4]} intensity={22} color="#7cc8d9" />
        <pointLight position={[7, 3, 3]} intensity={16} color="#d5b67a" />
        <SignatureSculpture nodes={settings.nodes} shadows={settings.shadows} />
        <Particles count={settings.particles} />
        <CareerPath />
        {/* Procedural environment reflections — rendered locally, no remote HDRI fetch. */}
        <Environment resolution={128}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer form="circle" intensity={4} position={[0, 5, -9]} scale={2} />
            <Lightformer intensity={2} position={[-5, 1, -1]} scale={[3, 0.6]} color="#d5b67a" />
            <Lightformer intensity={2} position={[5, -1, -1]} scale={[3, 0.6]} color="#7cc8d9" />
            <Lightformer intensity={1.4} position={[0, 4, 6]} scale={[4, 1]} color="#fff2d9" />
          </group>
        </Environment>
        <CameraRig />
        <FrameSampler enabled={autoAdapt} tier={quality} onTier={onAutoTier} />
        <ContextGuard onLost={onContextLost} />
        {settings.postProcessing && (
          <EffectComposer multisampling={0}>
            <>
              <Bloom intensity={0.55} luminanceThreshold={0.32} luminanceSmoothing={0.25} mipmapBlur />
              <Vignette darkness={0.55} offset={0.28} />
            </>
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}

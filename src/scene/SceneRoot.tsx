import { Suspense, lazy, useEffect, useState } from 'react';
import { useApp } from '../app/providers';
import { StaticScene } from './renderer/StaticScene';
import { installScrollTracking } from './scrollState';

const WebGLScene = lazy(() => import('./renderer/WebGLScene'));

/**
 * One shared WebGL canvas behind the whole page. The 3D bundle is lazy-loaded
 * after first paint; static/reduced-motion/light-theme visitors never download it.
 */
export function SceneRoot() {
  const { resolvedQuality, qualityChoice, setAutoQuality, motionOn } = useApp();
  const [contextLost, setContextLost] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => installScrollTracking(), []);
  useEffect(() => {
    const id = window.requestIdleCallback
      ? window.requestIdleCallback(() => setReady(true), { timeout: 1200 })
      : window.setTimeout(() => setReady(true), 350);
    return () => {
      if (window.cancelIdleCallback && typeof id === 'number') window.cancelIdleCallback(id);
      window.clearTimeout(id as number);
    };
  }, []);

  if (!motionOn || resolvedQuality === 'static' || contextLost) return <StaticScene />;
  if (!ready) return <StaticScene />;

  return (
    <Suspense fallback={<StaticScene />}>
      <WebGLScene
        quality={resolvedQuality}
        autoAdapt={qualityChoice === 'auto'}
        onAutoTier={setAutoQuality}
        onContextLost={() => setContextLost(true)}
      />
    </Suspense>
  );
}

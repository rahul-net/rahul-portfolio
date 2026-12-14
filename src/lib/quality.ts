import type { QualityTier, ResolvedQuality } from '../types';

export interface QualitySettings {
  dpr: [number, number];
  particles: number;
  nodes: number;
  postProcessing: boolean;
  shadows: boolean;
}

export const QUALITY_SETTINGS: Record<ResolvedQuality, QualitySettings> = {
  high: { dpr: [1, 1.75], particles: 6000, nodes: 90, postProcessing: true, shadows: true },
  balanced: { dpr: [1, 1.5], particles: 2500, nodes: 60, postProcessing: false, shadows: false },
  low: { dpr: [1, 1], particles: 700, nodes: 36, postProcessing: false, shadows: false },
  static: { dpr: [1, 1], particles: 0, nodes: 0, postProcessing: false, shadows: false },
};

const ORDER: ResolvedQuality[] = ['static', 'low', 'balanced', 'high'];

/** Initial auto tier: conservative on small screens / low core counts. */
export function initialAutoQuality(env: {
  width: number;
  hardwareConcurrency: number;
  deviceMemory?: number;
}): ResolvedQuality {
  if (env.width < 640) return 'low';
  if (env.hardwareConcurrency <= 4 || (env.deviceMemory !== undefined && env.deviceMemory <= 4)) {
    return 'balanced';
  }
  return 'high';
}

/**
 * Frame-time based adaptation with hysteresis: only step down after sustained
 * slow frames, only step up after sustained fast frames.
 */
export class QualityGovernor {
  private slowStreak = 0;
  private fastStreak = 0;
  constructor(private current: ResolvedQuality) {}

  get tier(): ResolvedQuality {
    return this.current;
  }

  /** Feed an average frame time in ms; returns the (possibly new) tier. */
  sample(avgFrameMs: number): ResolvedQuality {
    if (avgFrameMs > 26) {
      this.slowStreak += 1;
      this.fastStreak = 0;
    } else if (avgFrameMs < 13) {
      this.fastStreak += 1;
      this.slowStreak = 0;
    } else {
      this.slowStreak = 0;
      this.fastStreak = 0;
    }
    const idx = ORDER.indexOf(this.current);
    if (this.slowStreak >= 3 && idx > 1) {
      this.current = ORDER[idx - 1];
      this.slowStreak = 0;
    } else if (this.fastStreak >= 6 && idx < ORDER.length - 1) {
      this.current = ORDER[idx + 1];
      this.fastStreak = 0;
    }
    return this.current;
  }
}

export function resolveQuality(
  choice: QualityTier,
  auto: ResolvedQuality,
  motionAllowed: boolean,
): ResolvedQuality {
  if (!motionAllowed) return 'static';
  return choice === 'auto' ? auto : choice;
}

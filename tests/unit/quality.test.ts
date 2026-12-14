import { describe, expect, it } from 'vitest';
import { initialAutoQuality, QualityGovernor, resolveQuality } from '../../src/lib/quality';
import { motionAllowed } from '../../src/animation/motionPolicy';

describe('quality tiers', () => {
  it('starts conservatively on mobile', () => {
    expect(initialAutoQuality({ width: 390, hardwareConcurrency: 8 })).toBe('low');
    expect(initialAutoQuality({ width: 1440, hardwareConcurrency: 8 })).toBe('high');
    expect(initialAutoQuality({ width: 1024, hardwareConcurrency: 4 })).toBe('balanced');
  });

  it('governor steps down only after sustained slow frames', () => {
    const g = new QualityGovernor('high');
    expect(g.sample(40)).toBe('high');
    expect(g.sample(40)).toBe('high');
    expect(g.sample(40)).toBe('balanced');
  });

  it('governor never drops below low via adaptation', () => {
    const g = new QualityGovernor('low');
    for (let i = 0; i < 10; i++) g.sample(60);
    expect(g.tier).toBe('low');
  });

  it('reduced motion forces static', () => {
    expect(resolveQuality('high', 'high', false)).toBe('static');
    expect(resolveQuality('auto', 'balanced', true)).toBe('balanced');
  });
});

describe('motion policy', () => {
  it('OS reduced-motion wins by default', () => {
    expect(motionAllowed('system', true)).toBe(false);
    expect(motionAllowed('system', false)).toBe(true);
  });
  it('explicit user choice overrides', () => {
    expect(motionAllowed('on', true)).toBe(true);
    expect(motionAllowed('off', false)).toBe(false);
  });
});

/**
 * Motion policy: OS reduced-motion wins by default. The user may explicitly
 * override via the header motion toggle, which is persisted locally.
 */
export type MotionPreference = 'system' | 'on' | 'off';

export function motionAllowed(pref: MotionPreference, osReduced: boolean): boolean {
  if (pref === 'on') return true;
  if (pref === 'off') return false;
  return !osReduced;
}

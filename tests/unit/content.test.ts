import { describe, expect, it } from 'vitest';
import { profile } from '../../src/content/profile';
import { experience } from '../../src/content/experience';
import { skillGroups } from '../../src/content/skills';
import { projects } from '../../src/content/projects';
import { dictionaries } from '../../src/i18n';

describe('content integrity', () => {
  it('profile has name, role and real contact links', () => {
    expect(profile.name).toBe('Rahul Devdas');
    expect(profile.role.en).toContain('Hospitality');
    for (const social of profile.socials) {
      expect(social.url.startsWith('https://')).toBe(true);
    }
  });

  it('CV and portrait are honestly absent until supplied', () => {
    expect(profile.cvPath).toBeNull();
    expect(profile.portraitPath).toBeNull();
  });

  it('experience lists current Seychelles role first', () => {
    expect(experience[0].employer).toBe('Constance Lemuria Resort');
    expect(experience[0].current).toBe(true);
    expect(experience[1].employer).toBe('The Peninsula Chittagong');
  });

  it('skills have no invented percentages', () => {
    for (const group of skillGroups) {
      for (const skill of group.skills) {
        expect(skill.en).not.toMatch(/\d+\s*%/);
        expect(skill.bn.length).toBeGreaterThan(0);
      }
    }
  });

  it('only live projects carry demo URLs; no placeholder links', () => {
    for (const project of projects) {
      if (project.demoUrl) {
        expect(project.demoUrl.startsWith('https://')).toBe(true);
        expect(project.status).toBe('live');
      }
      if (project.repoUrl) expect(project.repoUrl.startsWith('https://')).toBe(true);
      expect(project.description.bn.length).toBeGreaterThan(0);
    }
    const legends = projects.find((p) => p.id === 'legends-bangla');
    expect(legends?.status).toBe('live');
    expect(legends?.demoUrl).toContain('facebook.com');
  });

  it('dictionaries have identical key structure', () => {
    const keys = (obj: unknown, prefix = ''): string[] =>
      Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
        typeof v === 'string' ? [`${prefix}${k}`] : keys(v, `${prefix}${k}.`),
      );
    expect(keys(dictionaries.bn).sort()).toEqual(keys(dictionaries.en).sort());
  });
});

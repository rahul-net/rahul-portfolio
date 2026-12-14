import { useApp } from '../../app/providers';
import { skillGroups } from '../../content/skills';
import { pick } from '../../i18n';

export function Skills() {
  const { t, locale } = useApp();
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <h2 id="skills-title" className="section-title reveal">{t.skills.title}</h2>
      <p className="section-note reveal">{t.skills.note}</p>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.id} className="card reveal">
            <h3>{pick(group.title, locale)}</h3>
            <ul className="skill-tags">
              {group.skills.map((skill, i) => (
                <li key={i}>{pick(skill, locale)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

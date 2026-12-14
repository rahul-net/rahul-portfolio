import { Download, Printer } from 'lucide-react';
import { useApp } from '../../app/providers';
import { profile } from '../../content/profile';
import { experience } from '../../content/experience';
import { skillGroups } from '../../content/skills';
import { projects } from '../../content/projects';
import { pick } from '../../i18n';
import { publicAsset } from '../../lib/assets';

/** Recruiter quick view: concise semantic HTML resume, independent of the 3D canvas. */
export function Resume() {
  const { t, locale } = useApp();
  return (
    <section id="resume" className="section" aria-labelledby="resume-title">
      <h2 id="resume-title" className="section-title reveal">{t.resume.title}</h2>
      <div className="card resume-sheet reveal">
        <h3>{profile.name}</h3>
        <p style={{ margin: 0 }}>
          {pick(profile.role, locale)} · {pick(profile.location, locale)}
        </p>
        <h3>{t.resume.summary}</h3>
        <p style={{ margin: 0 }}>{pick(profile.summary, locale)}</p>
        <h3>{t.resume.experience}</h3>
        {experience.map((job) => (
          <p key={job.id} style={{ margin: '0 0 0.8rem' }}>
            <strong>{pick(job.role, locale)}</strong> — {job.employer}, {pick(job.location, locale)}
            <br />
            <span style={{ color: 'var(--text-2)' }}>
              {pick(job.start, locale)} — {pick(job.end, locale)}
            </span>
          </p>
        ))}
        <h3>{t.resume.skills}</h3>
        {skillGroups.map((group) => (
          <p key={group.id} style={{ margin: '0 0 0.5rem' }}>
            <strong>{pick(group.title, locale)}:</strong>{' '}
            {group.skills.map((s) => pick(s, locale)).join(', ')}
          </p>
        ))}
        <h3>{t.resume.projects}</h3>
        <p style={{ margin: 0 }}>
          {projects.map((p) => `${p.name} (${t.projects.status[p.status]})`).join(' · ')}
        </p>
        <h3>{t.resume.contact}</h3>
        <p style={{ margin: 0 }}>
          {profile.email}
          {profile.socials.map((s) => (
            <span key={s.id}>
              {' · '}
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {pick(s.label, locale)}
              </a>
            </span>
          ))}
        </p>
        <div className="resume-actions">
          {profile.cvPath ? (
            <a className="btn btn-primary" href={publicAsset(profile.cvPath)} download>
              <Download size={17} aria-hidden="true" />
              {t.resume.downloadCv}
            </a>
          ) : (
            <p className="cv-note" style={{ margin: 0 }}>{t.resume.cvUnavailable}</p>
          )}
          <button className="btn" onClick={() => window.print()}>
            <Printer size={17} aria-hidden="true" />
            {t.resume.print}
          </button>
        </div>
      </div>
    </section>
  );
}

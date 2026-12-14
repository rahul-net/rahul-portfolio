import { MapPin, CalendarDays } from 'lucide-react';
import { useApp } from '../../app/providers';
import { experience } from '../../content/experience';
import { pick } from '../../i18n';

export function Experience() {
  const { t, locale } = useApp();
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title reveal">{t.experience.title}</h2>
      <div className="timeline">
        {experience.map((job) => (
          <article key={job.id} className="timeline-item reveal">
            <div className="card">
              <h3>
                {pick(job.role, locale)}
                {job.current && <span className="current-badge">{t.experience.present}</span>}
              </h3>
              <p className="employer" style={{ margin: '0.3rem 0 0' }}>{job.employer}</p>
              <p className="meta">
                <span>
                  <CalendarDays size={14} aria-hidden="true" /> {pick(job.start, locale)} — {pick(job.end, locale)}
                </span>
                <span>
                  <MapPin size={14} aria-hidden="true" /> {pick(job.location, locale)}
                </span>
              </p>
              <ul>
                {job.responsibilities.map((r, i) => (
                  <li key={i}>{pick(r, locale)}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

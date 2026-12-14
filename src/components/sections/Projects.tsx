import { useRef, useState } from 'react';
import { ExternalLink, Code, X } from 'lucide-react';
import { useApp } from '../../app/providers';
import { projects } from '../../content/projects';
import { pick } from '../../i18n';
import type { Project, ProjectCategory } from '../../types';
import { isFinePointer } from '../../lib/capabilities';

type Filter = 'all' | ProjectCategory;

function tilt(e: React.MouseEvent<HTMLElement>) {
  if (!isFinePointer()) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
  const y = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
  el.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateY(-3px)`;
}
function untilt(e: React.MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform = '';
}

export function Projects() {
  const { t, locale, motionOn } = useApp();
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const visible = projects.filter((p) => filter === 'all' || p.category === filter);
  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: t.projects.filterAll },
    { id: 'web', label: t.projects.filterWeb },
    { id: 'android', label: t.projects.filterAndroid },
    { id: 'creative', label: t.projects.filterCreative },
  ];

  const openDialog = (project: Project, trigger: HTMLElement) => {
    lastTrigger.current = trigger;
    setSelected(project);
    requestAnimationFrame(() => dialogRef.current?.showModal());
  };
  const closeDialog = () => {
    dialogRef.current?.close();
    setSelected(null);
    lastTrigger.current?.focus();
  };

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <h2 id="projects-title" className="section-title reveal">{t.projects.title}</h2>
      <p className="section-note reveal">{t.projects.note}</p>
      <div className="filter-row reveal" role="group" aria-label={t.projects.title}>
        {filters.map((f) => (
          <button
            key={f.id}
            className="filter-btn"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="projects-grid">
        {visible.map((project) => (
          <article
            key={project.id}
            className="card project-card reveal revealed"
            onMouseMove={motionOn ? tilt : undefined}
            onMouseLeave={motionOn ? untilt : undefined}
          >
            <div className="project-top">
              <h3>{project.name}</h3>
              <span className={`status-badge${project.status === 'live' ? ' status-live' : ''}`}>
                {t.projects.status[project.status]}
              </span>
            </div>
            <p>{pick(project.description, locale)}</p>
            <div className="tech-row">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <div className="project-actions">
              <button
                className="link-btn"
                onClick={(e) => openDialog(project, e.currentTarget)}
                aria-haspopup="dialog"
              >
                {t.projects.viewDetails}
              </button>
              {project.demoUrl && (
                <a className="link-btn" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={15} aria-hidden="true" />
                  {t.projects.visitLive}
                </a>
              )}
              {project.repoUrl && (
                <a className="link-btn" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  <Code size={15} aria-hidden="true" />
                  {t.projects.viewRepo}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onClose={() => {
          setSelected(null);
          lastTrigger.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDialog();
        }}
      >
        {selected && (
          <>
            <button className="control-btn dialog-close" onClick={closeDialog} aria-label={t.projects.closeDetails}>
              <X size={18} aria-hidden="true" />
            </button>
            <h3 id="project-dialog-title">{selected.name}</h3>
            <span className={`status-badge${selected.status === 'live' ? ' status-live' : ''}`}>
              {t.projects.status[selected.status]}
            </span>
            <p style={{ color: 'var(--text-2)' }}>{pick(selected.description, locale)}</p>
            <dl>
              <dt>{t.projects.purpose}</dt>
              <dd>{pick(selected.purpose, locale)}</dd>
              <dt>{t.projects.role}</dt>
              <dd>{pick(selected.role, locale)}</dd>
              <dt>{t.projects.technologies}</dt>
              <dd>{selected.technologies.join(' · ')}</dd>
            </dl>
            <div className="project-actions" style={{ marginTop: '1.4rem' }}>
              {selected.demoUrl && (
                <a className="link-btn" href={selected.demoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={15} aria-hidden="true" />
                  {t.projects.visitLive}
                </a>
              )}
              {selected.repoUrl && (
                <a className="link-btn" href={selected.repoUrl} target="_blank" rel="noopener noreferrer">
                  <Code size={15} aria-hidden="true" />
                  {t.projects.viewRepo}
                </a>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

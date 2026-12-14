import { useEffect, useState } from 'react';
import { Menu, X, Sun, Moon, Play, Pause, Languages } from 'lucide-react';
import { useApp } from '../../app/providers';
import type { QualityTier } from '../../types';

const SECTIONS = ['home', 'about', 'experience', 'skills', 'projects', 'resume', 'contact'] as const;

export function Header() {
  const { t, locale, setLocale, qualityChoice, setQualityChoice, motionOn, toggleMotion, theme, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-38% 0px -55% 0px' },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Rahul Devdas — home">
          <span className="brand-mark" aria-hidden="true">RD</span>
          <span className="brand-name">Rahul Devdas</span>
        </a>
        <button
          className="control-btn menu-btn"
          aria-expanded={open}
          aria-label={open ? t.controls.closeMenu : t.controls.menu}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={`main-nav${open ? ' open' : ''}`} aria-label="Primary">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'active' : undefined}
              aria-current={active === id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="header-controls">
          <button
            className="control-btn"
            onClick={() => setLocale(locale === 'en' ? 'bn' : 'en')}
            aria-label={t.controls.language}
            title={t.controls.language}
          >
            <Languages size={16} aria-hidden="true" />
            {locale === 'en' ? 'বাংলা' : 'English'}
          </button>
          <select
            className="control-select quality-select"
            value={qualityChoice}
            onChange={(e) => setQualityChoice(e.target.value as QualityTier)}
            aria-label={t.controls.quality}
            title={t.controls.quality}
          >
            <option value="auto">{t.controls.qualityAuto}</option>
            <option value="high">{t.controls.qualityHigh}</option>
            <option value="balanced">{t.controls.qualityBalanced}</option>
            <option value="low">{t.controls.qualityLow}</option>
            <option value="static">{t.controls.qualityStatic}</option>
          </select>
          <button
            className="control-btn"
            onClick={toggleMotion}
            aria-pressed={motionOn}
            aria-label={motionOn ? t.controls.motionOff : t.controls.motionOn}
            title={t.controls.motion}
          >
            {motionOn ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <button
            className="control-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.controls.themeLight : t.controls.themeDark}
            title={t.controls.theme}
          >
            {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

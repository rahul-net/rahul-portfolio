import { ArrowDown, Briefcase, Download, Mail } from 'lucide-react';
import { useApp } from '../../app/providers';
import { profile } from '../../content/profile';
import { pick } from '../../i18n';
import { publicAsset } from '../../lib/assets';

export function Hero() {
  const { t, locale } = useApp();
  return (
    <section id="home" className="hero" aria-label={profile.name}>
      <p className="hero-eyebrow">{t.hero.eyebrow}</p>
      <h1 className="hero-name">{profile.name}</h1>
      <p className="hero-role">{pick(profile.role, locale)}</p>
      <p className="hero-headline">{pick(profile.headline, locale)}</p>
      <p className="hero-sub">{pick(profile.subheading, locale)}</p>
      <div className="hero-ctas">
        <a className="btn btn-primary" href="#experience">
          <Briefcase size={18} aria-hidden="true" />
          {t.hero.viewExperience}
        </a>
        {profile.cvPath && (
          <a className="btn" href={publicAsset(profile.cvPath)} download>
            <Download size={18} aria-hidden="true" />
            {t.hero.downloadCv}
          </a>
        )}
        <a className="btn" href="#contact">
          <Mail size={18} aria-hidden="true" />
          {t.hero.contactMe}
        </a>
        <a className="btn" href="#resume">
          {t.controls.quickView}
        </a>
      </div>
      <p className="scroll-hint" aria-hidden="true">
        <ArrowDown size={16} />
        {t.hero.scrollHint}
      </p>
    </section>
  );
}

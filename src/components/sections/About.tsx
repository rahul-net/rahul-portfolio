import { useApp } from '../../app/providers';
import { profile } from '../../content/profile';
import { pick } from '../../i18n';
import { publicAsset } from '../../lib/assets';

export function About() {
  const { t, locale } = useApp();
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title reveal">{t.about.title}</h2>
      <div className="about-grid">
        <div className="monogram-panel reveal">
          {profile.portraitPath ? (
            <img
              src={publicAsset(profile.portraitPath)}
              alt={profile.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 24 }}
              loading="lazy"
            />
          ) : (
            <div className="monogram-ring" role="img" aria-label={t.hero.monogramAlt}>
              RD
            </div>
          )}
        </div>
        <div className="reveal">
          <p style={{ fontSize: '1.08rem', marginTop: 0 }}>{pick(profile.summary, locale)}</p>
          <dl className="about-facts">
            <div className="fact">
              <dt>{t.about.careerFocus}</dt>
              <dd>{pick(profile.careerDirection, locale)}</dd>
            </div>
            <div className="fact">
              <dt>{t.about.alsoExploring}</dt>
              <dd>{pick(profile.secondaryFocus, locale)}</dd>
            </div>
            <div className="fact">
              <dt>{t.about.basedIn}</dt>
              <dd>{pick(profile.location, locale)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

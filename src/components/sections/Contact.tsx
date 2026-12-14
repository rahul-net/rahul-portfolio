import { useState } from 'react';
import { Mail, Copy, Check, Code, Globe } from 'lucide-react';
import { useApp } from '../../app/providers';
import { profile } from '../../content/profile';
import { pick } from '../../i18n';

export function Contact() {
  const { t, locale } = useApp();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-title reveal">{t.contact.title}</h2>
      <p className="section-note reveal">{t.contact.intro}</p>
      <div className="contact-grid">
        <div className="card contact-card reveal">
          <Mail className="icon" size={26} aria-hidden="true" />
          <h3>{t.contact.emailLabel}</h3>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="project-actions">
            <a className="link-btn" href={`mailto:${profile.email}`}>
              {t.contact.sendEmail}
            </a>
            <button className="link-btn" onClick={copyEmail} aria-live="polite">
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {copied ? t.contact.copied : t.contact.copyEmail}
            </button>
          </div>
        </div>
        {profile.socials.map((social) => (
          <div key={social.id} className="card contact-card reveal">
            {social.id === 'github' ? (
              <Code className="icon" size={26} aria-hidden="true" />
            ) : (
              <Globe className="icon" size={26} aria-hidden="true" />
            )}
            <h3>{pick(social.label, locale)}</h3>
            <a href={social.url} target="_blank" rel="noopener noreferrer">
              {social.url.replace('https://', '')}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

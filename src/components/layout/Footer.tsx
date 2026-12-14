import { ArrowUp } from 'lucide-react';
import { useApp } from '../../app/providers';
import { profile } from '../../content/profile';
import { pick } from '../../i18n';

export function Footer() {
  const { t, locale } = useApp();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p style={{ margin: 0 }}>
          © {new Date().getFullYear()} {profile.name}. {t.footer.builtWith}
        </p>
        <nav className="footer-nav" aria-label="Footer">
          {profile.socials.map((s) => (
            <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer">
              {pick(s.label, locale)}
            </a>
          ))}
          <a href="#home">
            <ArrowUp size={14} aria-hidden="true" /> {t.footer.backToTop}
          </a>
        </nav>
      </div>
    </footer>
  );
}

import { useEffect, useState, type ComponentType, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, MessageCircle, Menu, X, ArrowRight } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import { FacebookIcon, InstagramIcon, LinkedinIcon, XTwitterIcon, YoutubeIcon } from './SocialIcons';
import { useSiteConfig, type SocialLinks } from '../config/siteConfig';
import './PublicLayout.css';

export const PROJECT_GITHUB_URL = 'https://github.com/artisanhand2026/whatsapp_aotomation';

interface PublicLayoutProps {
  children: ReactNode;
  isAuthenticated?: boolean;
}

const PUBLIC_NAV = [
  { to: '/features', label: 'Features' },
  { to: '/about', label: 'About' },
  { to: '/setup-guide', label: 'Setup Guide' },
  { to: '/contact', label: 'Contact' },
];

export const SOCIAL_META: Array<{
  key: keyof SocialLinks;
  label: string;
  placeholder: string;
  Icon: ComponentType<{ size?: number }>;
}> = [
  { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/yourhandle', Icon: InstagramIcon },
  { key: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/yourpage', Icon: FacebookIcon },
  { key: 'twitter', label: 'X / Twitter', placeholder: 'https://x.com/yourhandle', Icon: XTwitterIcon },
  { key: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/@yourchannel', Icon: YoutubeIcon },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/company/yourcompany', Icon: LinkedinIcon },
  { key: 'github', label: 'GitHub', placeholder: PROJECT_GITHUB_URL, Icon: GithubIcon },
  { key: 'whatsapp', label: 'WhatsApp', placeholder: 'https://wa.me/919876543210', Icon: MessageCircle },
  { key: 'website', label: 'Website', placeholder: 'https://yourwebsite.com', Icon: Globe },
];

export function PublicLayout({ children, isAuthenticated = false }: PublicLayoutProps) {
  const { config } = useSiteConfig();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const githubUrl = config.socials.github || PROJECT_GITHUB_URL;
  const activeSocials = SOCIAL_META.filter(item => Boolean(config.socials[item.key] || item.key === 'github'));
  const homePath = isAuthenticated ? '/home' : '/';

  return (
    <div className="pub-shell">
      <div className="pub-ambient-bg" aria-hidden="true">
        <div className="pub-ambient-orb pub-ambient-orb-1" />
        <div className="pub-ambient-orb pub-ambient-orb-2" />
      </div>

      {/* Floating rounded pill navbar */}
      <div className="pub-header-wrap">
        <header className={`pub-header ${scrolled ? 'is-scrolled' : ''}`}>
          <Link to={homePath} className="pub-brand" onClick={() => setMenuOpen(false)}>
            <img src="/openmessage-logo.svg" alt={config.brandName} className="pub-logo" />
            <span className="pub-brand-name">{config.brandName}</span>
          </Link>

          <nav className={`pub-nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
            {PUBLIC_NAV.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `pub-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pub-header-actions">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pub-pill-outline"
              aria-label="GitHub repository"
            >
              <GithubIcon size={15} />
              <span>GitHub</span>
            </a>

            <Link to={isAuthenticated ? '/' : '/login'} className="pub-pill-solid">
              <span>{isAuthenticated ? 'Dashboard' : 'Sign In'}</span>
              <ArrowRight size={14} />
            </Link>

            <button
              type="button"
              className="pub-mobile-toggle"
              onClick={() => setMenuOpen(open => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </header>
      </div>

      <main className="pub-main">{children}</main>

      <footer className="pub-footer">
        <div className="pub-footer-inner">
          <div className="pub-footer-brand">
            <div className="pub-brand">
              <img src="/openmessage-logo.svg" alt={config.brandName} className="pub-logo pub-logo-sm" />
              <span className="pub-brand-name">{config.brandName}</span>
            </div>
            <p className="pub-footer-desc">{config.tagline}</p>
          </div>

          <div className="pub-footer-links">
            <h4>Pages</h4>
            <div className="pub-footer-link-list">
              <Link to={homePath}>Home</Link>
              <Link to="/features">Features</Link>
              <Link to="/about">About</Link>
              <Link to="/setup-guide">Setup Guide</Link>
              <Link to="/contact">Contact</Link>
              <Link to={isAuthenticated ? '/' : '/login'}>{isAuthenticated ? 'Dashboard' : 'Sign In'}</Link>
            </div>
          </div>

          <div className="pub-footer-socials">
            <h4>Connect</h4>
            <div className="pub-social-row">
              {activeSocials.map(({ key, label, Icon }) => {
                const href = config.socials[key] || (key === 'github' ? PROJECT_GITHUB_URL : '');
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pub-social-icon"
                    aria-label={label}
                    title={label}
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        <div className="pub-footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {config.brandName} &middot;{' '}
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub Repository
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}

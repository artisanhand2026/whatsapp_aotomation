import { useState, type ComponentType, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, MessageCircle, Menu, Moon, Sun, X, ArrowRight } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import { FacebookIcon, InstagramIcon, LinkedinIcon, XTwitterIcon, YoutubeIcon } from './SocialIcons';
import { useTheme } from '../hooks/useTheme';
import { useSiteConfig, type SocialLinks } from '../config/siteConfig';
import './PublicLayout.css';

interface PublicLayoutProps {
  children: ReactNode;
  isAuthenticated?: boolean;
}

const PUBLIC_NAV = [
  { to: '/', label: 'Home' },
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
  { key: 'github', label: 'GitHub', placeholder: 'https://github.com/yourorg', Icon: GithubIcon },
  { key: 'whatsapp', label: 'WhatsApp', placeholder: 'https://wa.me/919876543210', Icon: MessageCircle },
  { key: 'website', label: 'Website', placeholder: 'https://yourwebsite.com', Icon: Globe },
];

export function PublicLayout({ children, isAuthenticated = false }: PublicLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const { config } = useSiteConfig();
  const [menuOpen, setMenuOpen] = useState(false);

  const activeSocials = SOCIAL_META.filter(item => Boolean(config.socials[item.key]));
  const homePath = isAuthenticated ? '/home' : '/';

  return (
    <div className="pub-shell">
      <header className="pub-header">
        <div className="pub-header-inner">
          <Link to={homePath} className="pub-brand" onClick={() => setMenuOpen(false)}>
            <img src="/openmessage-logo.svg" alt={config.brandName} className="pub-logo" />
            <span className="pub-brand-name">{config.brandName}</span>
          </Link>

          <nav className={`pub-nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
            {PUBLIC_NAV.map(item => {
              const target = item.to === '/' ? homePath : item.to;
              return (
                <NavLink
                  key={item.to}
                  to={target}
                  end={item.to === '/'}
                  className={({ isActive }) => `pub-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="pub-header-actions">
            <button
              type="button"
              className="pub-icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch theme (current: ${theme})`}
              title={`Theme: ${theme}`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <Link to={isAuthenticated ? '/' : '/login'} className="pub-cta-btn">
              <span>{isAuthenticated ? 'Dashboard' : 'Sign In'}</span>
              <ArrowRight size={15} />
            </Link>

            <button
              type="button"
              className="pub-icon-btn pub-mobile-toggle"
              onClick={() => setMenuOpen(open => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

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
            {activeSocials.length > 0 ? (
              <div className="pub-social-row">
                {activeSocials.map(({ key, label, Icon }) => (
                  <a
                    key={key}
                    href={config.socials[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pub-social-icon"
                    aria-label={label}
                    title={label}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            ) : (
              <p className="pub-footer-empty">
                Add your Instagram &amp; social links in{' '}
                <Link to={isAuthenticated ? '/site-settings' : '/login'}>Admin &rarr; Site Settings</Link>.
              </p>
            )}
          </div>
        </div>
        <div className="pub-footer-bottom">
          <span>&copy; {new Date().getFullYear()} {config.brandName}. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Key,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  QrCode,
  ShieldCheck,
  Terminal,
  Webhook,
  Zap,
} from 'lucide-react';
import { GithubIcon } from '../components/GithubIcon';
import { PublicLayout, PROJECT_GITHUB_URL, SOCIAL_META } from '../components/PublicLayout';
import { ScrollReveal } from '../components/ScrollReveal';
import { useSiteConfig } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './PublicPages.css';

interface PublicPageProps {
  isAuthenticated?: boolean;
}

const FEATURES = [
  {
    icon: QrCode,
    title: 'Instant QR Link',
    desc: 'Link WhatsApp accounts directly from your browser in seconds.',
  },
  {
    icon: Key,
    title: 'Scoped Access Keys',
    desc: 'Generate dedicated keys per session to connect any external platform.',
  },
  {
    icon: MessageSquare,
    title: 'Single & Bulk Send',
    desc: 'Send messages, replies, and safe delayed bulk batches effortlessly.',
  },
  {
    icon: Webhook,
    title: 'Real-Time Webhooks',
    desc: 'Receive incoming replies and live delivery events automatically.',
  },
  {
    icon: Layers,
    title: 'Dual Engines',
    desc: 'Choose whatsapp-web.js (Chromium) or lightweight Baileys WebSocket.',
  },
  {
    icon: Zap,
    title: 'Redis & Caching',
    desc: 'Optional Redis cache, rate limits, and BullMQ queues for speed.',
  },
  {
    icon: ShieldCheck,
    title: 'Self-Hosted Privacy',
    desc: 'HttpOnly cookies, CSRF defense, and full server data ownership.',
  },
  {
    icon: Code2,
    title: 'Clean REST API',
    desc: 'Simple JSON endpoints for chats, history, contacts, and groups.',
  },
];

export function HomePage({ isAuthenticated = false }: PublicPageProps) {
  const { config } = useSiteConfig();
  useDocumentTitle('Home');

  const githubUrl = config.socials.github || PROJECT_GITHUB_URL;
  const apiOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://your-gateway-domain.com';

  return (
    <PublicLayout isAuthenticated={isAuthenticated}>
      {/* Hero inspired by bold pill layout — strictly dark monochrome */}
      <section className="pp-hero">
        <ScrollReveal immediate delay={0}>
          <h1 className="pp-hero-title">
            <span className="pp-hero-line">
              <span>Make</span>
              <span className="pp-inline-icons" aria-hidden="true">
                <span className="pp-inline-chip pp-chip-light">
                  <MessageSquare size={22} />
                </span>
                <span className="pp-inline-chip pp-chip-dark">
                  <Key size={22} />
                </span>
                <span className="pp-inline-chip pp-chip-light">
                  <Zap size={22} />
                </span>
              </span>
              <span>Your</span>
            </span>
            <span className="pp-hero-line">
              <span>WhatsApp</span>
              <span className="pp-inline-square" aria-hidden="true">
                <QrCode size={28} />
              </span>
              <span>Happen</span>
            </span>
          </h1>
        </ScrollReveal>

        <ScrollReveal immediate delay={110}>
          <p className="pp-hero-desc">{config.description}</p>
        </ScrollReveal>

        <ScrollReveal immediate delay={210}>
          <div className="pp-hero-actions">
            <Link to="/setup-guide" className="pp-pill-btn pp-pill-dark">
              <BookOpen size={16} />
              <span>Setup Guide</span>
            </Link>
            <Link to={isAuthenticated ? '/' : '/login'} className="pp-pill-btn pp-pill-white pp-glow-pulse">
              <span>{isAuthenticated ? 'Open Dashboard' : 'Sign In for free'}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Spotlight banner card — dark monochrome scalloped card with floating shadow app tiles */}
      <ScrollReveal delay={100} variant="scale">
        <section className="pp-spotlight">
          <div className="pp-spotlight-left">
            <div className="pp-spotlight-tag">
              <Terminal size={14} />
              <span>{config.brandName} &rarr; Any Platform</span>
            </div>
            <h2>Access Key API is live</h2>
            <p>Connect your website, CRM, or automation tool with one scoped key.</p>
            <div className="pp-spotlight-btns">
              <Link to="/setup-guide" className="pp-pill-btn pp-pill-white">
                <span>How it works</span>
                <ArrowRight size={15} />
              </Link>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="pp-pill-btn pp-pill-ghost">
                <GithubIcon size={15} />
                <span>View GitHub</span>
              </a>
            </div>
          </div>

          <div className="pp-spotlight-tiles" aria-hidden="true">
            <div className="pp-float-tile pp-tile-a">
              <img src="/openmessage-logo.svg" alt="" />
            </div>
            <div className="pp-float-tile pp-tile-b">
              <Code2 size={44} strokeWidth={1.8} />
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 3-Step Flow — staggered scroll reveal */}
      <section className="pp-section">
        <ScrollReveal>
          <div className="pp-section-head">
            <h2>Simple 3-Step Setup</h2>
            <p>From QR scan to automated messaging in minutes.</p>
          </div>
        </ScrollReveal>

        <div className="pp-steps-grid">
          <ScrollReveal delay={0}>
            <div className="pp-step-card">
              <span className="pp-step-num">01</span>
              <h3>Scan QR Code</h3>
              <p>Sign in, create a session, and link WhatsApp from your phone.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={130}>
            <div className="pp-step-card">
              <span className="pp-step-num">02</span>
              <h3>Generate Key</h3>
              <p>Create a session-scoped access key inside the API Keys tab.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={260}>
            <div className="pp-step-card">
              <span className="pp-step-num">03</span>
              <h3>Send &amp; Automate</h3>
              <p>Call REST APIs or webhooks to send, reply, and read history 24/7.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features Grid — one-by-one reveal */}
      <section className="pp-section">
        <ScrollReveal>
          <div className="pp-section-head">
            <h2>Everything You Need</h2>
            <p>Clean, fast, dark monochrome workspace.</p>
          </div>
        </ScrollReveal>

        <div className="pp-feature-grid">
          {FEATURES.slice(0, 6).map(({ icon: Icon, title, desc }, idx) => (
            <ScrollReveal key={title} delay={(idx % 3) * 110}>
              <div className="pp-card">
                <div className="pp-icon-box">
                  <Icon size={20} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Minimal API teaser */}
      <section className="pp-section">
        <ScrollReveal variant="scale">
          <div className="pp-code-preview">
            <div className="pp-code-top">
              <Code2 size={15} />
              <span>Send Message in 1 Request</span>
            </div>
            <pre>
              <code>{`curl -X POST "${apiOrigin}/api/sessions/<SESSION_ID>/messages/send-text" \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: <YOUR_ACCESS_KEY>" \\
  -d '{"chatId": "919876543210@c.us", "text": "Hello from ${config.brandName}!"}'`}</code>
            </pre>
          </div>
        </ScrollReveal>
      </section>
    </PublicLayout>
  );
}

export function FeaturesPage({ isAuthenticated = false }: PublicPageProps) {
  const { config } = useSiteConfig();
  useDocumentTitle('Features');

  return (
    <PublicLayout isAuthenticated={isAuthenticated}>
      <ScrollReveal immediate>
        <section className="pp-page-hero">
          <span className="pp-kicker">Features</span>
          <h1>Everything inside {config.brandName}</h1>
          <p>Simple, fast, and complete WhatsApp API tooling in pure dark monochrome.</p>
        </section>
      </ScrollReveal>

      <section className="pp-feature-grid">
        {FEATURES.map(({ icon: Icon, title, desc }, idx) => (
          <ScrollReveal key={title} delay={(idx % 4) * 90}>
            <div className="pp-card">
              <div className="pp-icon-box">
                <Icon size={20} />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </section>

      <ScrollReveal delay={120} variant="scale">
        <section className="pp-banner">
          <div>
            <h2>Ready to connect your WhatsApp?</h2>
            <p>View requirements in the Setup Guide or sign in directly.</p>
          </div>
          <div className="pp-hero-actions">
            <Link to="/setup-guide" className="pp-pill-btn pp-pill-dark">
              <span>Setup Guide</span>
            </Link>
            <Link to={isAuthenticated ? '/' : '/login'} className="pp-pill-btn pp-pill-white">
              <span>{isAuthenticated ? 'Dashboard' : 'Sign In'}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </PublicLayout>
  );
}

export function AboutPage({ isAuthenticated = false }: PublicPageProps) {
  const { config } = useSiteConfig();
  useDocumentTitle('About');
  const githubUrl = config.socials.github || PROJECT_GITHUB_URL;

  return (
    <PublicLayout isAuthenticated={isAuthenticated}>
      <ScrollReveal immediate>
        <section className="pp-page-hero">
          <span className="pp-kicker">About</span>
          <h1>About {config.brandName}</h1>
          <p>{config.description}</p>
        </section>
      </ScrollReveal>

      <section className="pp-two-col">
        <ScrollReveal delay={0}>
          <div className="pp-card pp-card-lg">
            <h2>Built for Simplicity</h2>
            <p>
              {config.brandName} turns WhatsApp messaging into a clean, self-hosted API gateway. Connect once, keep
              sessions alive 24/7 on your server, and integrate with any external website using a single access key.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={140}>
          <div className="pp-card pp-card-lg">
            <h2>Open Source Repository</h2>
            <p>Explore the full source code, Vercel proxy setup, and dashboard directly on GitHub.</p>
            <div style={{ marginTop: '0.5rem' }}>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="pp-pill-btn pp-pill-white">
                <GithubIcon size={15} />
                <span>Open on GitHub</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </PublicLayout>
  );
}

export function ContactPage({ isAuthenticated = false }: PublicPageProps) {
  const { config } = useSiteConfig();
  useDocumentTitle('Contact');

  const activeSocials = SOCIAL_META.filter(item => Boolean(config.socials[item.key] || item.key === 'github'));
  const hasContactDetails = Boolean(config.supportEmail || config.supportPhone || config.location);

  return (
    <PublicLayout isAuthenticated={isAuthenticated}>
      <ScrollReveal immediate>
        <section className="pp-page-hero">
          <span className="pp-kicker">Contact</span>
          <h1>Connect with {config.brandName}</h1>
          <p>Follow us on Instagram, GitHub, and our official channels.</p>
        </section>
      </ScrollReveal>

      <section className="pp-two-col">
        <ScrollReveal delay={0}>
          <div className="pp-card pp-card-lg">
            <h2>Direct Contact</h2>
            {hasContactDetails ? (
              <div className="pp-contact-list">
                {config.supportEmail && (
                  <a href={`mailto:${config.supportEmail}`} className="pp-contact-item">
                    <Mail size={18} />
                    <span>{config.supportEmail}</span>
                  </a>
                )}
                {config.supportPhone && (
                  <a href={`tel:${config.supportPhone.replace(/\s+/g, '')}`} className="pp-contact-item">
                    <Phone size={18} />
                    <span>{config.supportPhone}</span>
                  </a>
                )}
                {config.location && (
                  <div className="pp-contact-item">
                    <MapPin size={18} />
                    <span>{config.location}</span>
                  </div>
                )}
              </div>
            ) : (
              <p className="pp-muted">
                Add your email, phone, and address anytime from{' '}
                <Link to={isAuthenticated ? '/site-settings' : '/login'}>Admin Panel &rarr; Site Settings</Link>.
              </p>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={140}>
          <div className="pp-card pp-card-lg">
            <h2>Social Media</h2>
            <div className="pp-social-grid">
              {activeSocials.map(({ key, label, Icon }) => {
                const href = config.socials[key] || (key === 'github' ? PROJECT_GITHUB_URL : '');
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pp-social-card"
                  >
                    <div className="pp-social-card-left">
                      <Icon size={19} />
                      <span>{label}</span>
                    </div>
                    <ArrowUpRight size={15} />
                  </a>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </PublicLayout>
  );
}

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
  Users,
  Webhook,
  Zap,
} from 'lucide-react';
import { PublicLayout, SOCIAL_META } from '../components/PublicLayout';
import { useSiteConfig } from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './PublicPages.css';

interface PublicPageProps {
  isAuthenticated?: boolean;
}

const FEATURES = [
  {
    icon: QrCode,
    title: 'Instant QR Session Linking',
    desc: 'Connect one or multiple WhatsApp accounts directly from the browser using QR code or pairing code.',
  },
  {
    icon: Key,
    title: 'Scoped Access Keys',
    desc: 'Generate dedicated API keys per session with granular permission blocks to connect external websites safely.',
  },
  {
    icon: MessageSquare,
    title: 'Individual & Bulk Messaging',
    desc: 'Send text, media, replies, templates, and safe rate-paced bulk batches with random jitter delays.',
  },
  {
    icon: Webhook,
    title: 'Real-Time Webhooks & Events',
    desc: 'Receive HMAC-signed webhooks for incoming messages, delivery receipts, and live session status updates.',
  },
  {
    icon: Layers,
    title: 'Dual WhatsApp Engines',
    desc: 'Switch between headless Chromium (whatsapp-web.js) and lightweight WebSocket (Baileys) via config.',
  },
  {
    icon: Zap,
    title: 'Redis Caching & Queues',
    desc: 'Enable built-in Redis caching, distributed rate limits, and optional BullMQ background job queues.',
  },
  {
    icon: Users,
    title: 'Chats, Contacts & Groups',
    desc: 'Read full message history, manage chats, inspect contacts, verify numbers, and automate groups.',
  },
  {
    icon: ShieldCheck,
    title: 'Self-Hosted Security',
    desc: 'HttpOnly SameSite=Strict session cookies, CSRF protection, non-root containers, and full data ownership.',
  },
];

export function HomePage({ isAuthenticated = false }: PublicPageProps) {
  const { config } = useSiteConfig();
  useDocumentTitle('Home');

  const apiOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://your-gateway-domain.com';

  return (
    <PublicLayout isAuthenticated={isAuthenticated}>
      <section className="pp-hero">
        <div className="pp-hero-badge">{config.brandName} &middot; Self-Hosted WhatsApp Gateway</div>
        <h1 className="pp-hero-title">{config.tagline}</h1>
        <p className="pp-hero-desc">{config.description}</p>

        <div className="pp-hero-actions">
          <Link to={isAuthenticated ? '/' : '/login'} className="pp-btn pp-btn-primary">
            <span>{isAuthenticated ? 'Open Dashboard' : 'Sign In to Dashboard'}</span>
            <ArrowRight size={17} />
          </Link>
          <Link to="/setup-guide" className="pp-btn pp-btn-secondary">
            <BookOpen size={17} />
            <span>Setup Guide</span>
          </Link>
        </div>

        <div className="pp-code-preview">
          <div className="pp-code-top">
            <Code2 size={15} />
            <span>Quick Send Example</span>
          </div>
          <pre>
            <code>{`curl -X POST "${apiOrigin}/api/sessions/<SESSION_ID>/messages/send-text" \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: <YOUR_ACCESS_KEY>" \\
  -d '{"chatId": "919876543210@c.us", "text": "Hello from ${config.brandName}!"}'`}</code>
          </pre>
        </div>
      </section>

      <section className="pp-section">
        <div className="pp-section-head">
          <h2>How It Works</h2>
          <p>Three simple steps from QR scan to live automation.</p>
        </div>
        <div className="pp-steps-grid">
          <div className="pp-step-card">
            <span className="pp-step-num">01</span>
            <h3>Connect WhatsApp</h3>
            <p>Sign in, create a session, keep proxy disabled, and scan the QR code from your phone.</p>
          </div>
          <div className="pp-step-card">
            <span className="pp-step-num">02</span>
            <h3>Generate Access Key</h3>
            <p>Create a session-scoped operator key so your external website can access only that session.</p>
          </div>
          <div className="pp-step-card">
            <span className="pp-step-num">03</span>
            <h3>Send, Reply &amp; Automate</h3>
            <p>Use REST APIs and webhooks to send single or bulk messages, read history, and sync live replies.</p>
          </div>
        </div>
      </section>

      <section className="pp-section">
        <div className="pp-section-head">
          <h2>Built for Reliable Automation</h2>
          <p>Everything you need in a minimal, high-contrast black &amp; white workspace.</p>
        </div>
        <div className="pp-feature-grid">
          {FEATURES.slice(0, 6).map(({ icon: Icon, title, desc }) => (
            <div key={title} className="pp-card">
              <div className="pp-icon-box">
                <Icon size={20} />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
        <div className="pp-section-cta">
          <Link to="/features" className="pp-btn pp-btn-secondary">
            <span>View All Features</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}

export function FeaturesPage({ isAuthenticated = false }: PublicPageProps) {
  const { config } = useSiteConfig();
  useDocumentTitle('Features');

  return (
    <PublicLayout isAuthenticated={isAuthenticated}>
      <section className="pp-page-hero">
        <span className="pp-kicker">Features</span>
        <h1>Everything inside {config.brandName}</h1>
        <p>Full WhatsApp messaging, session management, real-time events, and developer APIs in one platform.</p>
      </section>

      <section className="pp-feature-grid">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="pp-card">
            <div className="pp-icon-box">
              <Icon size={20} />
            </div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </section>

      <section className="pp-banner">
        <div>
          <h2>Ready to connect your WhatsApp?</h2>
          <p>Read the step-by-step setup guide or sign in to create your first session and access key.</p>
        </div>
        <div className="pp-hero-actions">
          <Link to="/setup-guide" className="pp-btn pp-btn-secondary">
            <span>Setup Guide</span>
          </Link>
          <Link to={isAuthenticated ? '/' : '/login'} className="pp-btn pp-btn-primary">
            <span>{isAuthenticated ? 'Dashboard' : 'Sign In'}</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}

export function AboutPage({ isAuthenticated = false }: PublicPageProps) {
  const { config } = useSiteConfig();
  useDocumentTitle('About');

  return (
    <PublicLayout isAuthenticated={isAuthenticated}>
      <section className="pp-page-hero">
        <span className="pp-kicker">About</span>
        <h1>About {config.brandName}</h1>
        <p>{config.description}</p>
      </section>

      <section className="pp-two-col">
        <div className="pp-card pp-card-lg">
          <h2>Why {config.brandName}?</h2>
          <p>
            {config.brandName} gives teams and businesses a clean, distraction-free monochrome interface on top of a
            self-hosted WhatsApp gateway. Your sessions, messages, webhooks, and access keys stay on your own server
            with no vendor lock-in.
          </p>
        </div>
        <div className="pp-card pp-card-lg">
          <h2>Core Architecture</h2>
          <ul className="pp-list">
            <li>Self-hosted Docker backend with SQLite or PostgreSQL storage</li>
            <li>Optional Redis caching, rate limits, and BullMQ background queues</li>
            <li>Frontend dashboard deployed globally over HTTPS</li>
            <li>Scoped operator/viewer API keys for external websites &amp; tools</li>
          </ul>
        </div>
      </section>

      <section className="pp-banner">
        <div>
          <h2>Need help getting started?</h2>
          <p>Check the complete requirements and API examples or reach out via our Contact page.</p>
        </div>
        <div className="pp-hero-actions">
          <Link to="/contact" className="pp-btn pp-btn-primary">
            <span>Contact Us</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}

export function ContactPage({ isAuthenticated = false }: PublicPageProps) {
  const { config } = useSiteConfig();
  useDocumentTitle('Contact');

  const activeSocials = SOCIAL_META.filter(item => Boolean(config.socials[item.key]));
  const hasContactDetails = Boolean(config.supportEmail || config.supportPhone || config.location);

  return (
    <PublicLayout isAuthenticated={isAuthenticated}>
      <section className="pp-page-hero">
        <span className="pp-kicker">Contact</span>
        <h1>Connect with {config.brandName}</h1>
        <p>Follow us on Instagram and our other official social channels, or reach out directly.</p>
      </section>

      <section className="pp-two-col">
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
              No contact details added yet. Sign in to the Admin Panel and open{' '}
              <Link to={isAuthenticated ? '/site-settings' : '/login'}>Site Settings</Link> to add your email, phone,
              and location.
            </p>
          )}
        </div>

        <div className="pp-card pp-card-lg">
          <h2>Social Media</h2>
          {activeSocials.length > 0 ? (
            <div className="pp-social-grid">
              {activeSocials.map(({ key, label, Icon }) => (
                <a
                  key={key}
                  href={config.socials[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pp-social-card"
                >
                  <div className="pp-social-card-left">
                    <Icon size={20} />
                    <span>{label}</span>
                  </div>
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          ) : (
            <p className="pp-muted">
              Instagram and other social links can be added anytime from{' '}
              <Link to={isAuthenticated ? '/site-settings' : '/login'}>Admin Panel &rarr; Site Settings</Link>.
            </p>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}

import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, ExternalLink, RotateCcw, Save, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SOCIAL_META } from '../components/PublicLayout';
import {
  DEFAULT_SITE_CONFIG,
  fetchSiteConfig,
  resetLocalSiteConfig,
  saveSiteConfig,
  type SiteConfig,
  type SocialLinks,
} from '../config/siteConfig';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { copyToClipboard } from '../utils/clipboard';
import './SiteSettings.css';

export function SiteSettings() {
  useDocumentTitle('Site Settings');
  const [form, setForm] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [globalConfigured, setGlobalConfigured] = useState(false);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'success' | 'info' | 'error'; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    void fetchSiteConfig().then(result => {
      if (!active) return;
      setForm(result.config);
      setGlobalConfigured(result.globalStoreConfigured);
    });
    return () => {
      active = false;
    };
  }, []);

  const updateField = <K extends keyof SiteConfig>(key: K, value: SiteConfig[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const updateSocial = (key: keyof SocialLinks, value: string) => {
    setForm(prev => ({ ...prev, socials: { ...prev.socials, [key]: value } }));
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    const result = await saveSiteConfig(form);
    setSaving(false);
    setForm(result.config);
    if (result.globalSaved) {
      setGlobalConfigured(true);
      setNotice({ kind: 'success', text: 'Saved globally! Every visitor now sees your updated links & brand info.' });
    } else if (result.ok) {
      setNotice({
        kind: 'info',
        text:
          result.message ||
          'Saved locally in this browser. Connect UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in Vercel to publish globally.',
      });
    } else {
      setNotice({
        kind: 'error',
        text: result.message || 'Could not save to server; saved locally in this browser.',
      });
    }
  };

  const handleReset = () => {
    const reset = resetLocalSiteConfig();
    setForm(reset);
    setNotice({ kind: 'info', text: 'Reset local form to defaults. Click Save Changes to publish.' });
  };

  const handleCopyJson = () => {
    void copyToClipboard(JSON.stringify(form, null, 2)).then(ok => {
      if (!ok) return;
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="page-container ss-page">
      <PageHeader
        title="Site Settings"
        subtitle="Edit public brand details, contact info, Instagram & social media links shown on your public pages"
        actions={
          <Link to="/contact" className="ss-preview-link">
            <span>Preview Contact Page</span>
            <ExternalLink size={15} />
          </Link>
        }
      />

      <div className={`ss-status-banner ${globalConfigured ? 'ss-status-ok' : 'ss-status-local'}`}>
        <ShieldAlert size={18} />
        <div>
          {globalConfigured ? (
            <span>
              <strong>Global sync active:</strong> Changes saved here publish immediately for all visitors.
            </span>
          ) : (
            <span>
              <strong>Browser-local preview mode:</strong> Changes save immediately in this browser. To make edits
              visible to <em>every visitor on every device</em>, add <code>UPSTASH_REDIS_REST_URL</code> and{' '}
              <code>UPSTASH_REDIS_REST_TOKEN</code> in your Vercel Project Environment Variables (free tier).
            </span>
          )}
        </div>
      </div>

      {notice && (
        <div className={`ss-notice ss-notice-${notice.kind}`} role="status">
          {notice.text}
        </div>
      )}

      <form className="ss-form" onSubmit={e => void handleSave(e)}>
        <section className="ss-card">
          <h2>Brand &amp; Contact Information</h2>
          <div className="ss-grid">
            <label className="ss-field">
              <span>Brand Name</span>
              <input
                type="text"
                value={form.brandName}
                onChange={e => updateField('brandName', e.target.value)}
                placeholder="OpenMessage"
              />
            </label>

            <label className="ss-field">
              <span>Support Email</span>
              <input
                type="email"
                value={form.supportEmail}
                onChange={e => updateField('supportEmail', e.target.value)}
                placeholder="hello@yourdomain.com"
              />
            </label>

            <label className="ss-field">
              <span>Phone Number</span>
              <input
                type="text"
                value={form.supportPhone}
                onChange={e => updateField('supportPhone', e.target.value)}
                placeholder="+91 98765 43210"
              />
            </label>

            <label className="ss-field">
              <span>Location / Address</span>
              <input
                type="text"
                value={form.location}
                onChange={e => updateField('location', e.target.value)}
                placeholder="Bhubaneswar, Odisha, India"
              />
            </label>
          </div>

          <label className="ss-field">
            <span>Hero Tagline</span>
            <input
              type="text"
              value={form.tagline}
              onChange={e => updateField('tagline', e.target.value)}
              placeholder="Connect WhatsApp. Automate Messaging. Own Your Gateway."
            />
          </label>

          <label className="ss-field">
            <span>About Description</span>
            <textarea
              rows={3}
              value={form.description}
              onChange={e => updateField('description', e.target.value)}
              placeholder="Short description shown on Home and About pages"
            />
          </label>
        </section>

        <section className="ss-card">
          <h2>Social Media Links</h2>
          <p className="ss-card-sub">
            Leave any field blank to hide that social link on the public Contact page and footer. Use full{' '}
            <code>https://</code> URLs.
          </p>
          <div className="ss-grid">
            {SOCIAL_META.map(({ key, label, placeholder, Icon }) => (
              <label key={key} className="ss-field">
                <span className="ss-label-icon">
                  <Icon size={15} />
                  <span>{label}</span>
                </span>
                <input
                  type="url"
                  value={form.socials[key]}
                  onChange={e => updateSocial(key, e.target.value)}
                  placeholder={placeholder}
                />
              </label>
            ))}
          </div>
        </section>

        <div className="ss-actions">
          <button type="submit" className="ss-btn ss-btn-primary" disabled={saving}>
            <Save size={16} />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>

          <button type="button" className="ss-btn ss-btn-secondary" onClick={handleCopyJson}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? 'Copied JSON' : 'Copy JSON'}</span>
          </button>

          <button type="button" className="ss-btn ss-btn-secondary" onClick={handleReset}>
            <RotateCcw size={16} />
            <span>Reset Defaults</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default SiteSettings;

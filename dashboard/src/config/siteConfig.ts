import { useEffect, useState } from 'react';

export interface SocialLinks {
  instagram: string;
  facebook: string;
  twitter: string;
  youtube: string;
  linkedin: string;
  github: string;
  whatsapp: string;
  website: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  description: string;
  supportEmail: string;
  supportPhone: string;
  location: string;
  socials: SocialLinks;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'OpenMessage',
  tagline: 'Connect WhatsApp. Automate Messaging. Own Your Gateway.',
  description:
    'A fast, monochrome self-hosted WhatsApp messaging gateway. Connect your account with QR, generate a scoped access key, and send individual or bulk messages from any platform.',
  supportEmail: '',
  supportPhone: '',
  location: '',
  socials: {
    instagram: '',
    facebook: '',
    twitter: '',
    youtube: '',
    linkedin: '',
    github: 'https://github.com/artisanhand2026/whatsapp_aotomation',
    whatsapp: '',
    website: '',
  },
};

const STORAGE_KEY = 'openmessage_site_config_v2';
const CHANGE_EVENT = 'openmessage:site-config-changed';

function cleanUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : '';
  } catch {
    return '';
  }
}

export function normalizeSiteConfig(raw: unknown): SiteConfig {
  const input = raw && typeof raw === 'object' ? (raw as Partial<SiteConfig>) : {};
  const socials = input.socials && typeof input.socials === 'object' ? input.socials : ({} as Partial<SocialLinks>);
  return {
    brandName: typeof input.brandName === 'string' && input.brandName.trim() ? input.brandName.trim() : 'OpenMessage',
    tagline: typeof input.tagline === 'string' ? input.tagline.trim() : DEFAULT_SITE_CONFIG.tagline,
    description: typeof input.description === 'string' ? input.description.trim() : DEFAULT_SITE_CONFIG.description,
    supportEmail: typeof input.supportEmail === 'string' ? input.supportEmail.trim() : '',
    supportPhone: typeof input.supportPhone === 'string' ? input.supportPhone.trim() : '',
    location: typeof input.location === 'string' ? input.location.trim() : '',
    socials: {
      instagram: cleanUrl(socials.instagram),
      facebook: cleanUrl(socials.facebook),
      twitter: cleanUrl(socials.twitter),
      youtube: cleanUrl(socials.youtube),
      linkedin: cleanUrl(socials.linkedin),
      github: cleanUrl(socials.github) || DEFAULT_SITE_CONFIG.socials.github,
      whatsapp: cleanUrl(socials.whatsapp),
      website: cleanUrl(socials.website),
    },
  };
}

export function readLocalSiteConfig(): SiteConfig {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    return normalizeSiteConfig(JSON.parse(raw));
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function writeLocalSiteConfig(config: SiteConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: config }));
  } catch {
    // Ignore storage quota errors in restricted browsers.
  }
}

export interface SiteConfigFetchResult {
  config: SiteConfig;
  globalStoreConfigured: boolean;
}

export async function fetchSiteConfig(): Promise<SiteConfigFetchResult> {
  const local = readLocalSiteConfig();
  try {
    const res = await fetch('/api/site-config', { method: 'GET' });
    if (!res.ok) return { config: local, globalStoreConfigured: false };
    const data = (await res.json()) as { configured?: boolean; config?: unknown };
    if (data.configured && data.config) {
      const normalized = normalizeSiteConfig(data.config);
      writeLocalSiteConfig(normalized);
      return { config: normalized, globalStoreConfigured: true };
    }
    return { config: local, globalStoreConfigured: Boolean(data.configured) };
  } catch {
    return { config: local, globalStoreConfigured: false };
  }
}

export async function saveSiteConfig(
  next: SiteConfig,
): Promise<{ ok: boolean; globalSaved: boolean; config: SiteConfig; message?: string }> {
  const normalized = normalizeSiteConfig(next);
  writeLocalSiteConfig(normalized);

  try {
    const res = await fetch('/api/site-config', {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'OpenWA-Dashboard',
      },
      body: JSON.stringify(normalized),
    });
    const data = (await res.json().catch(() => ({}))) as {
      globalSaved?: boolean;
      config?: unknown;
      message?: string;
      error?: string;
    };
    if (!res.ok) {
      return {
        ok: false,
        globalSaved: false,
        config: normalized,
        message: data.error || 'Saved locally in this browser only.',
      };
    }
    return {
      ok: true,
      globalSaved: data.globalSaved === true,
      config: data.config ? normalizeSiteConfig(data.config) : normalized,
      message: data.message,
    };
  } catch {
    return {
      ok: true,
      globalSaved: false,
      config: normalized,
      message: 'Saved locally in this browser. Connect Upstash Redis env vars in Vercel for global publishing.',
    };
  }
}

export function resetLocalSiteConfig(): SiteConfig {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: DEFAULT_SITE_CONFIG }));
    } catch {
      // Ignore storage errors.
    }
  }
  return DEFAULT_SITE_CONFIG;
}

export function useSiteConfig(): { config: SiteConfig; globalStoreConfigured: boolean } {
  const [config, setConfig] = useState<SiteConfig>(() => readLocalSiteConfig());
  const [globalStoreConfigured, setGlobalStoreConfigured] = useState(false);

  useEffect(() => {
    let active = true;
    void fetchSiteConfig().then(result => {
      if (!active) return;
      setConfig(result.config);
      setGlobalStoreConfigured(result.globalStoreConfigured);
    });

    const handleChange = (event: Event) => {
      const detail = (event as CustomEvent<SiteConfig>).detail;
      if (detail) setConfig(normalizeSiteConfig(detail));
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setConfig(readLocalSiteConfig());
    };

    window.addEventListener(CHANGE_EVENT, handleChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      active = false;
      window.removeEventListener(CHANGE_EVENT, handleChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return { config, globalStoreConfigured };
}

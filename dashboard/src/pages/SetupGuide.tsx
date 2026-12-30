import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Check,
  Copy,
  Key,
  QrCode,
  Server,
  ShieldAlert,
  Smartphone,
  Terminal,
  Webhook,
  Zap,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PublicLayout } from '../components/PublicLayout';
import { ScrollReveal } from '../components/ScrollReveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { API_ORIGIN } from '../services/api';
import { copyToClipboard } from '../utils/clipboard';
import './SetupGuide.css';

interface SetupGuideProps {
  isAuthenticated: boolean;
}

interface CodeBlockProps {
  id: string;
  label: string;
  code: string;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}

function CodeBlock({ id, label, code, copiedId, onCopy }: CodeBlockProps) {
  const isCopied = copiedId === id;
  return (
    <div className="sg-code-block">
      <div className="sg-code-header">
        <span className="sg-code-label">{label}</span>
        <button type="button" className="sg-copy-btn" onClick={() => onCopy(id, code)} aria-label={`Copy ${label}`}>
          {isCopied ? (
            <>
              <Check size={14} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="sg-code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function SetupGuide({ isAuthenticated }: SetupGuideProps) {
  useDocumentTitle('Setup Guide');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const apiOrigin =
    API_ORIGIN || (typeof window !== 'undefined' ? window.location.origin : 'https://your-gateway-domain.com');

  const handleCopy = (id: string, text: string) => {
    void copyToClipboard(text).then(ok => {
      if (!ok) return;
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId(current => (current === id ? null : current));
      }, 2000);
    });
  };

  const envSnippet = `OPENWA_API_URL=${apiOrigin}
OPENWA_SESSION_ID=<your-ready-session-id>
OPENWA_API_KEY=<your-session-scoped-operator-key>`;

  const sendTextSnippet = `curl -X POST "${apiOrigin}/api/sessions/<SESSION_ID>/messages/send-text" \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: <YOUR_ACCESS_KEY>" \\
  -d '{"chatId": "919876543210@c.us", "text": "Hello from our platform!"}'`;

  const sendBulkSnippet = `curl -X POST "${apiOrigin}/api/sessions/<SESSION_ID>/messages/send-bulk" \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: <YOUR_ACCESS_KEY>" \\
  -d '{
    "messages": [
      {
        "chatId": "919876543210@c.us",
        "type": "text",
        "content": { "text": "Hi {{name}}, your order is ready!" },
        "variables": { "name": "Alice" }
      },
      {
        "chatId": "919123456789@c.us",
        "type": "text",
        "content": { "text": "Hi {{name}}, thank you for shopping!" },
        "variables": { "name": "Bob" }
      }
    ],
    "options": {
      "delayBetweenMessages": 3000,
      "randomizeDelay": true,
      "stopOnError": false
    }
  }'`;

  const replyAndHistorySnippet = `# Reply to a specific message
curl -X POST "${apiOrigin}/api/sessions/<SESSION_ID>/messages/reply" \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: <YOUR_ACCESS_KEY>" \\
  -d '{
    "chatId": "919876543210@c.us",
    "quotedMessageId": "<MESSAGE_ID>",
    "text": "Thanks for your message!"
  }'

# Read message history for a chat
curl "${apiOrigin}/api/sessions/<SESSION_ID>/messages?chatId=919876543210@c.us" \\
  -H "X-API-Key: <YOUR_ACCESS_KEY>"`;

  const nodeHandlerSnippet = `// Example backend API route (Next.js / Vercel Serverless / Express)
// Keep OPENWA_API_KEY on the server — NEVER expose it in browser JavaScript.
function toChatId(phone) {
  const digits = String(phone).replace(/\\D/g, '');
  const full = digits.length === 10 ? \`91\${digits}\` : digits;
  return \`\${full}@c.us\`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { recipients, text } = req.body; // [{ phone: "9876543210", name: "Alice" }]
  if (!Array.isArray(recipients) || recipients.length === 0 || !text?.trim()) {
    return res.status(400).json({ error: 'recipients and text are required' });
  }

  const base = \`\${process.env.OPENWA_API_URL}/api/sessions/\${process.env.OPENWA_SESSION_ID}/messages\`;
  const headers = {
    'Content-Type': 'application/json',
    'X-API-Key': process.env.OPENWA_API_KEY,
  };

  if (recipients.length === 1) {
    const r = recipients[0];
    const bodyText = r.name ? text.replaceAll('{{name}}', r.name) : text;
    const response = await fetch(\`\${base}/send-text\`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ chatId: toChatId(r.phone), text: bodyText }),
    });
    return res.status(response.status).json(await response.json());
  }

  const response = await fetch(\`\${base}/send-bulk\`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      messages: recipients.map((r) => ({
        chatId: toChatId(r.phone),
        type: 'text',
        content: { text },
        ...(r.name ? { variables: { name: r.name } } : {}),
      })),
      options: { delayBetweenMessages: 3000, randomizeDelay: true, stopOnError: false },
    }),
  });
  return res.status(response.status).json(await response.json());
}`;

  const redisSnippet = `# Add these lines to your server's .env file (use a strong random password)
REDIS_ENABLED=true
CACHE_ENABLED=true
REDIS_HOST=redis
REDIS_PASSWORD=<strong-random-password>

# Start the isolated Redis container (no conflict with host port 6379)
cd /path/to/your-gateway
docker compose --profile redis up -d --no-build

# Verify Redis is running and connected
docker ps --filter name=openwa-redis
docker logs --tail 30 openwa-api | grep -i redis`;

  const body = (
    <div className="sg-content">
      <nav className="sg-toc" aria-label="Setup Guide sections">
        <a href="#requirements" className="sg-toc-pill">
          <Server size={14} /> Requirements
        </a>
        <a href="#connect-whatsapp" className="sg-toc-pill">
          <QrCode size={14} /> Connect WhatsApp
        </a>
        <a href="#access-key" className="sg-toc-pill">
          <Key size={14} /> Access Key
        </a>
        <a href="#external-platform" className="sg-toc-pill">
          <Terminal size={14} /> External Platform API
        </a>
        <a href="#redis-cache" className="sg-toc-pill">
          <Zap size={14} /> Redis & Caching
        </a>
        <a href="#troubleshooting" className="sg-toc-pill">
          <ShieldAlert size={14} /> Troubleshooting
        </a>
      </nav>

      {/* Section 1: Requirements */}
      <ScrollReveal delay={0}>
        <section id="requirements" className="sg-card">
          <div className="sg-section-head">
            <div className="sg-icon-badge">
              <Server size={20} />
            </div>
            <div>
              <h2>1. Setup Requirements</h2>
              <p className="sg-section-sub">
                Everything needed before signing in or connecting an external platform with an access key.
              </p>
            </div>
          </div>

          <div className="sg-grid">
            <div className="sg-mini-card">
              <h3>Server / Runtime</h3>
              <ul className="sg-list">
                <li>
                  <strong>Docker &amp; Docker Compose</strong> (recommended) on Linux (<code>amd64</code> or{' '}
                  <code>arm64</code>), or <strong>Node.js &gt;= 22.19</strong> for source installs (Linux glibc 2.34+).
                </li>
                <li>
                  <strong>Outbound internet</strong> to reach WhatsApp Web servers.
                </li>
                <li>
                  <strong>Disk space:</strong> Set <code>MESSAGE_RETENTION_DAYS=30</code> or{' '}
                  <code>MEDIA_DOWNLOAD_ENABLED=false</code> on small disks (50 GB VPS) to prevent unbounded database
                  growth.
                </li>
              </ul>
            </div>

            <div className="sg-mini-card">
              <h3>Engine Memory Guide</h3>
              <ul className="sg-list">
                <li>
                  <strong>
                    <code>whatsapp-web.js</code> (default):
                  </strong>{' '}
                  ~300–500 MB RAM per light session (up to 3+ GiB for busy accounts). Runs headless Chromium; lower ban
                  risk.
                </li>
                <li>
                  <strong>
                    <code>baileys</code> (lightweight):
                  </strong>{' '}
                  ~30–80 MB RAM per session (no browser). Best for tight RAM or multiple sessions; higher ban risk.
                </li>
              </ul>
            </div>

            <div className="sg-mini-card">
              <h3>WhatsApp Account &amp; Network</h3>
              <ul className="sg-list">
                <li>
                  A real phone with WhatsApp to link via <strong>QR code</strong> or pairing code.
                </li>
                <li>
                  <strong>Keep &ldquo;Use proxy&rdquo; unchecked</strong> unless you have a dedicated HTTP/SOCKS proxy
                  server. Never enter a website URL into Proxy URL.
                </li>
                <li>
                  An <strong>HTTPS gateway URL</strong> (current origin: <code>{apiOrigin}</code>) when calling from a
                  web app or backend platform.
                </li>
              </ul>
            </div>

            <div className="sg-mini-card">
              <h3>External Platform Requirements</h3>
              <ul className="sg-list">
                <li>
                  A <strong>backend / server API route</strong> (Node.js, Next.js, PHP, Python, n8n, etc.) to hold the
                  access key securely.
                </li>
                <li>
                  An active WhatsApp session in <strong>Ready</strong> status and its <strong>Session ID</strong>.
                </li>
                <li>
                  Optional: a public HTTPS <strong>Webhook URL</strong> to receive incoming messages &amp; replies live.
                </li>
              </ul>
            </div>
          </div>

          <div className="sg-callout sg-callout-warning">
            <ShieldAlert size={18} />
            <div>
              <strong>Dedicated Number Recommended:</strong> This gateway uses unofficial WhatsApp Web clients (
              <code>whatsapp-web.js</code> / <code>baileys</code>), not Meta&apos;s official Cloud API. Always connect a
              dedicated or secondary number you can afford to lose, warm up new numbers slowly, and message opted-in
              recipients only.
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Section 2: Connect WhatsApp */}
      <ScrollReveal delay={80}>
        <section id="connect-whatsapp" className="sg-card">
          <div className="sg-section-head">
            <div className="sg-icon-badge">
              <Smartphone size={20} />
            </div>
            <div>
              <h2>2. Connect Your WhatsApp Account</h2>
              <p className="sg-section-sub">Follow these steps after signing in with your admin API key.</p>
            </div>
          </div>

          <ol className="sg-steps">
            <li>
              <strong>Sign in to the dashboard:</strong> Enter the private admin API key generated on your server.
              (Never share or commit your server key to GitHub or frontend code.)
            </li>
            <li>
              <strong>Create a session:</strong> Open{' '}
              {isAuthenticated ? <Link to="/sessions">Sessions</Link> : <strong>Sessions</strong>} and click{' '}
              <strong>+ New Session</strong>. Use lowercase letters, numbers, and hyphens only (for example{' '}
              <code>store-bot</code>). <strong>Leave &ldquo;Use proxy&rdquo; unchecked.</strong>
            </li>
            <li>
              <strong>Start &amp; scan QR code:</strong> Click <strong>Start</strong> on the session card, then click{' '}
              <strong>View</strong>. Wait until the status becomes <strong>QR Ready</strong>.
            </li>
            <li>
              <strong>Link from your phone:</strong> Open{' '}
              <strong>WhatsApp &rarr; Settings / Menu &rarr; Linked Devices &rarr; Link a Device</strong> and scan the
              QR code. When complete, status turns <strong>Ready</strong> and your phone number appears.
            </li>
          </ol>
        </section>
      </ScrollReveal>

      {/* Section 3: Access Key */}
      <ScrollReveal delay={80}>
        <section id="access-key" className="sg-card">
          <div className="sg-section-head">
            <div className="sg-icon-badge">
              <Key size={20} />
            </div>
            <div>
              <h2>3. Generate an Access Key for Another Platform</h2>
              <p className="sg-section-sub">
                Create a dedicated, session-scoped key so your external platform can access only the intended WhatsApp
                account.
              </p>
            </div>
          </div>

          <ol className="sg-steps">
            <li>
              Open {isAuthenticated ? <Link to="/api-keys">API Keys</Link> : <strong>API Keys</strong>} and click{' '}
              <strong>Create Key</strong>.
            </li>
            <li>
              Set <strong>Role</strong> to <strong>operator</strong> (gives send, reply, bulk, history, chats, contacts,
              groups, templates, and webhooks access without admin server controls).
            </li>
            <li>
              Under <strong>Allowed Sessions</strong>, tick only the WhatsApp session that this external platform should
              control.
            </li>
            <li>
              <em>Optional (recommended):</em> Under <strong>Denied Permissions</strong>, block{' '}
              <code>calls:manage</code>, <code>apikeys:manage</code>, <code>infra:write</code>, and{' '}
              <code>plugins:write</code> so the key cannot manage calls, create other keys, or change server settings.
            </li>
            <li>Copy the generated key immediately — it is shown only once.</li>
          </ol>

          <div className="sg-table-wrap">
            <table className="sg-table">
              <thead>
                <tr>
                  <th>Scope / Permission</th>
                  <th>Purpose</th>
                  <th>Recommended for External App</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>messages:read</code> / <code>messages:send</code>
                  </td>
                  <td>Send text, media, reply, bulk messages, and read message history</td>
                  <td className="sg-badge-allow">Allow</td>
                </tr>
                <tr>
                  <td>
                    <code>chats:*</code> / <code>contacts:*</code> / <code>groups:*</code>
                  </td>
                  <td>List chats, read contacts, check numbers, manage groups</td>
                  <td className="sg-badge-allow">Allow</td>
                </tr>
                <tr>
                  <td>
                    <code>webhooks:read</code> / <code>webhooks:write</code>
                  </td>
                  <td>Configure callbacks to receive incoming messages &amp; replies</td>
                  <td className="sg-badge-allow">Allow</td>
                </tr>
                <tr>
                  <td>
                    <code>calls:manage</code>
                  </td>
                  <td>Create call links or reject incoming ringing calls</td>
                  <td className="sg-badge-block">Block (optional)</td>
                </tr>
                <tr>
                  <td>
                    <code>apikeys:manage</code> / <code>infra:write</code> / <code>plugins:write</code>
                  </td>
                  <td>Admin key management, server config, and plugin installs</td>
                  <td className="sg-badge-block">Block / Admin-only</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </ScrollReveal>

      {/* Section 4: External Platform API */}
      <ScrollReveal delay={80}>
        <section id="external-platform" className="sg-card">
          <div className="sg-section-head">
            <div className="sg-icon-badge">
              <Terminal size={20} />
            </div>
            <div>
              <h2>4. Connect Another Platform (API Examples)</h2>
              <p className="sg-section-sub">
                Every request uses your gateway URL (<code>{apiOrigin}</code>) and the <code>X-API-Key</code> header.
              </p>
            </div>
          </div>

          <div className="sg-callout sg-callout-danger">
            <ShieldAlert size={18} />
            <div>
              <strong>Security Rule:</strong> Never put <code>OPENWA_API_KEY</code> in public frontend JavaScript (
              <code>VITE_*</code>, <code>NEXT_PUBLIC_*</code>, <code>REACT_APP_*</code>). Always call these endpoints
              from your platform&apos;s backend or serverless API route.
            </div>
          </div>

          <CodeBlock
            id="env"
            label="Backend Environment Variables (.env)"
            code={envSnippet}
            copiedId={copiedId}
            onCopy={handleCopy}
          />

          <div className="sg-table-wrap">
            <table className="sg-table">
              <thead>
                <tr>
                  <th>Action</th>
                  <th>Method &amp; Endpoint</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>List sessions &amp; status</td>
                  <td>
                    <code>GET /api/sessions</code>
                  </td>
                </tr>
                <tr>
                  <td>Send single text message</td>
                  <td>
                    <code>POST /api/sessions/&lt;SESSION_ID&gt;/messages/send-text</code>
                  </td>
                </tr>
                <tr>
                  <td>Send bulk messages (async batch)</td>
                  <td>
                    <code>POST /api/sessions/&lt;SESSION_ID&gt;/messages/send-bulk</code>
                  </td>
                </tr>
                <tr>
                  <td>Check bulk batch progress / cancel</td>
                  <td>
                    <code>GET .../messages/batch/&lt;BATCH_ID&gt;</code> &middot;{' '}
                    <code>POST .../messages/batch/&lt;BATCH_ID&gt;/cancel</code>
                  </td>
                </tr>
                <tr>
                  <td>Reply to a message</td>
                  <td>
                    <code>POST /api/sessions/&lt;SESSION_ID&gt;/messages/reply</code>
                  </td>
                </tr>
                <tr>
                  <td>Read message history</td>
                  <td>
                    <code>GET /api/sessions/&lt;SESSION_ID&gt;/messages?chatId=&lt;CHAT_ID&gt;</code>
                  </td>
                </tr>
                <tr>
                  <td>List chats / contacts</td>
                  <td>
                    <code>GET /api/sessions/&lt;SESSION_ID&gt;/chats</code> &middot;{' '}
                    <code>GET /api/sessions/&lt;SESSION_ID&gt;/contacts</code>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            id="send-text"
            label="Send Single Message (cURL)"
            code={sendTextSnippet}
            copiedId={copiedId}
            onCopy={handleCopy}
          />

          <CodeBlock
            id="send-bulk"
            label="Send Bulk Messages with Safe Delay (cURL)"
            code={sendBulkSnippet}
            copiedId={copiedId}
            onCopy={handleCopy}
          />

          <CodeBlock
            id="reply-history"
            label="Reply & Read Message History (cURL)"
            code={replyAndHistorySnippet}
            copiedId={copiedId}
            onCopy={handleCopy}
          />

          <CodeBlock
            id="node-handler"
            label="Node.js / Vercel Serverless Backend Route"
            code={nodeHandlerSnippet}
            copiedId={copiedId}
            onCopy={handleCopy}
          />

          <div className="sg-callout sg-callout-info">
            <Webhook size={18} />
            <div>
              <strong>Receiving Incoming Messages &amp; Replies:</strong> Open{' '}
              {isAuthenticated ? <Link to="/webhooks">Webhooks</Link> : <strong>Webhooks</strong>} in the dashboard, add
              your platform&apos;s backend HTTPS endpoint, and subscribe to message events (like{' '}
              <code>message.received</code>). OpenWA signs webhook requests with HMAC so your server can verify them.
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Section 5: Redis & Caching */}
      <ScrollReveal delay={80}>
        <section id="redis-cache" className="sg-card">
          <div className="sg-section-head">
            <div className="sg-icon-badge">
              <Zap size={20} />
            </div>
            <div>
              <h2>5. Enable Redis &amp; Caching (Optional Performance Boost)</h2>
              <p className="sg-section-sub">
                Turns on OpenWA&apos;s built-in Redis cache, distributed rate limiting, and optional background queues.
              </p>
            </div>
          </div>

          <CodeBlock id="redis" label="Server Commands" code={redisSnippet} copiedId={copiedId} onCopy={handleCopy} />
          <p className="sg-note">
            The Compose <code>redis</code> profile uses an internal Docker network (no host port <code>6379</code>{' '}
            conflict with other projects) and caps Redis memory at <code>512m</code> (<code>256mb maxmemory</code>).
          </p>
        </section>
      </ScrollReveal>

      {/* Section 6: Troubleshooting */}
      <ScrollReveal delay={80}>
        <section id="troubleshooting" className="sg-card">
          <div className="sg-section-head">
            <div className="sg-icon-badge">
              <BookOpen size={20} />
            </div>
            <div>
              <h2>6. Common Issues &amp; Quick Fixes</h2>
              <p className="sg-section-sub">Fast answers to the most frequent setup problems.</p>
            </div>
          </div>

          <div className="sg-table-wrap">
            <table className="sg-table">
              <thead>
                <tr>
                  <th>Problem</th>
                  <th>Cause &amp; Fix</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <code>net::ERR_TUNNEL_CONNECTION_FAILED</code>
                  </td>
                  <td>
                    A website or invalid URL was entered in the session&apos;s <strong>Proxy</strong> field. Click{' '}
                    <strong>Proxy</strong> on the session card, turn it off, save, and click <strong>Reconnect</strong>.
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>401 Unauthorized</code> / Invalid API key
                  </td>
                  <td>
                    Use the private admin or scoped access key generated on your server, not a Google or third-party API
                    key.
                  </td>
                </tr>
                <tr>
                  <td>
                    <code>403 Forbidden</code> from external platform
                  </td>
                  <td>
                    The access key is scoped to a different session ID or blocks the capability required by that route.
                    Verify <strong>Allowed Sessions</strong> and <strong>Denied Permissions</strong> in{' '}
                    <strong>API Keys</strong>.
                  </td>
                </tr>
                <tr>
                  <td>Account restricted / message not delivered</td>
                  <td>
                    Keep bulk <code>delayBetweenMessages</code> at <code>3000–5000</code> ms with{' '}
                    <code>randomizeDelay: true</code>, warm up new numbers slowly, and avoid cold-messaging unknown
                    contacts.
                  </td>
                </tr>
                <tr>
                  <td>Server disk filling up</td>
                  <td>
                    Set <code>MESSAGE_RETENTION_DAYS=30</code> and/or <code>MEDIA_DOWNLOAD_ENABLED=false</code> in your
                    server <code>.env</code>, then restart OpenWA.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );

  if (isAuthenticated) {
    return (
      <div className="page-container setup-guide-page">
        <PageHeader
          title="Setup Guide"
          subtitle="Server requirements, WhatsApp QR setup, access keys, and external platform API integration"
        />
        {body}
      </div>
    );
  }

  return (
    <PublicLayout isAuthenticated={false}>
      <div className="sg-public-intro">
        <h1>Setup Guide</h1>
        <p className="sg-public-sub">
          Requirements, WhatsApp connection, access keys, and external platform integration
        </p>
      </div>
      {body}
    </PublicLayout>
  );
}

export default SetupGuide;

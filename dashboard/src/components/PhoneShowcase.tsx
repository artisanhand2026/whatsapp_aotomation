import { Check, Eye, Key, QrCode, Send, Sparkles, Users, Webhook } from 'lucide-react';
import './PhoneShowcase.css';

export function PhoneShowcase() {
  return (
    <div className="ps-stage" aria-hidden="true">
      {/* Subtle dashed orbit lines connecting floating cards */}
      <svg className="ps-orbits" viewBox="0 0 560 440" fill="none">
        <path
          d="M95 140 C150 90, 210 110, 245 145"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
          strokeDasharray="5 6"
        />
        <path
          d="M465 130 C410 85, 355 110, 320 148"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
          strokeDasharray="5 6"
        />
        <path
          d="M110 295 C155 340, 220 345, 255 315"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.2"
          strokeDasharray="5 6"
        />
        <circle cx="195" cy="96" r="3" fill="rgba(255,255,255,0.45)" />
        <circle cx="385" cy="92" r="2.5" fill="rgba(255,255,255,0.35)" />
      </svg>

      {/* Ambient dark halo under phone */}
      <div className="ps-halo" />

      {/* Center 3D Phone Frame */}
      <div className="ps-phone">
        <div className="ps-phone-notch" />
        <div className="ps-phone-screen">
          <div className="ps-screen-top">
            <span className="ps-screen-dot" />
            <span>OpenMessage</span>
            <span className="ps-screen-pill">Live</span>
          </div>

          <div className="ps-screen-center">
            <div className="ps-screen-logo">
              <img src="/openmessage-logo.svg" alt="" />
            </div>
            <div className="ps-screen-title">Gateway Ready</div>
            <div className="ps-screen-sub">24/7 Server Connected</div>
          </div>

          <div className="ps-screen-chats">
            <div className="ps-chat-row ps-chat-in">
              <span>Order #1042 status?</span>
            </div>
            <div className="ps-chat-row ps-chat-out">
              <span>Shipped &middot; Delivered</span>
              <Check size={11} />
            </div>
          </div>

          <div className="ps-screen-bar">
            <Send size={13} />
            <span>API &amp; Webhooks Active</span>
          </div>
        </div>
      </div>

      {/* Top-left floating card: Bulk Batches */}
      <div className="ps-float-card ps-card-tl">
        <span className="ps-check-badge">
          <Check size={11} />
        </span>
        <div className="ps-fc-icon">
          <Users size={18} />
        </div>
        <span className="ps-fc-label">Bulk Batches</span>
      </div>

      {/* Top-right floating card: Contacts & History */}
      <div className="ps-float-card ps-card-tr">
        <span className="ps-check-badge">
          <Check size={11} />
        </span>
        <div className="ps-fc-icon">
          <Webhook size={18} />
        </div>
        <span className="ps-fc-label">Live Webhooks</span>
      </div>

      {/* Bottom-left floating analytics card with upward sparkline */}
      <div className="ps-chart-card ps-card-bl">
        <div className="ps-chart-head">
          <div>
            <span className="ps-chart-kicker">Delivered</span>
            <div className="ps-chart-val">1,250</div>
          </div>
          <div className="ps-eye-chip">
            <Eye size={14} />
          </div>
        </div>
        <svg className="ps-sparkline" viewBox="0 0 130 38" fill="none">
          <defs>
            <linearGradient id="psSparkFill" x1="0" y1="0" x2="0" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M2 32 L26 24 L48 27 L72 15 L96 18 L124 4 L124 38 L2 38 Z" fill="url(#psSparkFill)" />
          <path
            d="M2 32 L26 24 L48 27 L72 15 L96 18 L124 4"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="124" cy="4" r="3" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Bottom-right stacked pill badges (like "Best / Best Offer / 24/7") */}
      <div className="ps-pill-stack">
        <div className="ps-stack-pill ps-sp-1">
          <Sparkles size={13} />
          <span>Instant QR</span>
        </div>
        <div className="ps-stack-pill ps-sp-2">
          <Key size={13} />
          <span>Access Key API</span>
        </div>
        <div className="ps-stack-pill ps-sp-3">
          <QrCode size={13} />
          <span>24/7 Active</span>
        </div>
      </div>
    </div>
  );
}

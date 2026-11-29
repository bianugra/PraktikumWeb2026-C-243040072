'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SettingsClient() {
  const [shareWithFamily, setShareWithFamily] = useState(true);
  const [dolbyVision, setDolbyVision] = useState(true);
  const [autoplayTrailers, setAutoplayTrailers] = useState(false);
  const [subtitleLang, setSubtitleLang] = useState('Indonesia / English');

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div
        className="liquid-glass-strong"
        style={{
          borderRadius: '28px',
          padding: '24px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link
            href="/"
            className="liquid-pill"
            aria-label="Back to Home"
            style={{ width: '40px', height: '40px', display: 'grid', placeItems: 'center', fontWeight: 700 }}
          >
            ←
          </Link>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Settings & Subscriptions</h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Liquid Glass Preferences • Inspired by visionOS / Apple TV+
            </p>
          </div>
        </div>

        <span
          style={{
            padding: '6px 14px',
            borderRadius: '9999px',
            background: 'rgba(52, 199, 89, 0.16)',
            border: '1px solid rgba(52, 199, 89, 0.45)',
            color: '#4ade80',
            fontSize: '0.78rem',
            fontWeight: 700,
          }}
        >
          ● Active Member
        </span>
      </div>

      {/* Main Liquid Glass Settings Panel (Inspired by Reference Image 3) */}
      <div className="liquid-glass-strong" style={{ borderRadius: '28px', padding: '26px 28px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Active Subscriptions */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Active</h2>
            <span style={{ fontSize: '0.85rem', color: '#60a5fa', fontWeight: 600 }}>Sort ↑↓</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              className="liquid-glass"
              style={{
                borderRadius: '18px',
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: '#05070c',
                    border: '1px solid rgba(255,255,255,0.2)',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                  }}
                >
                  CG+
                </div>
                <div>
                  <div style={{ fontWeight: 700 }}>CineGlass+</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    4K HDR & Anime Pass • Renews Dec 29
                  </div>
                </div>
              </div>
              <div style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>$6.99 ›</div>
            </div>

            <div
              className="liquid-glass"
              style={{
                borderRadius: '18px',
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #ff9933, #f97316)',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    color: '#fff',
                  }}
                >
                  IMAX
                </div>
                <div>
                  <div style={{ fontWeight: 700 }}>IMAX Enhanced Pass</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Spatial Audio & Director&apos;s Cut • Renews Dec 29
                  </div>
                </div>
              </div>
              <div style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>$14.99 ›</div>
            </div>
          </div>
        </section>

        {/* Playback & Glass Preferences */}
        <section>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>Playback & Preferences</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              className="liquid-glass"
              style={{
                borderRadius: '18px',
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>Share with Family</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Eligible subscriptions will automatically be shared with your family.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={shareWithFamily}
                data-checked={shareWithFamily}
                onClick={() => setShareWithFamily((v) => !v)}
                className="liquid-toggle"
              >
                <span className="liquid-toggle-thumb" />
              </button>
            </div>

            <div
              className="liquid-glass"
              style={{
                borderRadius: '18px',
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>4K Dolby Vision & Liquid HDR</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Stream highest available bitrate on desktop displays.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={dolbyVision}
                data-checked={dolbyVision}
                onClick={() => setDolbyVision((v) => !v)}
                className="liquid-toggle"
              >
                <span className="liquid-toggle-thumb" />
              </button>
            </div>

            <div
              className="liquid-glass"
              style={{
                borderRadius: '18px',
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>Autoplay Hero Trailers</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Automatically preview trailers when hovering featured titles.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoplayTrailers}
                data-checked={autoplayTrailers}
                onClick={() => setAutoplayTrailers((v) => !v)}
                className="liquid-toggle"
              >
                <span className="liquid-toggle-thumb" />
              </button>
            </div>

            <div
              className="liquid-glass"
              style={{
                borderRadius: '18px',
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>Default Subtitle Language</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Current: {subtitleLang}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setSubtitleLang((prev) =>
                    prev === 'Indonesia / English' ? 'English (CC)' : 'Indonesia / English'
                  )
                }
                className="liquid-pill"
                style={{ padding: '7px 14px', fontSize: '0.82rem', fontWeight: 600, color: '#fff', cursor: 'pointer' }}
              >
                Switch
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

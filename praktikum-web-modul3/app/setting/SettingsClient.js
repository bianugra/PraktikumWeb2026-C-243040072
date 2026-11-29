'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SettingsClient() {
  const [shareFamily, setShareFamily] = useState(true);
  const [dolby, setDolby] = useState(true);
  const [autoplay, setAutoplay] = useState(false);
  const [sub, setSub] = useState('Indonesia / English');

  const Row = ({ title, desc, children }) => (
    <div className="glass" style={{ borderRadius: 18, padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
      <div>
        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{title}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>{desc}</div>
      </div>
      {children}
    </div>
  );

  const Toggle = ({ on, set }) => (
    <button type="button" role="switch" aria-checked={on} data-on={on} onClick={() => set(v => !v)} className="toggle">
      <span className="toggle-thumb" />
    </button>
  );

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Header */}
      <div className="glass-strong" style={{ borderRadius: 28, padding: '24px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link href="/" className="pill" style={{ width: 40, height: 40, padding: 0, display: 'grid', placeItems: 'center', fontWeight: 700 }}>←</Link>
          <div>
            <h1 style={{ fontSize: '1.7rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Subscriptions</h1>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>Liquid Glass Preferences · visionOS Style</p>
          </div>
        </div>
        <span style={{ padding: '5px 13px', borderRadius: 9999, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.35)', color: '#16a34a', fontSize: '0.78rem', fontWeight: 700 }}>● Active</span>
      </div>

      <div className="glass-strong" style={{ borderRadius: 28, padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        {/* Active subscriptions */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>Active</h2>
            <span style={{ fontSize: '0.84rem', color: 'var(--accent)', fontWeight: 600 }}>Sort ↑↓</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Row title="CineGlass+" desc="4K HDR & Anime Pass · Renews Dec 29">
              <div style={{ fontWeight: 700, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>$6.99 ›</div>
            </Row>
            <Row title="IMAX Enhanced Pass" desc="Spatial Audio & Director's Cut · Renews Dec 29">
              <div style={{ fontWeight: 700, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>$14.99 ›</div>
            </Row>
          </div>
        </section>

        {/* Options */}
        <section>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>Options</h2>
          <div className="glass" style={{ borderRadius: 18, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>CineGlass All-in-One</div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              Nikmati ribuan film, anime, dan konten premium. Termasuk akses ke semua kategori dan kualitas 4K Dolby Vision.
            </p>
            <span style={{ fontSize: '0.84rem', color: 'var(--accent)', fontWeight: 700, cursor: 'pointer' }}>Coba Sekarang</span>
          </div>
        </section>

        {/* Preferences */}
        <section>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>Preferences</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Row title="Share with Family" desc="Subscriptions shared automatically with your family.">
              <Toggle on={shareFamily} set={setShareFamily} />
            </Row>
            <Row title="4K Dolby Vision & Liquid HDR" desc="Stream highest available bitrate on desktop displays.">
              <Toggle on={dolby} set={setDolby} />
            </Row>
            <Row title="Autoplay Trailers" desc="Preview trailers automatically when hovering featured titles.">
              <Toggle on={autoplay} set={setAutoplay} />
            </Row>
            <Row title={`Subtitle: ${sub}`} desc="Pilih bahasa subtitle default.">
              <button type="button" onClick={() => setSub(s => s === 'Indonesia / English' ? 'English (CC)' : 'Indonesia / English')}
                className="pill" style={{ padding: '7px 14px', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                Switch
              </button>
            </Row>
          </div>
        </section>
      </div>
    </div>
  );
}

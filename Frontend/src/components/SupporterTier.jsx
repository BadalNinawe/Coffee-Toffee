import React from "react";

const supporterTiers = [
  {
    name: "Seedling",
    range: "$1 – $25",
    description: "Starting your impact journey",
    supporters: 412,
    icon: "🌱",
    accent: "#22c55e",
    accentBg: "#22c55e18",
    accentBorder: "#22c55e40",
    accentGlow: "#22c55e28",
  },
  {
    name: "Sapphire",
    range: "$26 – $100",
    description: "Growing our community",
    supporters: 356,
    icon: "💎",
    accent: "#3b82f6",
    accentBg: "#3b82f618",
    accentBorder: "#3b82f640",
    accentGlow: "#3b82f628",
  },
  {
    name: "Gold",
    range: "$101 – $500",
    description: "Making a real difference",
    supporters: 278,
    icon: "⭐",
    accent: "#f59e0b",
    accentBg: "#f59e0b18",
    accentBorder: "#f59e0b40",
    accentGlow: "#f59e0b28",
  },
  {
    name: "Platinum",
    range: "$501 – $1,000",
    description: "Powering meaningful change",
    supporters: 134,
    icon: "👑",
    accent: "#94a3b8",
    accentBg: "#94a3b818",
    accentBorder: "#94a3b840",
    accentGlow: "#94a3b828",
  },
  {
    name: "Diamond",
    range: "$1,001+",
    description: "Transforming lives together",
    supporters: 68,
    icon: "💠",
    accent: "#f97316",
    accentBg: "#f9731618",
    accentBorder: "#f9731440",
    accentGlow: "#f9731428",
    topTier: true,
  },
];

const maxSupporters = Math.max(...supporterTiers.map((t) => t.supporters));

export default function SupporterTiers() {
  return (
    <>
      <style>{styles}</style>

      <section className="st-section">
        {/* Header */}
        <div className="st-header">
          <div className="st-header-left">
            <div className="st-header-icon">🏆</div>
            <div>
              <h2 className="st-title">Supporter Tiers</h2>
              <p className="st-subtitle">
                Recognizing supporters based on their contribution level
              </p>
            </div>
          </div>
          <div className="st-tier-count">{supporterTiers.length} tiers</div>
        </div>

        {/* Tiers Grid */}
        <div className="st-grid">
          {supporterTiers.map((tier, i) => {
            const pct = Math.round((tier.supporters / maxSupporters) * 100);
            return (
              <div
                key={tier.name}
                className={`st-card${tier.topTier ? " st-card-top" : ""}`}
                style={{
                  "--accent": tier.accent,
                  "--accent-bg": tier.accentBg,
                  "--accent-bd": tier.accentBorder,
                  "--accent-glow": tier.accentGlow,
                  animationDelay: `${i * 70}ms`,
                }}
              >
                {/* Top accent bar */}
                <div className="st-card-bar" />

                {/* Top Tier badge */}
                {tier.topTier && (
                  <span className="st-top-badge">✦ Top Tier</span>
                )}

                {/* Icon */}
                <div className="st-icon-wrap">
                  <span className="st-icon">{tier.icon}</span>
                </div>

                {/* Name */}
                <h3 className="st-name">{tier.name}</h3>

                {/* Range */}
                <p className="st-range">{tier.range}</p>

                {/* Description */}
                <p className="st-desc">{tier.description}</p>

                {/* Progress bar + count */}
                <div className="st-footer">
                  <div className="st-progress-wrap">
                    <div className="st-progress-track">
                      <div
                        className="st-progress-fill"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <div className="st-count-row">
                    <span className="st-count-icon">👥</span>
                    <span className="st-count">
                      {tier.supporters.toLocaleString()}
                    </span>
                    <span className="st-count-label">supporters</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

  @keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }

  /* ── SECTION ── */
  .st-section {
    font-family: 'DM Sans', sans-serif;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 24px;
    padding: 24px;
    position: relative;
    overflow: hidden;
  }
  .st-section::before {
    content: '';
    position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
  }
  @media (max-width: 767px) { .st-section { padding: 16px; border-radius: 18px; } }

  /* ── HEADER ── */
  .st-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 24px;
    position: relative;
  }
  .st-header-left { display: flex; align-items: center; gap: 14px; }
  .st-header-icon {
    width: 44px; height: 44px; border-radius: 13px; flex-shrink: 0;
    background: linear-gradient(135deg, #f97316, #ef4444);
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    box-shadow: 0 5px 16px #f9731440;
  }
  .st-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 800; color: #f1f5f9; line-height: 1.2;
  }
  .st-subtitle { font-size: 13px; color: #64748b; margin-top: 3px; }

  .st-tier-count {
    padding: 6px 14px; border-radius: 99px;
    background: #f9731615; border: 1px solid #f9731430;
    color: #f97316; font-size: 13px; font-weight: 600;
    white-space: nowrap;
  }

  /* ── GRID ── */
  .st-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    gap: 14px;
    position: relative;
  }
  @media (max-width: 480px) { .st-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; } }
  @media (max-width: 320px) { .st-grid { grid-template-columns: 1fr; } }

  /* ── CARD ── */
  .st-card {
    background: #060d1a;
    border: 1px solid #1e3a5f;
    border-radius: 18px;
    padding: 18px 14px 14px;
    display: flex; flex-direction: column; align-items: center;
    gap: 8px; text-align: center;
    position: relative; overflow: hidden;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
    animation: fadeUp 0.45s ease both;
  }
  .st-card::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 50% 0%, var(--accent-bg) 0%, transparent 70%);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.25s;
  }
  .st-card:hover { border-color: var(--accent-bd); box-shadow: 0 8px 30px var(--accent-glow); transform: translateY(-4px); }
  .st-card:hover::before { opacity: 1; }

  .st-card-top {
    border-color: var(--accent-bd);
    box-shadow: 0 4px 20px var(--accent-glow);
  }

  /* accent bar */
  .st-card-bar {
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    border-radius: 18px 18px 0 0;
    background: var(--accent);
    opacity: 0.75;
    transition: opacity 0.2s;
  }
  .st-card:hover .st-card-bar { opacity: 1; }

  /* top badge */
  .st-top-badge {
    position: absolute; top: 10px; right: 10px;
    background: linear-gradient(135deg, #f97316, #ef4444);
    color: #fff; font-size: 9px; font-weight: 700;
    padding: 3px 8px; border-radius: 99px;
    letter-spacing: 0.04em;
    box-shadow: 0 2px 8px #f9731440;
  }

  /* icon */
  .st-icon-wrap {
    width: 52px; height: 52px; border-radius: 50%;
    background: var(--accent-bg);
    border: 1px solid var(--accent-bd);
    display: flex; align-items: center; justify-content: center;
    margin-top: 6px; flex-shrink: 0;
    transition: box-shadow 0.2s;
  }
  .st-card:hover .st-icon-wrap { box-shadow: 0 4px 16px var(--accent-glow); }
  .st-icon { font-size: 24px; line-height: 1; }

  /* text */
  .st-name {
    font-family: 'Playfair Display', serif;
    font-size: 16px; font-weight: 700; color: #f1f5f9;
    margin-top: 2px; line-height: 1.2;
  }
  .st-range {
    font-size: 13px; font-weight: 700; color: var(--accent);
    letter-spacing: 0.02em;
  }
  .st-desc {
    font-size: 12px; color: #64748b; line-height: 1.5;
    min-height: 36px;
  }

  /* footer */
  .st-footer {
    width: 100%;
    margin-top: auto;
    padding-top: 10px;
    border-top: 1px solid #1e3a5f;
    display: flex; flex-direction: column; gap: 7px;
  }

  /* progress */
  .st-progress-wrap { width: 100%; }
  .st-progress-track {
    width: 100%; height: 4px; border-radius: 99px;
    background: #1e3a5f;
    overflow: hidden;
  }
  .st-progress-fill {
    height: 100%; border-radius: 99px;
    background: var(--accent);
    opacity: 0.8;
    transition: width 0.8s cubic-bezier(0.25, 1, 0.5, 1);
  }

  /* count row */
  .st-count-row {
    display: flex; align-items: center; justify-content: center; gap: 5px;
  }
  .st-count-icon { font-size: 12px; }
  .st-count { font-size: 14px; font-weight: 700; color: #f1f5f9; }
  .st-count-label { font-size: 12px; color: #64748b; }
`;

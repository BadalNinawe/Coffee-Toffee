import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaTrophy,
  FaMedal,
  FaAward,
  FaCoins,
  FaExchangeAlt,
} from "react-icons/fa";

const BASE_URL = "http://localhost:5000";

const RANK_CONFIG = {
  1: {
    icon: <FaTrophy />,
    accent: "#f59e0b",
    bg: "#f59e0b18",
    border: "#f59e0b40",
    glow: "#f59e0b30",
    label: "Gold",
  },
  2: {
    icon: <FaMedal />,
    accent: "#94a3b8",
    bg: "#94a3b818",
    border: "#94a3b840",
    glow: "#94a3b828",
    label: "Silver",
  },
  3: {
    icon: <FaAward />,
    accent: "#f97316",
    bg: "#f9731618",
    border: "#f9731440",
    glow: "#f9731428",
    label: "Bronze",
  },
};

const getAvatar = (pic, name) =>
  pic
    ? pic.startsWith("http")
      ? pic
      : `${BASE_URL}${pic}`
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(name || "U")}&background=f97316&color=fff`;

function RankBadge({ rank }) {
  const cfg = RANK_CONFIG[rank];
  if (cfg) {
    return (
      <div
        className="ts-rank-icon"
        style={{
          "--acc": cfg.accent,
          "--acc-bg": cfg.bg,
          "--acc-bd": cfg.border,
        }}
      >
        {cfg.icon}
      </div>
    );
  }
  return <div className="ts-rank-num">{rank}</div>;
}

function TopSupporters() {
  const [supporters, setSupporters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopSupporters();
  }, []);

  const fetchTopSupporters = async () => {
    try {
      const { data } = await axios.get(
        `${BASE_URL}/api/support/getFiveSupport`,
        { withCredentials: true },
      );
      setSupporters(data.data || []);
    } catch (err) {
      console.error(err?.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>

      <div className="ts-root">
        {/* ── Header ── */}
        <div className="ts-header">
          <div className="ts-header-left">
            <div className="ts-header-icon">
              <FaTrophy />
            </div>
            <div>
              <h1 className="ts-title">Top Supporters</h1>
              <p className="ts-subtitle">
                Community members who contributed the most
              </p>
            </div>
          </div>
          {!loading && supporters.length > 0 && (
            <div className="ts-count-badge">{supporters.length} members</div>
          )}
        </div>

        {/* ── Loading ── */}
        {loading && (
          <div className="ts-loading">
            <div className="ts-spinner" />
          </div>
        )}

        {/* ── Empty ── */}
        {!loading && supporters.length === 0 && (
          <div className="ts-empty">
            <div className="ts-empty-icon">🏆</div>
            <h2 className="ts-empty-title">No supporters yet</h2>
            <p className="ts-empty-sub">Be the first to make a contribution.</p>
          </div>
        )}

        {!loading && supporters.length > 0 && (
          <>
            {/* ── Podium (top 3) ── */}
            <div className="ts-podium">
              {supporters.slice(0, 3).map((s, i) => {
                const cfg = RANK_CONFIG[s.rank] || RANK_CONFIG[3];
                return (
                  <div
                    key={s.supporterId}
                    className="ts-podium-card"
                    style={{
                      "--acc": cfg.accent,
                      "--acc-bg": cfg.bg,
                      "--acc-bd": cfg.border,
                      "--acc-glow": cfg.glow,
                      animationDelay: `${i * 80}ms`,
                    }}
                  >
                    <div className="ts-podium-bar" />

                    {/* rank label */}
                    <span className="ts-podium-label">{cfg.label}</span>

                    {/* rank icon */}
                    <div className="ts-podium-rank-icon">{cfg.icon}</div>

                    {/* avatar */}
                    <div className="ts-podium-avatar-wrap">
                      <img
                        src={getAvatar(s.profilePicture, s.username)}
                        alt={s.username}
                        className="ts-podium-avatar"
                      />
                      <span className="ts-podium-rank-num">{s.rank}</span>
                    </div>

                    <h2 className="ts-podium-name">{s.username}</h2>
                    <p className="ts-podium-email">{s.email}</p>

                    <div className="ts-podium-contribution">
                      <FaCoins style={{ fontSize: 12 }} />₹
                      {s.totalContribution?.toLocaleString()}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── Leaderboard table ── */}
            <div className="ts-board">
              <div className="ts-board-header">
                <h2 className="ts-board-title">Supporters Leaderboard</h2>
              </div>

              <div className="ts-board-list">
                {supporters.map((s, i) => (
                  <div
                    key={s.supporterId}
                    className="ts-row"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    {/* Rank */}
                    <RankBadge rank={s.rank} />

                    {/* Avatar + Name */}
                    <img
                      src={getAvatar(s.profilePicture, s.username)}
                      alt={s.username}
                      className="ts-row-avatar"
                    />
                    <div className="ts-row-info">
                      <p className="ts-row-name">{s.username}</p>
                      <p className="ts-row-email">{s.email}</p>
                    </div>

                    {/* Stats */}
                    <div className="ts-row-stats">
                      <div className="ts-stat ts-stat-green">
                        <span className="ts-stat-label">Contribution</span>
                        <span className="ts-stat-value">
                          <FaCoins style={{ fontSize: 11 }} />₹
                          {s.totalContribution?.toLocaleString()}
                        </span>
                      </div>
                      <div className="ts-stat ts-stat-blue">
                        <span className="ts-stat-label">Transactions</span>
                        <span className="ts-stat-value">
                          <FaExchangeAlt style={{ fontSize: 11 }} />
                          {s.totalTransactions}
                        </span>
                      </div>
                    </div>

                    {/* Supported Creators */}
                    {s.supportedCreators?.length > 0 && (
                      <div className="ts-creators">
                        <p className="ts-creators-label">Supported</p>
                        <div className="ts-creators-list">
                          {s.supportedCreators.map((c) => (
                            <div key={c._id} className="ts-creator-chip">
                              <img
                                src={getAvatar(
                                  c.profilePic || c.profilePicture,
                                  c.username,
                                )}
                                alt={c.username}
                                className="ts-creator-avatar"
                              />
                              <span>@{c.username}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default TopSupporters;

/* ─────────────────────────── STYLES ─────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

  @keyframes fadeUp  { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
  @keyframes spin    { to   { transform: rotate(360deg); } }

  /* ── ROOT ── */
  .ts-root {
    font-family: 'DM Sans', sans-serif;
    display: flex; flex-direction: column; gap: 20px;
  }

  /* ── HEADER ── */
  .ts-header {
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 12px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f; border-radius: 24px;
    padding: 22px 24px;
    position: relative; overflow: hidden;
  }
  .ts-header::before {
    content: ''; position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.025'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
  }
  @media (max-width:767px) { .ts-header { padding: 16px; border-radius: 18px; } }

  .ts-header-left { display: flex; align-items: center; gap: 14px; }
  .ts-header-icon {
    width: 46px; height: 46px; border-radius: 14px; flex-shrink: 0;
    background: linear-gradient(135deg, #f59e0b, #f97316);
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 18px;
    box-shadow: 0 5px 18px #f59e0b40;
  }
  .ts-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 800; color: #f1f5f9; line-height: 1.2;
  }
  .ts-subtitle { font-size: 13px; color: #64748b; margin-top: 3px; }
  .ts-count-badge {
    padding: 6px 14px; border-radius: 99px;
    background: #f9731615; border: 1px solid #f9731430;
    color: #f97316; font-size: 13px; font-weight: 600; white-space: nowrap;
  }

  /* ── LOADING ── */
  .ts-loading {
    display: flex; align-items: center; justify-content: center;
    min-height: 240px;
  }
  .ts-spinner {
    width: 36px; height: 36px; border-radius: 50%;
    border: 3px solid #1e3a5f; border-top-color: #f97316;
    animation: spin 0.75s linear infinite;
  }

  /* ── EMPTY ── */
  .ts-empty {
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f; border-radius: 20px;
    padding: 60px 24px; text-align: center;
  }
  .ts-empty-icon { font-size: 42px; margin-bottom: 12px; }
  .ts-empty-title {
    font-family: 'Playfair Display', serif;
    font-size: 18px; font-weight: 700; color: #f1f5f9;
  }
  .ts-empty-sub { font-size: 13px; color: #64748b; margin-top: 6px; }

  /* ── PODIUM ── */
  .ts-podium {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }
  @media (max-width: 600px) { .ts-podium { grid-template-columns: 1fr; } }

  .ts-podium-card {
    background: #060d1a;
    border: 1px solid var(--acc-bd);
    border-radius: 20px;
    padding: 22px 16px 18px;
    display: flex; flex-direction: column; align-items: center; gap: 8px;
    text-align: center; position: relative; overflow: hidden;
    box-shadow: 0 4px 20px var(--acc-glow);
    transition: transform 0.2s, box-shadow 0.2s;
    animation: fadeUp 0.5s ease both;
  }
  .ts-podium-card::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at 50% 0%, var(--acc-bg) 0%, transparent 65%);
    pointer-events: none;
  }
  .ts-podium-card:hover { transform: translateY(-4px); box-shadow: 0 10px 32px var(--acc-glow); }

  .ts-podium-bar {
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    border-radius: 20px 20px 0 0;
    background: var(--acc);
  }
  .ts-podium-label {
    font-size: 10px; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.08em; color: var(--acc);
    background: var(--acc-bg); border: 1px solid var(--acc-bd);
    padding: 3px 10px; border-radius: 99px;
  }
  .ts-podium-rank-icon {
    font-size: 22px; color: var(--acc);
    filter: drop-shadow(0 2px 6px var(--acc-glow));
  }

  .ts-podium-avatar-wrap { position: relative; }
  .ts-podium-avatar {
    width: 72px; height: 72px; border-radius: 50%;
    object-fit: cover;
    border: 3px solid var(--acc-bd);
    display: block;
    box-shadow: 0 4px 16px var(--acc-glow);
  }
  .ts-podium-rank-num {
    position: absolute; bottom: 0; right: -2px;
    width: 22px; height: 22px; border-radius: 50%;
    background: var(--acc); color: #060d1a;
    font-size: 11px; font-weight: 800;
    display: flex; align-items: center; justify-content: center;
    border: 2px solid #060d1a;
  }

  .ts-podium-name {
    font-family: 'Playfair Display', serif;
    font-size: 15px; font-weight: 700; color: #f1f5f9;
    margin-top: 2px;
  }
  .ts-podium-email { font-size: 12px; color: #64748b; }
  .ts-podium-contribution {
    display: inline-flex; align-items: center; gap: 6px;
    background: var(--acc-bg); border: 1px solid var(--acc-bd);
    color: var(--acc); font-size: 13px; font-weight: 700;
    padding: 6px 14px; border-radius: 99px; margin-top: 4px;
  }

  /* ── BOARD ── */
  .ts-board {
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 20px;
    overflow: hidden;
  }
  .ts-board-header {
    padding: 16px 20px;
    border-bottom: 1px solid #1e3a5f;
    background: #060d1a50;
  }
  .ts-board-title {
    font-family: 'Playfair Display', serif;
    font-size: 16px; font-weight: 700; color: #f1f5f9;
  }
  .ts-board-list { display: flex; flex-direction: column; }

  /* ── ROW ── */
  .ts-row {
    display: flex; flex-wrap: wrap; align-items: center; gap: 14px;
    padding: 14px 20px;
    border-bottom: 1px solid #1e3a5f20;
    transition: background 0.15s;
    animation: fadeUp 0.4s ease both;
  }
  .ts-row:last-child { border-bottom: none; }
  .ts-row:hover { background: #1e3a5f25; }
  @media (max-width: 767px) { .ts-row { padding: 12px 14px; gap: 10px; } }

  /* rank badge */
  .ts-rank-icon {
    width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0;
    background: var(--acc-bg); border: 1px solid var(--acc-bd);
    color: var(--acc);
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
  }
  .ts-rank-num {
    width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0;
    background: #1e3a5f; border: 1px solid #2e5080;
    color: #94a3b8; font-size: 13px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
  }

  .ts-row-avatar {
    width: 46px; height: 46px; border-radius: 50%;
    object-fit: cover; border: 2px solid #1e3a5f; flex-shrink: 0;
  }
  .ts-row-info { flex: 1; min-width: 120px; }
  .ts-row-name { font-size: 14px; font-weight: 600; color: #f1f5f9; }
  .ts-row-email { font-size: 12px; color: #64748b; margin-top: 2px; }

  /* stats */
  .ts-row-stats { display: flex; gap: 8px; flex-wrap: wrap; }
  .ts-stat {
    padding: 7px 12px; border-radius: 12px;
    display: flex; flex-direction: column; gap: 3px;
  }
  .ts-stat-green { background: #22c55e15; border: 1px solid #22c55e30; }
  .ts-stat-blue  { background: #3b82f615; border: 1px solid #3b82f630; }
  .ts-stat-label { font-size: 10px; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; }
  .ts-stat-value {
    display: flex; align-items: center; gap: 5px;
    font-size: 13px; font-weight: 700;
  }
  .ts-stat-green .ts-stat-value { color: #22c55e; }
  .ts-stat-blue  .ts-stat-value { color: #3b82f6; }

  /* creators */
  .ts-creators { min-width: 0; }
  .ts-creators-label { font-size: 11px; color: #64748b; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.05em; }
  .ts-creators-list { display: flex; flex-wrap: wrap; gap: 6px; }
  .ts-creator-chip {
    display: inline-flex; align-items: center; gap: 6px;
    background: #f9731615; border: 1px solid #f9731430;
    padding: 4px 10px; border-radius: 99px;
    font-size: 12px; font-weight: 500; color: #f97316;
  }
  .ts-creator-avatar {
    width: 20px; height: 20px; border-radius: 50%;
    object-fit: cover; border: 1px solid #f9731440;
  }
`;

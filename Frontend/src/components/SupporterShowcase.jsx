import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Trophy,
  TrendingUp,
  Users,
  CreditCard,
  Clock,
  ExternalLink,
} from "lucide-react";
import LeftBar from "./LeftBar";

function SupporterShowcase() {
  const BASE_URL = "http://localhost:5000";
  const [loading, setLoading] = useState(true);
  const [supporters, setSupporters] = useState([]);
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalAmount: 0,
    totalTransactions: 0,
    totalSupporters: 0,
  });

  const fetchSupporters = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        "http://localhost:5000/api/support/get-allsupporter",
        { withCredentials: true },
      );
      setSupporters(data.supporters || []);
      setStats(data.stats || {});
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSupporters();
  }, []);

  const timeAgo = (date) => {
    if (!date) return "Unknown";
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    const intervals = [
      { label: "year", seconds: 31536000 },
      { label: "month", seconds: 2592000 },
      { label: "day", seconds: 86400 },
      { label: "hour", seconds: 3600 },
      { label: "minute", seconds: 60 },
    ];
    for (const interval of intervals) {
      const count = Math.floor(seconds / interval.seconds);
      if (count >= 1)
        return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
    }
    return "Just now";
  };

  const getProfileSrc = (supporter) =>
    supporter.profilePicture
      ? `${BASE_URL}/${supporter.profilePicture.replace(/^\/+/, "")}`
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(supporter.username || "U")}&background=f97316&color=fff`;

  const rankMedal = (i) => {
    if (i === 0) return { emoji: "🥇", cls: "ss-rank-gold" };
    if (i === 1) return { emoji: "🥈", cls: "ss-rank-silver" };
    if (i === 2) return { emoji: "🥉", cls: "ss-rank-bronze" };
    return { emoji: `#${i + 1}`, cls: "ss-rank-default" };
  };

  return (
    <>
      <style>{styles}</style>
      <div className="ss-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        <div className="ss-layout">
          <LeftBar />

          <main className="ss-main">
            {/* ── HERO ── */}
            <div className="ss-hero">
              <div className="ss-hero-left">
                <div className="ss-hero-icon">
                  <Trophy size={22} />
                </div>
                <div>
                  <h1 className="ss-hero-title">Supporter Showcase</h1>
                  <p className="ss-hero-sub">
                    Recognizing the amazing people who support your journey
                  </p>
                </div>
              </div>
            </div>

            {/* ── STATS ── */}
            <div className="ss-stats-grid">
              <div className="ss-stat-card">
                <div className="ss-stat-icon ss-stat-icon-green">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <p className="ss-stat-label">Total Earnings</p>
                  <p className="ss-stat-value ss-val-green">
                    ₹{stats.totalAmount}
                  </p>
                </div>
              </div>
              <div className="ss-stat-card">
                <div className="ss-stat-icon ss-stat-icon-blue">
                  <CreditCard size={18} />
                </div>
                <div>
                  <p className="ss-stat-label">Transactions</p>
                  <p className="ss-stat-value ss-val-blue">
                    {stats.totalTransactions}
                  </p>
                </div>
              </div>
              <div className="ss-stat-card">
                <div className="ss-stat-icon ss-stat-icon-orange">
                  <Users size={18} />
                </div>
                <div>
                  <p className="ss-stat-label">Supporters</p>
                  <p className="ss-stat-value ss-val-orange">
                    {stats.totalSupporters}
                  </p>
                </div>
              </div>
            </div>

            {/* ── SECTION HEADER ── */}
            <div className="ss-section-header">
              <h2 className="ss-section-title">🏆 Top Supporters</h2>
              <span className="ss-section-sub">
                Ranked by contribution amount
              </span>
            </div>

            {/* ── LOADING ── */}
            {loading && (
              <div className="ss-list">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="ss-skeleton" />
                ))}
              </div>
            )}

            {/* ── EMPTY ── */}
            {!loading && supporters.length === 0 && (
              <div className="ss-empty">
                <div className="ss-empty-icon">💔</div>
                <h2 className="ss-empty-title">No supporters yet</h2>
                <p className="ss-empty-sub">
                  Your supporters will appear here once they contribute.
                </p>
              </div>
            )}

            {/* ── SUPPORTER LIST ── */}
            {!loading && supporters.length > 0 && (
              <div className="ss-list">
                {supporters.map((supporter, index) => {
                  const { emoji, cls } = rankMedal(index);
                  return (
                    <div key={supporter._id} className="ss-card">
                      {/* Rank badge */}
                      <div className={`ss-rank ${cls}`}>{emoji}</div>

                      {/* Avatar */}
                      <img
                        src={getProfileSrc(supporter)}
                        alt={supporter.username}
                        className="ss-avatar"
                      />

                      {/* Info */}
                      <div className="ss-info">
                        <h3 className="ss-name">{supporter.username}</h3>
                        <p className="ss-email">{supporter.email}</p>
                        <p className="ss-time">
                          <Clock size={11} style={{ flexShrink: 0 }} />
                          Last support {timeAgo(supporter.lastContribution)}
                        </p>
                      </div>

                      {/* Metrics */}
                      <div className="ss-metrics">
                        <div className="ss-metric">
                          <span className="ss-metric-label">Contribution</span>
                          <span className="ss-metric-value ss-val-green">
                            ₹{supporter.totalAmount}
                          </span>
                        </div>
                        <div className="ss-metric">
                          <span className="ss-metric-label">Supports</span>
                          <span className="ss-metric-value">
                            {supporter.totalTransactions}
                          </span>
                        </div>
                        <div className="ss-metric">
                          <span className="ss-metric-label">Creators</span>
                          <span className="ss-metric-value">
                            {supporter.totalCreatorsSupported}
                          </span>
                        </div>
                      </div>

                      {/* CTA */}
                      <button
                        className="ss-profile-btn"
                        onClick={() => navigate(`/profile/${supporter._id}`)}
                      >
                        <ExternalLink size={14} />
                        <span>Profile</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
}

export default SupporterShowcase;

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp    { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes floatBlob { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-20px) scale(1.05)} }
  @keyframes pulse     { 0%,100%{opacity:0.4} 50%{opacity:0.9} }

  /* ── ROOT ── */
  .ss-root {
    min-height: 100vh;
    background: radial-gradient(ellipse at 20% 0%, #0d1f3c 0%, #060d1a 70%);
    font-family: 'DM Sans', sans-serif;
    color: #f1f5f9;
    position: relative; overflow-x: hidden;
  }
  .blob { position:fixed; border-radius:50%; filter:blur(80px); pointer-events:none; z-index:0; animation:floatBlob 8s ease-in-out infinite; }
  .blob-1 { width:320px; height:320px; background:#f9731618; top:-80px; left:-80px; }
  .blob-2 { width:260px; height:260px; background:#3b82f612; bottom:-60px; right:-60px; animation-delay:3s; }
  .blob-3 { width:180px; height:180px; background:#f9731610; top:40%; right:-40px; animation-delay:5s; }

  /* ── LAYOUT ── */
  .ss-layout { display:flex; min-height:100vh; position:relative; z-index:1; }

  /* ── MAIN ── */
  .ss-main {
    flex:1; min-width:0;
    padding: 32px 28px 80px;
    animation: fadeUp 0.45s ease both;
  }
  @media (max-width:767px)                        { .ss-main { padding: 16px 14px 80px; } }
  @media (min-width:768px) and (max-width:1023px) { .ss-main { padding: 24px 20px 80px; } }

  /* ── HERO ── */
  .ss-hero {
    display:flex; align-items:center; justify-content:space-between;
    flex-wrap:wrap; gap:16px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border:1px solid #1e3a5f; border-radius:24px;
    padding:26px 28px; margin-bottom:24px;
    position:relative; overflow:hidden;
  }
  .ss-hero::before {
    content:''; position:absolute; inset:0;
    background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.025'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  @media (max-width:767px) { .ss-hero { padding:18px 16px; border-radius:18px; } }

  .ss-hero-left { display:flex; align-items:center; gap:16px; }
  .ss-hero-icon {
    width:48px; height:48px; border-radius:14px;
    background: linear-gradient(135deg, #f97316, #ef4444);
    display:flex; align-items:center; justify-content:center;
    color:#fff; flex-shrink:0; box-shadow:0 6px 18px #f9731445;
  }
  .ss-hero-title {
    font-family:'Playfair Display',serif;
    font-size:24px; font-weight:800; color:#f1f5f9; line-height:1.2;
  }
  @media (max-width:767px) { .ss-hero-title { font-size:20px; } }
  .ss-hero-sub { font-size:13px; color:#64748b; margin-top:3px; }

  /* ── STATS GRID ── */
  .ss-stats-grid {
    display:grid;
    grid-template-columns: repeat(3, 1fr);
    gap:16px; margin-bottom:28px;
  }
  @media (max-width:600px) { .ss-stats-grid { grid-template-columns:1fr; gap:12px; } }
  @media (min-width:601px) and (max-width:900px) { .ss-stats-grid { grid-template-columns:repeat(3,1fr); } }

  .ss-stat-card {
    display:flex; align-items:center; gap:14px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border:1px solid #1e3a5f; border-radius:20px;
    padding:18px 20px;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .ss-stat-card:hover { border-color:#f9731640; box-shadow:0 6px 24px #00000040; }
  @media (max-width:767px) { .ss-stat-card { padding:14px 16px; border-radius:16px; } }

  .ss-stat-icon {
    width:40px; height:40px; border-radius:12px;
    display:flex; align-items:center; justify-content:center;
    flex-shrink:0;
  }
  .ss-stat-icon-green  { background:#22c55e18; color:#22c55e; border:1px solid #22c55e30; }
  .ss-stat-icon-blue   { background:#3b82f618; color:#60a5fa; border:1px solid #3b82f630; }
  .ss-stat-icon-orange { background:#f9731618; color:#f97316; border:1px solid #f9731630; }

  .ss-stat-label { font-size:12px; color:#64748b; font-weight:500; }
  .ss-stat-value {
    font-family:'Playfair Display',serif;
    font-size:22px; font-weight:800; line-height:1.1; margin-top:2px;
  }
  @media (max-width:767px) { .ss-stat-value { font-size:18px; } }
  .ss-val-green  { background:linear-gradient(135deg,#22c55e,#16a34a); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
  .ss-val-blue   { background:linear-gradient(135deg,#60a5fa,#3b82f6); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
  .ss-val-orange { background:linear-gradient(135deg,#f97316,#ef4444); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }

  /* ── SECTION HEADER ── */
  .ss-section-header {
    display:flex; align-items:center; justify-content:space-between;
    flex-wrap:wrap; gap:8px;
    margin-bottom:16px;
  }
  .ss-section-title {
    font-family:'Playfair Display',serif;
    font-size:20px; font-weight:800; color:#f1f5f9;
  }
  @media (max-width:767px) { .ss-section-title { font-size:17px; } }
  .ss-section-sub { font-size:12px; color:#64748b; }

  /* ── LIST ── */
  .ss-list { display:flex; flex-direction:column; gap:14px; }

  /* ── SKELETON ── */
  .ss-skeleton {
    height:92px; border-radius:18px;
    background: linear-gradient(145deg,#0d1f3c,#111f3b);
    border:1px solid #1e3a5f;
    animation:pulse 1.5s ease-in-out infinite;
  }

  /* ── SUPPORTER CARD ── */
  .ss-card {
    display:flex; align-items:center; gap:16px;
    background: linear-gradient(145deg,#0d1f3c,#111f3b);
    border:1px solid #1e3a5f; border-radius:20px;
    padding:18px 20px;
    position:relative; overflow:hidden;
    transition:border-color 0.2s, box-shadow 0.2s;
  }
  .ss-card::before {
    content:''; position:absolute; inset:0;
    background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  .ss-card:hover { border-color:#f9731640; box-shadow:0 8px 32px #00000045; }

  /* Stack on mobile */
  @media (max-width:640px) {
    .ss-card { flex-wrap:wrap; padding:16px 14px; border-radius:16px; gap:12px; }
  }

  /* ── RANK ── */
  .ss-rank {
    width:40px; height:40px; border-radius:50%;
    display:flex; align-items:center; justify-content:center;
    font-size:18px; font-weight:800; flex-shrink:0;
  }
  .ss-rank-gold    { background:#f59e0b20; border:1px solid #f59e0b50; }
  .ss-rank-silver  { background:#94a3b820; border:1px solid #94a3b850; }
  .ss-rank-bronze  { background:#d9770620; border:1px solid #d9770650; }
  .ss-rank-default {
    background:#1e3a5f; border:1px solid #1e3a5f;
    color:#64748b; font-size:12px;
  }
  @media (max-width:640px) { .ss-rank { width:34px; height:34px; font-size:15px; } }

  /* ── AVATAR ── */
  .ss-avatar {
    width:52px; height:52px; border-radius:50%;
    object-fit:cover; border:2px solid #1e3a5f; flex-shrink:0;
  }
  @media (max-width:640px) { .ss-avatar { width:44px; height:44px; } }

  /* ── INFO ── */
  .ss-info { flex:1; min-width:0; }
  .ss-name {
    font-size:15px; font-weight:600; color:#f1f5f9;
    white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
  }
  .ss-email { font-size:12px; color:#64748b; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .ss-time {
    display:inline-flex; align-items:center; gap:4px;
    font-size:11px; color:#64748b; margin-top:5px;
  }

  /* ── METRICS ── */
  .ss-metrics {
    display:flex; gap:20px;
    flex-shrink:0;
  }
  @media (max-width:900px) { .ss-metrics { gap:14px; } }
  @media (max-width:640px) {
    .ss-metrics {
      width:100%;
      justify-content:space-between;
      padding-top:10px;
      border-top:1px solid #1e3a5f;
      gap:8px;
    }
  }

  .ss-metric { text-align:center; }
  .ss-metric-label { display:block; font-size:11px; color:#64748b; margin-bottom:3px; }
  .ss-metric-value { font-size:15px; font-weight:700; color:#f1f5f9; }

  /* ── PROFILE BUTTON ── */
  .ss-profile-btn {
    display:inline-flex; align-items:center; gap:6px;
    height:38px; padding:0 16px;
    border-radius:12px; border:none; cursor:pointer;
    font-family:'DM Sans',sans-serif;
    font-size:13px; font-weight:700;
    background: linear-gradient(135deg, #f97316, #ef4444);
    color:#fff; box-shadow:0 4px 14px #f9731430;
    flex-shrink:0;
    transition:transform 0.15s, box-shadow 0.15s;
  }
  .ss-profile-btn:hover { box-shadow:0 6px 20px #f9731450; transform:translateY(-1px); }
  .ss-profile-btn:active { transform:scale(0.97); }
  @media (max-width:640px) {
    .ss-profile-btn { width:100%; justify-content:center; height:40px; }
  }

  /* ── EMPTY STATE ── */
  .ss-empty {
    background: linear-gradient(145deg,#0d1f3c,#111f3b);
    border:1px solid #1e3a5f; border-radius:24px;
    padding:64px 24px; text-align:center;
  }
  .ss-empty-icon { font-size:44px; margin-bottom:14px; }
  .ss-empty-title {
    font-family:'Playfair Display',serif;
    font-size:20px; font-weight:700; color:#f1f5f9;
  }
  .ss-empty-sub { font-size:14px; color:#64748b; margin-top:8px; }
`;

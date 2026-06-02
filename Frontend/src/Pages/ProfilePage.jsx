import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaGithub,
  FaYoutube,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaGlobe,
  FaCheckCircle,
  FaHeart,
  FaUsers,
  FaRupeeSign,
  FaCalendarAlt,
  FaRocket,
  FaMedal,
  FaEdit,
  FaCoffee,
} from "react-icons/fa";

const ProfilePage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:5000/api/auth/getUserById/${userId}`,
          { withCredentials: true },
        );
        setUser(res.data.user);
      } catch (err) {
        console.log(err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    if (userId) fetchUser();
  }, [userId]);

  if (loading) {
    return (
      <>
        <style>{baseStyles}</style>
        <div
          className="pp-root"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>☕</div>
            <p
              style={{
                color: "#64748b",
                fontFamily: "'DM Sans',sans-serif",
                animation: "pulse 1.4s infinite",
              }}
            >
              Loading Profile...
            </p>
          </div>
        </div>
      </>
    );
  }

  if (!user) {
    return (
      <>
        <style>{baseStyles}</style>
        <div
          className="pp-root"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <p style={{ color: "#ef4444", fontFamily: "'DM Sans',sans-serif" }}>
            User not found
          </p>
        </div>
      </>
    );
  }

  const coverUrl = user.coverImage?.startsWith("http")
    ? user.coverImage
    : `http://localhost:5000${user.coverImage}`;
  const profileUrl = user.profilePic?.startsWith("http")
    ? user.profilePic
    : `http://localhost:5000${user.profilePic}`;
  const progress =
    user.supportGoal?.targetAmount > 0
      ? Math.min(
          (user.supportGoal.currentAmount / user.supportGoal.targetAmount) *
            100,
          100,
        )
      : 0;

  return (
    <>
      <style>{baseStyles}</style>
      <div className="pp-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        {/* NAVBAR */}
        <nav className="pp-nav">
          <div className="nav-logo">
            <div className="nav-logo-icon">
              <FaCoffee />
            </div>
            Coffee &amp; Toffee
          </div>
          <button className="back-btn" onClick={() => navigate("/")}>
            <FaArrowLeft size={14} /> Back
          </button>
        </nav>

        <div className="pp-content">
          {/* HERO CARD */}
          <div
            className="hero-card"
            style={{ animation: "fadeUp 0.55s ease both" }}
          >
            {/* Cover */}
            <div className="cover-wrap">
              <img src={coverUrl} alt="cover" className="cover-img" />
              <div className="cover-overlay" />
            </div>

            {/* Profile body */}
            <div className="profile-body">
              {/* Avatar */}
              <div className="avatar-wrap">
                <img src={profileUrl} alt="profile" className="avatar-img" />
                {user.verificationStatus === "approved" && (
                  <div className="verified-dot">
                    <FaCheckCircle size={12} />
                  </div>
                )}
              </div>

              {/* Edit button */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  paddingTop: 12,
                }}
              >
                <button
                  className="icon-btn"
                  onClick={() => navigate(`/update/${userId}`)}
                >
                  <FaEdit size={14} />
                </button>
              </div>

              {/* Info row */}
              <div className="info-row">
                <div className="info-left">
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <h1 className="profile-name">{user.fullName}</h1>
                    {user.verificationStatus === "approved" && (
                      <FaCheckCircle
                        style={{
                          color: "#38bdf8",
                          fontSize: 22,
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </div>
                  <p className="profile-username">@{user.username}</p>
                  <p className="profile-bio">{user.bio}</p>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 12,
                      marginTop: 18,
                    }}
                  >
                    <span className="tag-pill">
                      <FaHeart size={12} /> Creator
                    </span>
                    <span className="tag-pill secondary">
                      <FaCalendarAlt size={12} /> Joined May 2023
                    </span>
                  </div>
                </div>

                <div className="verification-card">
                  <p className="vc-label">Verification Status</p>
                  <span className="vc-badge">
                    <FaCheckCircle size={13} /> Approved
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* STATS ROW */}
          <div
            className="stats-grid"
            style={{ animation: "fadeUp 0.55s ease 0.08s both" }}
          >
            <div className="stat-card">
              <div
                className="stat-icon"
                style={{
                  background: "linear-gradient(135deg,#f9731622,#ef444415)",
                  border: "1px solid #f9731630",
                }}
              >
                <FaUsers style={{ color: "#f97316", fontSize: 22 }} />
              </div>
              <div>
                <div className="stat-value">
                  {user.supportersCount || "1,245"}
                </div>
                <div className="stat-label">Supporters</div>
                <div className="stat-sub">
                  Amazing people supporting your journey
                </div>
              </div>
            </div>

            <div className="stat-card">
              <div
                className="stat-icon"
                style={{
                  background: "linear-gradient(135deg,#22c55e22,#16a34a15)",
                  border: "1px solid #22c55e30",
                }}
              >
                <FaRupeeSign style={{ color: "#22c55e", fontSize: 22 }} />
              </div>
              <div>
                <div className="stat-value">
                  ₹{user.totalSupportAmount || "78,450"}
                </div>
                <div className="stat-label">Total Support</div>
                <div className="stat-sub">All time earnings</div>
              </div>
            </div>

            <div className="goal-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 14,
                }}
              >
                <div>
                  <div className="goal-title">Support Goal</div>
                  <div className="goal-name">
                    {user.supportGoal?.title || "New Creator Studio Setup"}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="goal-current">
                    ₹{user.supportGoal?.currentAmount || "78,450"}
                  </div>
                  <div className="goal-target">
                    / ₹{user.supportGoal?.targetAmount || "1,50,000"}
                  </div>
                </div>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%`, "--pct": `${progress}%` }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 10,
                }}
              >
                <span className="progress-pct">
                  <FaRocket size={12} style={{ color: "#f97316" }} />{" "}
                  {Math.floor(progress)}% of goal
                </span>
                <span className="progress-pct">
                  Help me complete my dream setup! 🚀
                </span>
              </div>
            </div>
          </div>

          {/* BOTTOM GRID */}
          <div
            className="bottom-grid"
            style={{ animation: "fadeUp 0.55s ease 0.16s both" }}
          >
            {/* LEFT — Tiers */}
            <div className="dark-card">
              <div className="card-title">🎁 Support Tiers</div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                {user.supportTiers?.map((tier, i) => (
                  <div key={i} className="tier-item">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: 15,
                          color: "#f1f5f9",
                        }}
                      >
                        {tier.name}
                      </span>
                      <span
                        style={{
                          color: "#f97316",
                          fontWeight: 700,
                          fontSize: 14,
                        }}
                      >
                        ₹{tier.amount}/mo
                      </span>
                    </div>
                    <p
                      style={{
                        color: "#64748b",
                        fontSize: 13,
                        lineHeight: 1.7,
                      }}
                    >
                      {tier.benefits?.join(" • ")}
                    </p>
                  </div>
                ))}
              </div>
              <button className="outline-btn" style={{ marginTop: 20 }}>
                View All Tiers
              </button>
            </div>

            {/* CENTER — Social + Achievements */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div className="dark-card">
                <div className="card-title">🌐 Social Links</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
                  {[
                    {
                      key: "github",
                      icon: <FaGithub />,
                      bg: "#f1f5f9",
                      color: "#0f172a",
                    },
                    {
                      key: "youtube",
                      icon: <FaYoutube />,
                      bg: "#ef4444",
                      color: "#fff",
                    },
                    {
                      key: "twitter",
                      icon: <FaTwitter />,
                      bg: "#38bdf8",
                      color: "#fff",
                    },
                    {
                      key: "instagram",
                      icon: <FaInstagram />,
                      bg: "linear-gradient(135deg,#ec4899,#f97316)",
                      color: "#fff",
                    },
                    {
                      key: "linkedin",
                      icon: <FaLinkedin />,
                      bg: "#2563eb",
                      color: "#fff",
                    },
                    {
                      key: "website",
                      icon: <FaGlobe />,
                      bg: "#22c55e",
                      color: "#fff",
                    },
                  ]
                    .filter((s) => user.socialLinks?.[s.key])
                    .map((s) => (
                      <a
                        key={s.key}
                        href={user.socialLinks[s.key]}
                        target="_blank"
                        rel="noreferrer"
                        className="social-link"
                      >
                        <div
                          className="social-icon-wrap"
                          style={{ background: s.bg, color: s.color }}
                        >
                          {s.icon}
                        </div>
                        <span className="social-label">
                          {s.key.charAt(0).toUpperCase() + s.key.slice(1)}
                        </span>
                      </a>
                    ))}
                </div>
              </div>

              <div className="dark-card">
                <div className="card-title">🏆 Achievements</div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 18 }}
                >
                  {user.achievements?.map((a, i) => (
                    <div key={i} style={{ display: "flex", gap: 14 }}>
                      <FaMedal
                        style={{
                          color: "#f59e0b",
                          fontSize: 20,
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                      />
                      <div>
                        <p
                          style={{
                            fontWeight: 700,
                            color: "#f1f5f9",
                            fontSize: 15,
                            marginBottom: 4,
                          }}
                        >
                          {a.title}
                        </p>
                        <p
                          style={{
                            color: "#64748b",
                            fontSize: 13,
                            lineHeight: 1.7,
                          }}
                        >
                          {a.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — Badges + Theme */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div className="dark-card">
                <div className="card-title">🛡️ Badges</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {user.badges?.map((b, i) => (
                    <span key={i} className="badge-pill">
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="dark-card">
                <div className="card-title">🌙 Theme</div>
                <div
                  style={{
                    color: "#64748b",
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span>🌑</span> Dark Mode Active
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const baseStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp    { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
  @keyframes floatBlob { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-20px) scale(1.05)} }
  @keyframes shimmer   { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
  @keyframes pulse     { 0%,100%{opacity:1} 50%{opacity:.4} }
  @keyframes progressFill { from{width:0%} to{width:var(--pct)} }

  .pp-root {
    min-height: 100vh;
    background: radial-gradient(ellipse at 20% 0%, #0d1f3c 0%, #060d1a 70%);
    font-family: 'DM Sans', sans-serif;
    color: #f1f5f9;
    position: relative;
    overflow-x: hidden;
  }
  .blob {
    position: fixed; border-radius: 50%; filter: blur(80px);
    pointer-events: none; z-index: 0;
    animation: floatBlob 8s ease-in-out infinite;
  }
  .blob-1 { width:320px; height:320px; background:#f9731618; top:-80px; left:-80px; }
  .blob-2 { width:260px; height:260px; background:#3b82f612; bottom:-60px; right:-60px; animation-delay:3s; }
  .blob-3 { width:180px; height:180px; background:#f9731610; top:40%; right:-40px; animation-delay:5s; }

  /* NAV */
  .pp-nav {
    position: sticky; top: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 32px;
    background: rgba(6,13,26,0.85);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid #1e3a5f;
  }
  .nav-logo {
    display: flex; align-items: center; gap: 12px;
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 800;
    color: #f1f5f9; letter-spacing: -0.02em;
  }
  .nav-logo-icon {
    width: 40px; height: 40px; border-radius: 12px;
    background: linear-gradient(135deg,#f97316,#ef4444);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; color: #fff; box-shadow: 0 6px 18px #f9731440;
  }
  .back-btn {
    display: flex; align-items: center; gap: 8px;
    height: 40px; padding: 0 18px; border-radius: 12px;
    border: 1px solid #1e3a5f; background: #0f1f38;
    color: #94a3b8; font-family: 'DM Sans',sans-serif;
    font-size: 14px; font-weight: 600; cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
  }
  .back-btn:hover { border-color: #f97316; color: #f97316; }

  /* CONTENT */
  .pp-content {
    position: relative; z-index: 1;
    max-width: 1200px; margin: 0 auto;
    padding: 40px 24px 80px;
    display: flex; flex-direction: column; gap: 24px;
  }

  /* HERO CARD */
  .hero-card {
    background: linear-gradient(145deg, #0d1f3c 0%, #111f3b 60%, #0f2a4a 100%);
    border: 1px solid #1e3a5f;
    border-radius: 28px; overflow: hidden;
    position: relative;
  }
  .hero-card::before {
    content: ''; position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.025'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none; z-index: 0;
  }
  .cover-wrap { position: relative; height: 240px; }
  .cover-img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cover-overlay { position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, #0d1f3c 100%); }

  .profile-body { position: relative; padding: 0 36px 36px; }
  .avatar-wrap { position: absolute; top: -64px; left: 36px; }
  .avatar-img {
    width: 128px; height: 128px; border-radius: 50%;
    border: 4px solid #1e3a5f; object-fit: cover;
    box-shadow: 0 12px 32px #000a;
  }
  .verified-dot {
    position: absolute; bottom: 4px; right: 4px;
    width: 28px; height: 28px; border-radius: 50%;
    background: linear-gradient(135deg,#f97316,#ef4444);
    display: flex; align-items: center; justify-content: center;
    color: #fff; border: 2px solid #0d1f3c;
  }
  .icon-btn {
    width: 40px; height: 40px; border-radius: 12px;
    border: 1px solid #1e3a5f; background: #0f1f38;
    color: #64748b; display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: border-color 0.2s, color 0.2s;
  }
  .icon-btn:hover { border-color: #f97316; color: #f97316; }

  .info-row {
    padding-top: 72px;
    display: flex; flex-wrap: wrap; gap: 24px;
    justify-content: space-between; align-items: flex-start;
  }
  .info-left { flex: 1; min-width: 280px; }
  .profile-name {
    font-family: 'Playfair Display', serif;
    font-size: clamp(28px, 4vw, 44px);
    font-weight: 800; letter-spacing: -0.03em;
    background: linear-gradient(135deg,#f1f5f9 30%,#94a3b8);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .profile-username { color: #475569; font-size: 16px; margin-top: 4px; }
  .profile-bio { color: #64748b; font-size: 15px; line-height: 1.8; margin-top: 16px; }

  .tag-pill {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 6px 16px; border-radius: 99px; font-size: 13px; font-weight: 600;
    background: linear-gradient(135deg,#f9731622,#ef444415);
    border: 1px solid #f9731630; color: #f97316;
  }
  .tag-pill.secondary {
    background: #1e3a5f30; border-color: #1e3a5f; color: #64748b;
  }

  .verification-card {
    background: #0f1f38; border: 1px solid #1e3a5f;
    border-radius: 20px; padding: 20px 24px; min-width: 220px;
  }
  .vc-label { color: #64748b; font-size: 13px; font-weight: 600; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.06em; }
  .vc-badge {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 8px 16px; border-radius: 99px;
    background: linear-gradient(135deg,#22c55e22,#16a34a15);
    border: 1px solid #22c55e40; color: #22c55e;
    font-weight: 700; font-size: 14px;
  }

  /* STATS */
  .stats-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 2fr;
    gap: 20px;
  }
  @media(max-width:900px) { .stats-grid { grid-template-columns: 1fr 1fr; } }
  @media(max-width:600px) { .stats-grid { grid-template-columns: 1fr; } }

  .stat-card {
    background: linear-gradient(145deg,#0d1f3c,#111f3b);
    border: 1px solid #1e3a5f; border-radius: 24px;
    padding: 28px 24px; display: flex; align-items: center; gap: 18px;
    position: relative; overflow: hidden;
  }
  .stat-card::before {
    content:''; position:absolute; inset:0;
    background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  .stat-icon {
    width: 56px; height: 56px; border-radius: 16px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
  }
  .stat-value {
    font-family: 'Playfair Display', serif;
    font-size: 30px; font-weight: 800;
    background: linear-gradient(135deg,#f1f5f9 30%,#94a3b8);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .stat-label { color: #64748b; font-size: 13px; font-weight: 600; margin-top: 2px; }
  .stat-sub { color: #334155; font-size: 12px; margin-top: 6px; }

  .goal-card {
    background: linear-gradient(145deg,#0d1f3c,#111f3b);
    border: 1px solid #1e3a5f; border-radius: 24px; padding: 28px 24px;
  }
  .goal-title { color: #64748b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px; }
  .goal-name { font-family: 'Playfair Display',serif; font-size: 20px; font-weight: 700; color: #f1f5f9; }
  .goal-current {
    font-family: 'Playfair Display',serif; font-size: 24px; font-weight: 800;
    background: linear-gradient(135deg,#f97316,#ef4444);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .goal-target { color: #475569; font-size: 13px; margin-top: 2px; }
  .progress-track { width:100%; height:8px; background:#1e3a5f; border-radius:99px; overflow:hidden; }
  .progress-fill {
    height:100%; background: linear-gradient(90deg,#f97316,#ef4444);
    border-radius:99px; animation: progressFill 1s ease 0.4s both;
  }
  .progress-pct { color:#64748b; font-size:12px; font-weight:500; display:flex; align-items:center; gap:6px; }

  /* BOTTOM GRID */
  .bottom-grid {
    display: grid;
    grid-template-columns: 1fr 1.6fr 1fr;
    gap: 20px;
  }
  @media(max-width:1024px) { .bottom-grid { grid-template-columns: 1fr 1fr; } }
  @media(max-width:640px)  { .bottom-grid { grid-template-columns: 1fr; } }

  .dark-card {
    background: linear-gradient(145deg,#0d1f3c,#111f3b);
    border: 1px solid #1e3a5f; border-radius: 24px; padding: 28px 24px;
    position: relative; overflow: hidden;
  }
  .dark-card::before {
    content:''; position:absolute; inset:0;
    background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  .card-title {
    font-family: 'Playfair Display',serif;
    font-size: 20px; font-weight: 700; color: #f1f5f9;
    margin-bottom: 20px;
  }

  .tier-item {
    background: #0f1f38; border: 1px solid #1e3a5f;
    border-radius: 16px; padding: 16px 18px;
    transition: border-color 0.2s;
  }
  .tier-item:hover { border-color: #f9731650; }

  .outline-btn {
    width: 100%; height: 44px; border-radius: 12px;
    border: 1px solid #1e3a5f; background: transparent;
    color: #64748b; font-family: 'DM Sans',sans-serif;
    font-size: 14px; font-weight: 600; cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
  }
  .outline-btn:hover { border-color: #f97316; color: #f97316; }

  .social-link { display:flex; flex-direction:column; align-items:center; gap:8px; text-decoration:none; }
  .social-icon-wrap {
    width: 52px; height: 52px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; transition: transform 0.2s;
  }
  .social-link:hover .social-icon-wrap { transform: translateY(-3px); }
  .social-label { color: #64748b; font-size: 12px; font-weight: 500; }

  .badge-pill {
    padding: 6px 14px; border-radius: 10px;
    background: linear-gradient(135deg,#f9731622,#ef444415);
    border: 1px solid #f9731630; color: #f97316;
    font-size: 13px; font-weight: 600;
  }
`;

export default ProfilePage;

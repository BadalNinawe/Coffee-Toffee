import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CheckCircle, XCircle, Bell, UserCheck } from "lucide-react";
import LeftBar from "./LeftBar";

function Notifications() {
  const BASE_URL = "http://localhost:5000";
  const navigate = useNavigate();

  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState({});

  const getProfilePic = (path) => {
    if (!path) return "https://i.pravatar.cc/150";
    if (path.startsWith("http")) return path;
    return `${BASE_URL}/${path.replace(/^\/+/, "")}`;
  };

  useEffect(() => {
    const fetchPendingRequests = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${BASE_URL}/api/chat/pending`, {
          withCredentials: true,
        });
        setPendingRequests(res.data?.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load notifications");
      } finally {
        setLoading(false);
      }
    };
    fetchPendingRequests();
  }, []);

  const handleAccept = async (id) => {
    setActionLoading((prev) => ({ ...prev, [id]: "accept" }));
    try {
      await axios.put(
        `${BASE_URL}/api/chat/accept`,
        { connectionId: id },
        { withCredentials: true },
      );
      setPendingRequests((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading((prev) => ({ ...prev, [id]: null }));
    }
  };

  const handleReject = async (id) => {
    setActionLoading((prev) => ({ ...prev, [id]: "reject" }));
    try {
      await axios.put(
        `${BASE_URL}/api/chat/reject`,
        { connectionId: id },
        { withCredentials: true },
      );
      setPendingRequests((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading((prev) => ({ ...prev, [id]: null }));
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="nt-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        <div className="nt-layout">
          <LeftBar />

          <main className="nt-main">
            {/* HERO */}
            <div className="nt-hero">
              <div className="nt-hero-left">
                <div className="nt-hero-icon">
                  <Bell size={20} />
                </div>
                <div>
                  <h1 className="nt-hero-title">Notifications</h1>
                  <p className="nt-hero-sub">
                    {loading
                      ? "Loading requests…"
                      : `${pendingRequests.length} pending chat request${pendingRequests.length !== 1 ? "s" : ""}`}
                  </p>
                </div>
              </div>

              {!loading && pendingRequests.length > 0 && (
                <div className="nt-count-badge">
                  <UserCheck size={14} />
                  {pendingRequests.length} pending
                </div>
              )}
            </div>

            {/* LOADING SKELETONS */}
            {loading && (
              <div className="nt-list">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="nt-skeleton" />
                ))}
              </div>
            )}

            {/* ERROR */}
            {!loading && error && (
              <div className="nt-empty">
                <div className="nt-empty-icon">⚠️</div>
                <h2 className="nt-empty-title">Something went wrong</h2>
                <p className="nt-empty-sub">{error}</p>
              </div>
            )}

            {/* EMPTY */}
            {!loading && !error && pendingRequests.length === 0 && (
              <div className="nt-empty">
                <div className="nt-empty-icon">🔔</div>
                <h2 className="nt-empty-title">You're all caught up!</h2>
                <p className="nt-empty-sub">
                  No pending chat requests at the moment.
                </p>
              </div>
            )}

            {/* REQUEST LIST */}
            {!loading && !error && pendingRequests.length > 0 && (
              <div className="nt-list">
                {pendingRequests.map((req) => (
                  <div key={req._id} className="nt-card">
                    {/* Avatar */}
                    <div className="nt-avatar-wrap">
                      <img
                        src={getProfilePic(req.sender?.profilePic)}
                        alt="profile"
                        className="nt-avatar"
                      />
                      <span className="nt-online-dot" />
                    </div>

                    {/* Info */}
                    <div className="nt-info">
                      <h3 className="nt-name">
                        {req.sender?.username || "Unknown"}
                      </h3>
                      <p className="nt-bio">
                        {req.sender?.bio || "No bio available"}
                      </p>
                      <p className="nt-request-tag">
                        <Bell size={11} /> Wants to chat with you
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="nt-actions">
                      <button
                        className="nt-btn nt-btn-accept"
                        onClick={() => handleAccept(req._id)}
                        disabled={!!actionLoading[req._id]}
                        aria-label="Accept request"
                      >
                        {actionLoading[req._id] === "accept" ? (
                          <span className="nt-spinner" />
                        ) : (
                          <CheckCircle size={15} />
                        )}
                        <span>Accept</span>
                      </button>

                      <button
                        className="nt-btn nt-btn-reject"
                        onClick={() => handleReject(req._id)}
                        disabled={!!actionLoading[req._id]}
                        aria-label="Reject request"
                      >
                        {actionLoading[req._id] === "reject" ? (
                          <span className="nt-spinner" />
                        ) : (
                          <XCircle size={15} />
                        )}
                        <span>Reject</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
}

export default Notifications;

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp    { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes floatBlob { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-20px) scale(1.05)} }
  @keyframes pulse     { 0%,100%{opacity:0.4} 50%{opacity:0.9} }
  @keyframes spin      { to { transform: rotate(360deg); } }

  /* ── ROOT ── */
  .nt-root {
    min-height: 100vh;
    background: radial-gradient(ellipse at 20% 0%, #0d1f3c 0%, #060d1a 70%);
    font-family: 'DM Sans', sans-serif;
    color: #f1f5f9;
    position: relative;
    overflow-x: hidden;
  }

  .blob { position:fixed; border-radius:50%; filter:blur(80px); pointer-events:none; z-index:0; animation:floatBlob 8s ease-in-out infinite; }
  .blob-1 { width:320px; height:320px; background:#f9731618; top:-80px; left:-80px; }
  .blob-2 { width:260px; height:260px; background:#3b82f612; bottom:-60px; right:-60px; animation-delay:3s; }
  .blob-3 { width:180px; height:180px; background:#f9731610; top:40%; right:-40px; animation-delay:5s; }

  /* ── LAYOUT ── */
  .nt-layout {
    display: flex;
    min-height: 100vh;
    position: relative;
    z-index: 1;
  }

  /* ── MAIN ── */
  .nt-main {
    flex: 1;
    min-width: 0;
    padding: 32px 28px 80px;
    animation: fadeUp 0.45s ease both;
  }
  @media (max-width: 767px)               { .nt-main { padding: 16px 14px 80px; } }
  @media (min-width:768px) and (max-width:1023px) { .nt-main { padding: 24px 20px 80px; } }

  /* ── HERO CARD ── */
  .nt-hero {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 24px;
    padding: 26px 28px;
    margin-bottom: 28px;
    position: relative; overflow: hidden;
  }
  .nt-hero::before {
    content:''; position:absolute; inset:0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.025'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  @media (max-width:767px) { .nt-hero { padding: 18px 16px; border-radius: 18px; } }

  .nt-hero-left { display:flex; align-items:center; gap:16px; }
  .nt-hero-icon {
    width: 46px; height: 46px; border-radius: 14px;
    background: linear-gradient(135deg, #f97316, #ef4444);
    display: flex; align-items: center; justify-content: center;
    color: #fff; flex-shrink: 0;
    box-shadow: 0 6px 18px #f9731445;
  }
  .nt-hero-title {
    font-family: 'Playfair Display', serif;
    font-size: 24px; font-weight: 800; color: #f1f5f9; line-height: 1.2;
  }
  @media (max-width:767px) { .nt-hero-title { font-size: 20px; } }
  .nt-hero-sub { font-size: 13px; color: #64748b; margin-top: 3px; }

  .nt-count-badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 7px 16px; border-radius: 99px;
    background: linear-gradient(135deg, #f9731618, #ef444412);
    border: 1px solid #f9731640;
    color: #f97316;
    font-size: 13px; font-weight: 600;
  }

  /* ── LIST ── */
  .nt-list { display:flex; flex-direction:column; gap:14px; }

  /* ── SKELETON ── */
  .nt-skeleton {
    height: 86px; border-radius: 18px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    animation: pulse 1.5s ease-in-out infinite;
  }

  /* ── NOTIFICATION CARD ── */
  .nt-card {
    display: flex;
    align-items: center;
    gap: 16px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 20px;
    padding: 18px 20px;
    position: relative; overflow: hidden;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .nt-card::before {
    content:''; position:absolute; inset:0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  .nt-card:hover { border-color:#f9731640; box-shadow:0 8px 32px #00000045; }
  @media (max-width:767px) {
    .nt-card { flex-wrap:wrap; padding:14px; border-radius:16px; gap:12px; }
  }

  /* ── AVATAR ── */
  .nt-avatar-wrap { position:relative; flex-shrink:0; }
  .nt-avatar {
    width: 52px; height: 52px; border-radius: 50%;
    object-fit: cover; border: 2px solid #1e3a5f;
    display: block;
  }
  @media (max-width:767px) { .nt-avatar { width:44px; height:44px; } }
  .nt-online-dot {
    position: absolute; bottom:2px; right:2px;
    width: 12px; height: 12px; border-radius: 50%;
    background: #22c55e;
    border: 2px solid #0a1628;
  }

  /* ── INFO ── */
  .nt-info { flex:1; min-width:0; }
  .nt-name {
    font-size: 15px; font-weight: 600; color: #f1f5f9;
    white-space: nowrap; overflow:hidden; text-overflow:ellipsis;
  }
  .nt-bio {
    font-size: 12px; color: #64748b; margin-top: 2px;
    white-space: nowrap; overflow:hidden; text-overflow:ellipsis;
  }
  .nt-request-tag {
    display: inline-flex; align-items: center; gap: 4px;
    margin-top: 6px;
    font-size: 11px; color: #f97316; font-weight: 500;
  }

  /* ── ACTIONS ── */
  .nt-actions {
    display: flex;
    gap: 10px;
    flex-shrink: 0;
  }
  @media (max-width:767px) {
    .nt-actions { width:100%; }
    .nt-actions .nt-btn { flex:1; justify-content:center; }
  }

  .nt-btn {
    display: inline-flex; align-items: center; gap: 7px;
    height: 38px; padding: 0 18px;
    border-radius: 12px; border: 1px solid transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 600;
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
  }
  .nt-btn:disabled { opacity: 0.55; cursor: not-allowed; }
  .nt-btn:not(:disabled):active { transform: scale(0.97); }

  .nt-btn-accept {
    background: linear-gradient(135deg, #22c55e, #16a34a);
    color: #fff;
    box-shadow: 0 4px 14px #22c55e30;
  }
  .nt-btn-accept:not(:disabled):hover { box-shadow: 0 6px 20px #22c55e50; }

  .nt-btn-reject {
    background: linear-gradient(135deg, #0d1f3c, #111f3b);
    border-color: #ef444460;
    color: #ef4444;
  }
  .nt-btn-reject:not(:disabled):hover { background: #ef444415; border-color: #ef4444; }

  /* Spinner */
  .nt-spinner {
    display: inline-block;
    width: 13px; height: 13px;
    border: 2px solid currentColor;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    flex-shrink: 0;
  }

  /* ── EMPTY STATE ── */
  .nt-empty {
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 24px;
    padding: 64px 24px; text-align:center;
  }
  .nt-empty-icon { font-size: 44px; margin-bottom: 14px; }
  .nt-empty-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 700; color: #f1f5f9;
  }
  .nt-empty-sub { font-size:14px; color:#64748b; margin-top:8px; }
`;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaPeopleGroup } from "react-icons/fa6";
import { Users, Star, CheckCircle, Clock, XCircle, UserPlus } from "lucide-react";
import LeftBar from "./LeftBar";

const Network = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [connectingId, setConnectingId] = useState(null);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get("http://localhost:5000/api/auth/getAllUsers", { withCredentials: true });
      setUsers(res.data.users || []);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (receiverId) => {
    try {
      setConnectingId(receiverId);
      await axios.post("http://localhost:5000/api/chat/send", { receiver: receiverId }, { withCredentials: true });
      fetchUsers();
    } catch (error) {
      console.error(error?.response?.data?.message || error.message);
    } finally {
      setConnectingId(null);
    }
  };

  const getStatus = (user) => user.connectionStatus || "NONE";

  const getProfileSrc = (user) =>
    user.profilePic?.startsWith("http")
      ? user.profilePic
      : user.profilePic
      ? `http://localhost:5000${user.profilePic}`
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName || "U")}&background=f97316&color=fff`;

  const supportersCount = (user) =>
    user.supportersList?.length ?? user.supportersCount ?? 0;

  return (
    <>
      <style>{styles}</style>
      <div className="nw-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        <div className="nw-layout">
          <LeftBar />

          <main className="nw-main">

            {/* HERO */}
            <div className="nw-hero">
              <div className="nw-hero-left">
                <div className="nw-hero-icon">
                  <FaPeopleGroup size={20} />
                </div>
                <div>
                  <h1 className="nw-hero-title">Network</h1>
                  <p className="nw-hero-sub">Connect with creators and supporters</p>
                </div>
              </div>
              {!loading && users.length > 0 && (
                <div className="nw-count-badge">
                  <Users size={13} />
                  {users.length} members
                </div>
              )}
            </div>

            {/* ERROR */}
            {error && (
              <div className="nw-error">⚠️ {error}</div>
            )}

            {/* LOADING SKELETONS */}
            {loading && (
              <div className="nw-grid">
                {[1,2,3,4,5,6].map((i) => (
                  <div key={i} className="nw-skeleton" />
                ))}
              </div>
            )}

            {/* EMPTY */}
            {!loading && !error && users.length === 0 && (
              <div className="nw-empty">
                <div className="nw-empty-icon">👥</div>
                <h2 className="nw-empty-title">No users found</h2>
                <p className="nw-empty-sub">Check back later to grow your network.</p>
              </div>
            )}

            {/* USER GRID */}
            {!loading && users.length > 0 && (
              <div className="nw-grid">
                {users.map((user) => {
                  const status = getStatus(user);
                  const isConnecting = connectingId === user._id;
                  return (
                    <div key={user._id} className="nw-card">
                      {/* Top accent line */}
                      <div className={`nw-card-accent ${status === "ACCEPTED" ? "nw-accent-green" : status === "PENDING" ? "nw-accent-amber" : "nw-accent-orange"}`} />

                      {/* Avatar + name */}
                      <div className="nw-card-top">
                        <div className="nw-avatar-wrap">
                          <img
                            src={getProfileSrc(user)}
                            className="nw-avatar"
                            alt={user.fullName}
                          />
                          {status === "ACCEPTED" && <span className="nw-status-dot nw-dot-green" />}
                        </div>
                        <div className="nw-user-info">
                          <h2 className="nw-fullname">{user.fullName}</h2>
                          <p className="nw-username">@{user.username}</p>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="nw-bio">{user.bio || "No bio available"}</p>

                      {/* Supporters */}
                      <div className="nw-supporters">
                        <Star size={12} style={{ color: "#f97316", flexShrink: 0 }} />
                        <span>{supportersCount(user)} supporter{supportersCount(user) !== 1 ? "s" : ""}</span>
                      </div>

                      {/* Connect button */}
                      <button
                        disabled={status === "PENDING" || status === "ACCEPTED" || isConnecting}
                        onClick={() => handleConnect(user._id)}
                        className={`nw-btn ${
                          status === "ACCEPTED" ? "nw-btn-accepted" :
                          status === "PENDING"  ? "nw-btn-pending"  :
                          status === "REJECTED" ? "nw-btn-rejected" :
                                                  "nw-btn-connect"
                        }`}
                      >
                        {isConnecting ? (
                          <span className="nw-spinner" />
                        ) : status === "ACCEPTED" ? (
                          <><CheckCircle size={14} /> Connected</>
                        ) : status === "PENDING" ? (
                          <><Clock size={14} /> Pending</>
                        ) : status === "REJECTED" ? (
                          <><XCircle size={14} /> Rejected</>
                        ) : (
                          <><UserPlus size={14} /> Connect</>
                        )}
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
};

export default Network;

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp    { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes floatBlob { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-20px) scale(1.05)} }
  @keyframes pulse     { 0%,100%{opacity:0.4} 50%{opacity:0.9} }
  @keyframes spin      { to { transform: rotate(360deg); } }

  /* ── ROOT ── */
  .nw-root {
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
  .nw-layout { display:flex; min-height:100vh; position:relative; z-index:1; }

  /* ── MAIN ── */
  .nw-main {
    flex: 1; min-width: 0;
    padding: 32px 28px 80px;
    animation: fadeUp 0.45s ease both;
  }
  @media (max-width:767px)                        { .nw-main { padding: 16px 14px 80px; } }
  @media (min-width:768px) and (max-width:1023px) { .nw-main { padding: 24px 20px 80px; } }

  /* ── HERO ── */
  .nw-hero {
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 16px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f; border-radius: 24px;
    padding: 26px 28px; margin-bottom: 28px;
    position: relative; overflow: hidden;
  }
  .nw-hero::before {
    content:''; position:absolute; inset:0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.025'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  @media (max-width:767px) { .nw-hero { padding: 18px 16px; border-radius: 18px; } }

  .nw-hero-left { display:flex; align-items:center; gap:16px; }
  .nw-hero-icon {
    width:46px; height:46px; border-radius:14px;
    background: linear-gradient(135deg, #f97316, #ef4444);
    display:flex; align-items:center; justify-content:center;
    color:#fff; flex-shrink:0;
    box-shadow: 0 6px 18px #f9731445;
  }
  .nw-hero-title {
    font-family: 'Playfair Display', serif;
    font-size:24px; font-weight:800; color:#f1f5f9; line-height:1.2;
  }
  @media (max-width:767px) { .nw-hero-title { font-size:20px; } }
  .nw-hero-sub { font-size:13px; color:#64748b; margin-top:3px; }

  .nw-count-badge {
    display:inline-flex; align-items:center; gap:6px;
    padding:7px 16px; border-radius:99px;
    background: linear-gradient(135deg, #f9731618, #ef444412);
    border: 1px solid #f9731640;
    color:#f97316; font-size:13px; font-weight:600;
  }

  /* ── ERROR ── */
  .nw-error {
    background: #ef444415; border: 1px solid #ef444440;
    border-radius: 14px; padding: 14px 18px;
    color: #ef4444; font-size: 14px; margin-bottom: 20px;
  }

  /* ── GRID ── */
  .nw-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 18px;
  }
  @media (max-width:480px)  { .nw-grid { grid-template-columns: 1fr; gap: 14px; } }
  @media (min-width:481px) and (max-width:767px) { .nw-grid { grid-template-columns: repeat(2, 1fr); gap: 14px; } }

  /* ── SKELETON ── */
  .nw-skeleton {
    height: 220px; border-radius: 20px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    animation: pulse 1.5s ease-in-out infinite;
  }

  /* ── USER CARD ── */
  .nw-card {
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 20px;
    padding: 20px;
    position: relative; overflow: hidden;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
    display: flex; flex-direction: column; gap: 10px;
  }
  .nw-card::before {
    content:''; position:absolute; inset:0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  .nw-card:hover { border-color:#f9731640; box-shadow:0 8px 32px #00000045; transform:translateY(-3px); }
  @media (max-width:767px) { .nw-card { border-radius:16px; padding:16px; } }

  /* accent top bar */
  .nw-card-accent {
    position: absolute; top:0; left:0; right:0;
    height: 3px; border-radius: 20px 20px 0 0;
  }
  .nw-accent-orange { background: linear-gradient(90deg, #f97316, #ef4444); }
  .nw-accent-green  { background: linear-gradient(90deg, #22c55e, #16a34a); }
  .nw-accent-amber  { background: linear-gradient(90deg, #f59e0b, #d97706); }

  /* ── CARD TOP ── */
  .nw-card-top { display:flex; align-items:center; gap:12px; margin-top:6px; }

  .nw-avatar-wrap { position:relative; flex-shrink:0; }
  .nw-avatar {
    width:50px; height:50px; border-radius:50%;
    object-fit:cover; border:2px solid #1e3a5f; display:block;
  }
  @media (max-width:480px) { .nw-avatar { width:44px; height:44px; } }
  .nw-status-dot {
    position:absolute; bottom:1px; right:1px;
    width:12px; height:12px; border-radius:50%;
    border:2px solid #0a1628;
  }
  .nw-dot-green { background:#22c55e; }

  .nw-user-info { flex:1; min-width:0; }
  .nw-fullname {
    font-size:15px; font-weight:600; color:#f1f5f9;
    white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
  }
  .nw-username { font-size:12px; color:#64748b; margin-top:2px; }

  /* ── BIO ── */
  .nw-bio {
    font-size:13px; color:#94a3b8;
    display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;
    line-height:1.5;
  }

  /* ── SUPPORTERS ── */
  .nw-supporters {
    display:flex; align-items:center; gap:5px;
    font-size:12px; color:#64748b; font-weight:500;
  }

  /* ── CONNECT BUTTON ── */
  .nw-btn {
    display:inline-flex; align-items:center; justify-content:center; gap:7px;
    width:100%; height:40px; border-radius:12px; border:1px solid transparent;
    font-family:'DM Sans',sans-serif; font-size:13px; font-weight:700;
    cursor:pointer; margin-top:4px;
    transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
  }
  .nw-btn:disabled { opacity:0.6; cursor:not-allowed; }
  .nw-btn:not(:disabled):active { transform:scale(0.97); }

  .nw-btn-connect {
    background: linear-gradient(135deg, #f97316, #ef4444);
    color:#fff; box-shadow:0 4px 14px #f9731430;
  }
  .nw-btn-connect:not(:disabled):hover { box-shadow:0 6px 20px #f9731450; }

  .nw-btn-accepted {
    background: linear-gradient(135deg, #22c55e18, #16a34a12);
    border-color:#22c55e50; color:#22c55e;
  }
  .nw-btn-pending {
    background: linear-gradient(135deg, #f59e0b18, #d9770612);
    border-color:#f59e0b50; color:#f59e0b;
  }
  .nw-btn-rejected {
    background: linear-gradient(135deg, #ef444418, #dc262612);
    border-color:#ef444450; color:#ef4444;
  }

  /* spinner */
  .nw-spinner {
    display:inline-block; width:14px; height:14px;
    border:2px solid currentColor; border-top-color:transparent;
    border-radius:50%; animation:spin 0.7s linear infinite;
  }

  /* ── EMPTY STATE ── */
  .nw-empty {
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border:1px solid #1e3a5f; border-radius:24px;
    padding:64px 24px; text-align:center;
  }
  .nw-empty-icon { font-size:44px; margin-bottom:14px; }
  .nw-empty-title {
    font-family:'Playfair Display',serif;
    font-size:20px; font-weight:700; color:#f1f5f9;
  }
  .nw-empty-sub { font-size:14px; color:#64748b; margin-top:8px; }
`;


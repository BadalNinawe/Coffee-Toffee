import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCoffee } from "react-icons/fa";
import { TrendingUp, Clock, CheckCircle } from "lucide-react";
import LeftBar from "./LeftBar";

function MyTransiction() {
  const [loading, setLoading] = useState(true);
  const [supporters, setSupporters] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const navigate = useNavigate();
  const BASE_URL = "http://localhost:5000";
  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    const intervals = [
      { label: "year", seconds: 31536000 },
      { label: "month", seconds: 2592000 },
      { label: "day", seconds: 86400 },
      { label: "hour", seconds: 3600 },
      { label: "minute", seconds: 60 },
      { label: "second", seconds: 1 },
    ];
    for (const interval of intervals) {
      const count = Math.floor(seconds / interval.seconds);
      if (count >= 1)
        return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
    }
    return "Just now";
  };

  const fetchSupporters = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        "http://localhost:5000/api/support/myRecieverTran",
        { withCredentials: true },
      );
      setSupporters(data?.data || []);
      setTotalAmount(data?.totalAmount || 0);
    } catch (error) {
      console.log("Fetch error:", error?.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSupporters();
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="mt-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        <div className="mt-layout">
          <LeftBar />

          <main className="mt-main">
            {/* HEADER CARD */}
            <div className="mt-hero">
              <div className="mt-hero-left">
                <div className="mt-hero-icon">
                  <TrendingUp size={22} />
                </div>
                <div>
                  <h1 className="mt-hero-title">My Transactions</h1>
                  <p className="mt-hero-sub">
                    All supporters who paid you successfully
                  </p>
                </div>
              </div>

              <div className="mt-earnings-badge">
                <span className="mt-earnings-label">Total Earnings</span>
                <span className="mt-earnings-value">₹{totalAmount}</span>
              </div>
            </div>

            {/* LOADING SKELETONS */}
            {loading && (
              <div className="mt-list">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="mt-skeleton" />
                ))}
              </div>
            )}

            {/* EMPTY STATE */}
            {!loading && supporters.length === 0 && (
              <div className="mt-empty">
                <div className="mt-empty-icon">💔</div>
                <h2 className="mt-empty-title">No Transactions Yet</h2>
                <p className="mt-empty-sub">
                  Once supporters contribute, they will appear here.
                </p>
              </div>
            )}

            {/* TRANSACTION LIST */}
            {!loading && supporters.length > 0 && (
              <div className="mt-list">
                {supporters.map((item) => (
                  <div key={item._id} className="mt-card">
                    {/* Avatar */}
                    <img
                      src={
                        item.supporter?.profilePicture
                          ? `${BASE_URL}${item.supporter.profilePicture}`
                          : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              item.supporter?.username || "User",
                            )}&background=f97316&color=fff`
                      }
                      alt="supporter"
                      className="mt-avatar"
                    />

                    {/* Info */}
                    <div className="mt-info">
                      <h2 className="mt-name">
                        {item.supporter?.username || "Anonymous"}
                      </h2>
                      <p className="mt-email">{item.supporter?.email}</p>
                      {item.message && (
                        <p className="mt-message">"{item.message}"</p>
                      )}
                    </div>

                    {/* Right */}
                    <div className="mt-right">
                      <div className="mt-amount">₹{item.amount}</div>
                      <div className="mt-time">
                        <Clock size={11} style={{ flexShrink: 0 }} />
                        {timeAgo(item.paidAt || item.createdAt)}
                      </div>
                      <div className="mt-badge">
                        <CheckCircle size={11} />
                        SUCCESS
                      </div>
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

export default MyTransiction;

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp    { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes floatBlob { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-20px) scale(1.05)} }
  @keyframes pulse     { 0%,100%{opacity:0.4} 50%{opacity:0.9} }

  /* ── ROOT ── */
  .mt-root {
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
  .mt-layout {
    display: flex;
    min-height: 100vh;
    position: relative;
    z-index: 1;
  }

  /* ── MAIN ── */
  .mt-main {
    flex: 1;
    min-width: 0;
    padding: 32px 28px 80px;
    animation: fadeUp 0.45s ease both;
  }
  @media (max-width: 767px) {
    .mt-main { padding: 16px 14px 80px; }
  }
  @media (min-width: 768px) and (max-width: 1023px) {
    .mt-main { padding: 24px 20px 80px; }
  }

  /* ── HERO CARD ── */
  .mt-hero {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 20px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 24px;
    padding: 28px 28px;
    margin-bottom: 28px;
    position: relative;
    overflow: hidden;
  }
  .mt-hero::before {
    content:''; position:absolute; inset:0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.025'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  @media (max-width: 767px) {
    .mt-hero { padding: 20px 18px; border-radius: 18px; }
  }

  .mt-hero-left {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .mt-hero-icon {
    width: 48px; height: 48px; border-radius: 14px;
    background: linear-gradient(135deg, #f97316, #ef4444);
    display: flex; align-items: center; justify-content: center;
    color: #fff; flex-shrink: 0;
    box-shadow: 0 6px 18px #f9731445;
  }
  .mt-hero-title {
    font-family: 'Playfair Display', serif;
    font-size: 24px; font-weight: 800;
    color: #f1f5f9; line-height: 1.2;
  }
  @media (max-width: 767px) { .mt-hero-title { font-size: 20px; } }
  .mt-hero-sub {
    font-size: 13px; color: #64748b; margin-top: 3px;
  }

  .mt-earnings-badge {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    background: linear-gradient(135deg, #f9731618, #ef444412);
    border: 1px solid #f9731640;
    border-radius: 16px;
    padding: 14px 22px;
  }
  @media (max-width: 480px) {
    .mt-earnings-badge { align-items: flex-start; width: 100%; }
  }
  .mt-earnings-label {
    font-size: 12px; color: #94a3b8; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;
  }
  .mt-earnings-value {
    font-family: 'Playfair Display', serif;
    font-size: 32px; font-weight: 800;
    background: linear-gradient(135deg, #f97316, #ef4444);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    line-height: 1.1; margin-top: 2px;
  }
  @media (max-width: 767px) { .mt-earnings-value { font-size: 26px; } }

  /* ── LIST ── */
  .mt-list {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  /* ── SKELETON ── */
  .mt-skeleton {
    height: 88px;
    border-radius: 18px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    animation: pulse 1.5s ease-in-out infinite;
  }

  /* ── TRANSACTION CARD ── */
  .mt-card {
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
  .mt-card::before {
    content:''; position:absolute; inset:0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  .mt-card:hover { border-color: #f9731640; box-shadow: 0 8px 32px #00000045; }
  @media (max-width: 767px) {
    .mt-card { padding: 14px 14px; border-radius: 16px; gap: 12px; }
  }
  /* Stack on very small screens */
  @media (max-width: 480px) {
    .mt-card { flex-wrap: wrap; }
  }

  /* ── AVATAR ── */
  .mt-avatar {
    width: 52px; height: 52px; border-radius: 50%;
    object-fit: cover;
    border: 2px solid #1e3a5f;
    flex-shrink: 0;
  }
  @media (max-width: 767px) {
    .mt-avatar { width: 44px; height: 44px; }
  }

  /* ── INFO ── */
  .mt-info {
    flex: 1;
    min-width: 0;
  }
  .mt-name {
    font-size: 15px; font-weight: 600;
    color: #f1f5f9;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .mt-email {
    font-size: 12px; color: #64748b;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    margin-top: 2px;
  }
  .mt-message {
    font-size: 13px; color: #94a3b8;
    font-style: italic;
    margin-top: 4px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* ── RIGHT ── */
  .mt-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 5px;
    flex-shrink: 0;
  }
  @media (max-width: 480px) {
    .mt-right {
      flex-direction: row;
      align-items: center;
      width: 100%;
      justify-content: space-between;
      padding-top: 8px;
      border-top: 1px solid #1e3a5f;
      margin-top: 4px;
    }
  }
  .mt-amount {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 800;
    background: linear-gradient(135deg, #f97316, #ef4444);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    line-height: 1;
  }
  @media (max-width: 767px) { .mt-amount { font-size: 18px; } }

  .mt-time {
    display: flex; align-items: center; gap: 4px;
    font-size: 11px; color: #64748b;
  }
  .mt-badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 10px;
    border-radius: 99px;
    background: linear-gradient(135deg, #f9731618, #ef444412);
    border: 1px solid #f9731640;
    color: #f97316;
    font-size: 11px; font-weight: 700; letter-spacing: 0.04em;
  }

  /* ── EMPTY STATE ── */
  .mt-empty {
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 24px;
    padding: 64px 24px;
    text-align: center;
  }
  .mt-empty-icon { font-size: 44px; margin-bottom: 14px; }
  .mt-empty-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 700; color: #f1f5f9;
  }
  .mt-empty-sub {
    font-size: 14px; color: #64748b; margin-top: 8px;
  }
`;

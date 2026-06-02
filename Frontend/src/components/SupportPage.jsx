import axios from "axios";
import React, { useState, useEffect, useRef } from "react";
import {
  FaGithub,
  FaYoutube,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaBars,
  FaUserCircle,
  FaTimes,
  FaCoffee,
} from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";
import { MdOutlineWorkspacePremium } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const BASE_URL = "http://localhost:5000";

const SupportPage = () => {
  const navigate = useNavigate();
  const localUser = JSON.parse(localStorage.getItem("user"));
  const userId = localUser?._id;

  const [openMenu, setOpenMenu] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState("");
  const [message, setMessage] = useState("");
  const menuRef = useRef(null);

  useEffect(() => {
    if (!userId) return;
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `${BASE_URL}/api/auth/getUserById/${userId}`,
          { withCredentials: true },
        );
        const user = res.data?.data ?? res.data;
        setUserDetails(user);
      } catch (err) {
        console.error("getUserById failed:", err);
        toast.error("Failed to load user details.");
      } finally {
        setLoadingUser(false);
      }
    };
    fetchUser();
  }, [userId]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setOpenMenu(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const getProfilePic = (path) => {
    if (!path) return "https://i.pravatar.cc/150?img=12";
    if (path.startsWith("http")) return path;
    return `${BASE_URL}/${path.replace(/^\/+/, "")}`;
  };

  const handleLogout = async () => {
    try {
      await axios.post(
        `${BASE_URL}/api/auth/logout`,
        {},
        { withCredentials: true },
      );
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
      toast.success("Logged out successfully");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const displayName =
    userDetails?.username ||
    userDetails?.name ||
    localUser?.username ||
    "Creator";
  const displayPic = getProfilePic(
    userDetails?.profilePic || localUser?.profilePic,
  );
  const displayRole = userDetails?.role || "Creator";
  const displayBio =
    userDetails?.bio ||
    "I create open-source projects, tutorials and content that help developers learn and grow.";
  const target = userDetails?.supportGoal?.targetAmount || 100000;
  const current = userDetails?.supportGoal?.currentAmount || 68500;
  const percentage =
    target > 0 ? Math.min(Math.round((current / target) * 100), 100) : 0;

  const tiers = [
    {
      emoji: "☕",
      title: "Coffee",
      price: 50,
      desc: "A small coffee to keep me focused and happy.",
    },
    {
      emoji: "🍬",
      title: "Toffee",
      price: 100,
      desc: "A sweet toffee for more energy and motivation!",
    },
    {
      emoji: "🚀",
      title: "Super Support",
      price: 500,
      desc: "For big support and bigger creative projects.",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes fadeUp  { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes floatBlob { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-20px) scale(1.05)} }
        @keyframes progressFill { from { width: 0% } to { width: var(--pct) } }
        @keyframes fadeIn { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }

        .sp-root {
          min-height: 100vh;
          background: radial-gradient(ellipse at 20% 0%, #0d1f3c 0%, #060d1a 70%);
          font-family: 'DM Sans', sans-serif;
          color: #f1f5f9;
          position: relative;
          overflow-x: hidden;
        }

        .blob {
          position: fixed;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
          animation: floatBlob 8s ease-in-out infinite;
        }
        .blob-1 { width:320px; height:320px; background:#f9731618; top:-80px; left:-80px; }
        .blob-2 { width:260px; height:260px; background:#3b82f612; bottom:-60px; right:-60px; animation-delay:3s; }
        .blob-3 { width:180px; height:180px; background:#f9731610; top:40%; right:-40px; animation-delay:5s; }

        /* ── NAVBAR ── */
        .sp-nav {
          position: sticky;
          top: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 32px;
          background: rgba(6,13,26,0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid #1e3a5f;
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: 'Playfair Display', serif;
          font-size: 20px;
          font-weight: 800;
          color: #f1f5f9;
          letter-spacing: -0.02em;
          text-decoration: none;
        }
        .nav-logo-icon {
          width: 40px; height: 40px;
          border-radius: 12px;
          background: linear-gradient(135deg, #f97316, #ef4444);
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; color: #fff;
          box-shadow: 0 6px 18px #f9731440;
        }
        .nav-links {
          display: flex;
          gap: 32px;
        }
        .nav-links a {
          color: #64748b;
          font-size: 15px;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: #f97316; }
        @media(max-width:768px) { .nav-links { display: none; } }

        .nav-right { display: flex; align-items: center; gap: 10px; position: relative; }
        .nav-avatar {
          width: 40px; height: 40px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #1e3a5f;
          cursor: pointer;
          transition: border-color 0.2s;
        }
        .nav-avatar:hover { border-color: #f97316; }
        .nav-menu-btn {
          width: 40px; height: 40px;
          border-radius: 12px;
          border: 1px solid #1e3a5f;
          background: #0f1f38;
          color: #94a3b8;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
        }
        .nav-menu-btn:hover { border-color: #f97316; color: #f97316; }

        .nav-dropdown {
          position: absolute;
          top: 52px; right: 0;
          width: 240px;
          background: #0f1f38;
          border: 1px solid #1e3a5f;
          border-radius: 20px;
          padding: 12px;
          box-shadow: 0 24px 60px #000a;
          animation: fadeIn 0.18s ease;
          z-index: 200;
        }
        .dropdown-user {
          display: flex; align-items: center; gap: 12px;
          padding: 10px 12px 14px;
          border-bottom: 1px solid #1e3a5f;
          margin-bottom: 8px;
        }
        .dropdown-user img {
          width: 44px; height: 44px;
          border-radius: 50%; object-fit: cover;
          border: 2px solid #1e3a5f;
        }
        .dropdown-user h4 { font-size: 14px; font-weight: 600; color: #f1f5f9; }
        .dropdown-user p { font-size: 12px; color: #64748b; }
        .dropdown-btn {
          width: 100%;
          display: flex; align-items: center; gap: 12px;
          padding: 10px 12px;
          border-radius: 12px;
          background: transparent;
          border: none;
          cursor: pointer;
          color: #94a3b8;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          transition: background 0.15s, color 0.15s;
          text-decoration: none;
        }
        .dropdown-btn:hover { background: #1e3a5f40; color: #f1f5f9; }
        .dropdown-btn.danger:hover { background: #ef444418; color: #ef4444; }
        .dropdown-btn-icon {
          width: 32px; height: 32px;
          border-radius: 10px;
          background: #1e3a5f;
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; flex-shrink: 0;
        }

        /* ── CONTENT ── */
        .sp-content {
          position: relative; z-index: 1;
          max-width: 1200px;
          margin: 0 auto;
          padding: 48px 24px 80px;
        }

        /* ── HERO ── */
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 48px;
          animation: fadeUp 0.55s ease both;
        }
        @media(max-width:900px) { .hero-grid { grid-template-columns: 1fr; } }

        .hero-left {
          background: linear-gradient(145deg, #0d1f3c 0%, #111f3b 60%, #0f2a4a 100%);
          border: 1px solid #1e3a5f;
          border-radius: 28px;
          padding: 40px 36px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .hero-left::before {
          content: '';
          position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }
        .hero-greeting { color: #f97316; font-size: 18px; font-weight: 600; margin-bottom: 10px; }
        .hero-name {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.03em;
          background: linear-gradient(135deg, #f1f5f9 30%, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 18px;
        }
        .hero-bio {
          color: #64748b;
          font-size: 15px;
          line-height: 1.8;
          margin-bottom: 28px;
        }
        .supporter-row {
          display: flex; align-items: center; gap: 14px;
          margin-bottom: 28px;
        }
        .avatar-stack { display: flex; }
        .avatar-stack img {
          width: 36px; height: 36px;
          border-radius: 50%;
          border: 2px solid #0d1f3c;
          margin-left: -10px;
          object-fit: cover;
        }
        .avatar-stack img:first-child { margin-left: 0; }
        .supporter-count { color: #94a3b8; font-size: 14px; font-weight: 500; }
        .social-row { display: flex; flex-wrap: wrap; gap: 10px; }
        .social-btn {
          width: 44px; height: 44px;
          border-radius: 14px;
          border: 1px solid #1e3a5f;
          background: #0f1f38;
          color: #64748b;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .social-btn:hover { border-color: #f97316; color: #f97316; transform: translateY(-2px); }

        .hero-right {
          position: relative;
          border-radius: 28px;
          overflow: hidden;
          min-height: 360px;
          border: 1px solid #1e3a5f;
        }
        .hero-right img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
        }
        .hero-badge {
          position: absolute;
          bottom: 20px; right: 20px;
          background: linear-gradient(135deg, #0d1f3c, #111f3b);
          border: 1px solid #1e3a5f;
          border-radius: 20px;
          padding: 14px 16px;
          display: flex; align-items: center; gap: 12px;
          box-shadow: 0 16px 40px #000a;
          backdrop-filter: blur(12px);
        }
        .badge-icon {
          width: 44px; height: 44px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f9731622, #ef444415);
          border: 1px solid #f9731630;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; color: #f97316;
        }
        .badge-title { font-size: 15px; font-weight: 700; color: #f1f5f9; }
        .badge-sub { font-size: 12px; color: #64748b; }

        /* ── MAIN GRID ── */
        .main-grid {
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 24px;
          animation: fadeUp 0.6s ease 0.1s both;
        }
        @media(max-width:1000px) { .main-grid { grid-template-columns: 1fr; } }

        /* ── SECTION TITLE ── */
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(28px, 3.5vw, 40px);
          font-weight: 800;
          letter-spacing: -0.03em;
          background: linear-gradient(135deg, #f1f5f9 30%, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 8px;
        }
        .section-sub { color: #475569; font-size: 15px; margin-bottom: 28px; }

        /* ── TIER CARDS ── */
        .tiers-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 28px;
        }
        @media(max-width:700px) { .tiers-grid { grid-template-columns: 1fr; } }

        .tier-card {
          background: linear-gradient(145deg, #0d1f3c, #111f3b);
          border: 1px solid #1e3a5f;
          border-radius: 24px;
          padding: 28px 24px;
          cursor: pointer;
          transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
          position: relative;
          overflow: hidden;
        }
        .tier-card:hover { transform: translateY(-4px); border-color: #f9731650; box-shadow: 0 16px 40px #00000050; }
        .tier-card.active {
          border-color: #f97316;
          box-shadow: 0 0 0 1px #f9731640, 0 16px 40px #f9731420;
        }
        .tier-card.active::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(145deg, #f9731608, transparent);
          pointer-events: none;
        }
        .tier-emoji { font-size: 40px; margin-bottom: 14px; display: block; }
        .tier-title { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: #f1f5f9; margin-bottom: 6px; }
        .tier-price { font-size: 28px; font-weight: 700; color: #f97316; margin-bottom: 10px; }
        .tier-desc { color: #64748b; font-size: 13px; line-height: 1.7; margin-bottom: 18px; }
        .tier-btn {
          width: 100%;
          height: 44px;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          transition: opacity 0.2s;
        }
        .tier-btn.active-btn { background: linear-gradient(135deg, #f97316, #ef4444); color: #fff; box-shadow: 0 8px 20px #f9731440; }
        .tier-btn.inactive-btn { background: transparent; border: 1px solid #1e3a5f; color: #64748b; }
        .tier-btn.inactive-btn:hover { border-color: #f9731650; color: #f97316; }

        /* ── CUSTOM AMOUNT ── */
        .custom-row {
          display: flex; gap: 12px;
          margin-bottom: 32px;
        }
        @media(max-width:520px) { .custom-row { flex-direction: column; } }
        .custom-input {
          flex: 1;
          height: 52px;
          border-radius: 14px;
          border: 1px solid #1e3a5f;
          background: #0f1f38;
          color: #f1f5f9;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          padding: 0 18px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .custom-input::placeholder { color: #334155; }
        .custom-input:focus { border-color: #f97316; box-shadow: 0 0 0 3px #f9731618; }
        .custom-btn {
          height: 52px;
          padding: 0 24px;
          border-radius: 14px;
          border: 1px solid #1e3a5f;
          background: #0f1f38;
          color: #94a3b8;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
          white-space: nowrap;
        }
        .custom-btn:hover { border-color: #f97316; color: #f97316; }

        /* ── MESSAGE ── */
        .msg-label {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 700;
          color: #f1f5f9;
          margin-bottom: 12px;
        }
        .msg-textarea {
          width: 100%;
          height: 140px;
          border-radius: 18px;
          border: 1px solid #1e3a5f;
          background: #0f1f38;
          color: #f1f5f9;
          font-size: 15px;
          font-family: 'DM Sans', sans-serif;
          padding: 18px;
          outline: none;
          resize: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          margin-bottom: 16px;
        }
        .msg-textarea::placeholder { color: #334155; }
        .msg-textarea:focus { border-color: #f97316; box-shadow: 0 0 0 3px #f9731618; }
        .proceed-btn {
          width: 100%;
          height: 56px;
          border-radius: 16px;
          border: none;
          cursor: pointer;
          font-size: 16px;
          font-weight: 700;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.02em;
          background: linear-gradient(135deg, #f97316, #ef4444);
          color: #fff;
          box-shadow: 0 8px 24px #f9731440;
          transition: transform 0.2s, box-shadow 0.2s;
          position: relative;
          overflow: hidden;
        }
        .proceed-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 36px #f9731450;
        }

        /* ── SIDEBAR ── */
        .sidebar { display: flex; flex-direction: column; gap: 20px; }

        .sidebar-card {
          background: linear-gradient(145deg, #0d1f3c, #111f3b);
          border: 1px solid #1e3a5f;
          border-radius: 24px;
          padding: 28px 24px;
          position: relative;
          overflow: hidden;
        }
        .sidebar-card::before {
          content: '';
          position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.025'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }
        .sidebar-card-title {
          font-family: 'Playfair Display', serif;
          font-size: 20px;
          font-weight: 700;
          color: #f1f5f9;
          margin-bottom: 18px;
        }
        .goal-label { color: #94a3b8; font-size: 14px; font-weight: 500; margin-bottom: 12px; line-height: 1.6; }
        .goal-amount {
          font-family: 'Playfair Display', serif;
          font-size: 36px;
          font-weight: 800;
          background: linear-gradient(135deg, #f97316, #ef4444);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 16px;
        }
        .progress-track {
          width: 100%;
          height: 8px;
          background: #1e3a5f;
          border-radius: 99px;
          overflow: hidden;
          margin-bottom: 10px;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #f97316, #ef4444);
          border-radius: 99px;
          animation: progressFill 1s ease 0.3s both;
        }
        .progress-pct { font-size: 13px; color: #64748b; font-weight: 500; }

        /* about card */
        .about-row { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
        .about-row img { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; border: 2px solid #1e3a5f; }
        .about-name { font-size: 15px; font-weight: 600; color: #f1f5f9; }
        .about-role { font-size: 12px; color: #64748b; text-transform: capitalize; }
        .about-detail { font-size: 13px; color: #64748b; margin-bottom: 6px; }

        /* skeleton */
        .skeleton {
          background: linear-gradient(90deg, #1e3a5f 25%, #2a4a6b 50%, #1e3a5f 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
          border-radius: 8px;
        }
      `}</style>

      <div className="sp-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        {/* ── NAVBAR ── */}
        <nav className="sp-nav">
          <Link to="/" className="nav-logo">
            <div className="nav-logo-icon">
              <FaCoffee />
            </div>
            Coffee &amp; Toffee
          </Link>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/updates">Updates</Link>
            <Link to="/supporters">Supporters</Link>
          </div>

          <div className="nav-right" ref={menuRef}>
            {loadingUser ? (
              <div
                className="skeleton"
                style={{ width: 40, height: 40, borderRadius: "50%" }}
              />
            ) : (
              <img
                src={displayPic}
                alt="profile"
                className="nav-avatar"
                onClick={() => navigate(`/profile/${userId}`)}
              />
            )}

            <button
              className="nav-menu-btn"
              onClick={() => setOpenMenu(!openMenu)}
              aria-label="Toggle menu"
            >
              {openMenu ? <FaTimes size={16} /> : <FaBars size={16} />}
            </button>

            {openMenu && (
              <div className="nav-dropdown">
                <div className="dropdown-user">
                  <img src={displayPic} alt="" />
                  <div>
                    <h4>{displayName}</h4>
                    <p>{displayRole}</p>
                  </div>
                </div>

                <div style={{ display: "none" }} className="md-hidden">
                  {[
                    { label: "Home", to: "/" },
                    { label: "Updates", to: "/updates" },
                    { label: "Supporters", to: "/supporters" },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="dropdown-btn"
                      onClick={() => setOpenMenu(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <button
                  className="dropdown-btn"
                  onClick={() => {
                    navigate(`/profile/${userId}`);
                    setOpenMenu(false);
                  }}
                >
                  <div className="dropdown-btn-icon">
                    <FaUserCircle size={14} />
                  </div>
                  My Profile
                </button>

                <button className="dropdown-btn danger" onClick={handleLogout}>
                  <div
                    className="dropdown-btn-icon"
                    style={{ background: "#ef444418" }}
                  >
                    <IoMdLogOut size={14} style={{ color: "#ef4444" }} />
                  </div>
                  <span style={{ color: "#ef4444" }}>Logout</span>
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* ── CONTENT ── */}
        <div className="sp-content">
          {/* HERO */}
          <div className="hero-grid">
            <div className="hero-left">
              <p className="hero-greeting">Hey! I'm</p>
              {loadingUser ? (
                <div
                  className="skeleton"
                  style={{ height: 56, marginBottom: 18, borderRadius: 16 }}
                />
              ) : (
                <h1 className="hero-name">{displayName}</h1>
              )}
              <p className="hero-bio">
                {displayBio}
                <br />
                <br />
                Your support helps me keep creating and sharing more helpful
                content. ❤️
              </p>

              <div className="supporter-row">
                <div className="avatar-stack">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://i.pravatar.cc/40?img=${i}`}
                      alt=""
                    />
                  ))}
                </div>
                <span className="supporter-count">1,248 Supporters</span>
              </div>

              <div className="social-row">
                {[
                  <FaGithub />,
                  <FaYoutube />,
                  <FaTwitter />,
                  <FaInstagram />,
                  <FaLinkedin />,
                ].map((icon, i) => (
                  <button key={i} className="social-btn">
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            <div className="hero-right">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                alt="creator workspace"
              />
              <div className="hero-badge">
                <div className="badge-icon">
                  <MdOutlineWorkspacePremium />
                </div>
                <div>
                  <div className="badge-title">Top Creator</div>
                  <div className="badge-sub">Ranked in top 5% this month</div>
                </div>
              </div>
            </div>
          </div>

          {/* MAIN */}
          <div className="main-grid">
            {/* LEFT */}
            <div>
              <h2 className="section-title">
                Support {loadingUser ? "..." : displayName}
              </h2>
              <p className="section-sub">
                Buy a coffee, send a toffee, or choose a membership.
              </p>

              <div className="tiers-grid">
                {tiers.map((t) => (
                  <div
                    key={t.price}
                    className={`tier-card ${selectedAmount === t.price ? "active" : ""}`}
                    onClick={() => {
                      setSelectedAmount(t.price);
                      setCustomAmount("");
                    }}
                  >
                    <span className="tier-emoji">{t.emoji}</span>
                    <div className="tier-title">{t.title}</div>
                    <div className="tier-price">₹{t.price}</div>
                    <p className="tier-desc">{t.desc}</p>
                    <button
                      className={`tier-btn ${selectedAmount === t.price ? "active-btn" : "inactive-btn"}`}
                    >
                      Support ₹{t.price}
                    </button>
                  </div>
                ))}
              </div>

              <div className="custom-row">
                <input
                  type="number"
                  className="custom-input"
                  placeholder="Enter custom amount (₹)"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                />
                <button
                  className="custom-btn"
                  onClick={() => {
                    if (customAmount) setSelectedAmount(Number(customAmount));
                  }}
                >
                  Custom Support
                </button>
              </div>

              <div>
                <div className="msg-label">Leave a Message 💬</div>
                <textarea
                  className="msg-textarea"
                  placeholder="Write your message to the creator..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button className="proceed-btn">
                  Proceed to Support ₹{customAmount || selectedAmount || "—"} →
                </button>
              </div>
            </div>

            {/* SIDEBAR */}
            <div className="sidebar">
              {/* Goal Card */}
              <div className="sidebar-card">
                <div className="sidebar-card-title">Support Goal 🎯</div>
                <p className="goal-label">
                  New Camera for Better YouTube Videos 🎥
                </p>
                <div className="goal-amount">
                  ₹{current.toLocaleString("en-IN")}
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      "--pct": `${percentage}%`,
                      width: `${percentage}%`,
                    }}
                  />
                </div>
                <p className="progress-pct">
                  {percentage}% of ₹{target.toLocaleString("en-IN")} goal
                </p>
              </div>

              {/* About Card */}
              {!loadingUser && userDetails && (
                <div className="sidebar-card">
                  <div className="sidebar-card-title">About Creator</div>
                  <div className="about-row">
                    <img src={displayPic} alt="" />
                    <div>
                      <div className="about-name">{displayName}</div>
                      <div className="about-role">{displayRole}</div>
                    </div>
                  </div>
                  {userDetails.email && (
                    <p className="about-detail">📧 {userDetails.email}</p>
                  )}
                  {userDetails.supportersCount !== undefined && (
                    <p className="about-detail">
                      👥 {userDetails.supportersCount} supporters
                    </p>
                  )}
                  {userDetails.createdAt && (
                    <p className="about-detail">
                      🗓 Joined{" "}
                      {new Date(userDetails.createdAt).toLocaleDateString(
                        "en-IN",
                        { month: "long", year: "numeric" },
                      )}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SupportPage;

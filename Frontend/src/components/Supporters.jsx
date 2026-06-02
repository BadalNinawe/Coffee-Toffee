import { useEffect, useRef, useState, useCallback } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaHeart,
  FaMoneyBillWave,
  FaEnvelope,
  FaBell,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaChevronDown,
  FaArrowLeft,
} from "react-icons/fa";
import { MdAnalytics } from "react-icons/md";
import axios from "axios";
import SupporterStats from "./SupporterStats";
import SupporterTiers from "./SupporterTier";
import TopSupporters from "../Pages/TopSupportes";

const menuItems = [
  {
    name: "Supporter Showcase",
    icon: <FaHeart />,
    route: "/supporter/showcase",
  },
  {
    name: "Transactions",
    icon: <FaMoneyBillWave />,
    route: "/supporter/transactions",
  },
  {
    name: "Messages",
    icon: <FaEnvelope />,
    route: "/supporter/messages",
  },
  {
    name: "Notifications",
    icon: <FaBell />,
    route: "/supporter/notifications",
  },
  {
    name: "Analytics",
    icon: <MdAnalytics />,
    route: "/supporter/analytics",
  },
];

function NavItems({ onItemClick }) {
  return (
    <>
      {menuItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.route}
          onClick={onItemClick}
          className={({ isActive }) =>
            `nav-item${isActive ? " nav-item-active" : ""}`
          }
        >
          <span className="nav-item-icon">{item.icon}</span>
          <span className="nav-item-label">{item.name}</span>
          {item.badge && <span className="nav-badge">{item.badge}</span>}
        </NavLink>
      ))}
    </>
  );
}

export default function Supporters() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [user, setUser] = useState(null);

  const userD = (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  })();

  const id = userD?._id;
  const navigate = useNavigate();
  const profileRef = useRef(null);

  const getUserById = useCallback(async () => {
    if (!id) return;
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/auth/getUserById/${id}`,
        { withCredentials: true },
      );
      setUser(data.user);
    } catch (error) {
      console.error(error?.response?.data?.message || error.message);
    }
  }, [id]);

  const fetchMonthlyStats = useCallback(async () => {
    try {
      await axios.get("http://localhost:5000/api/support/monthly-stats", {
        withCredentials: true,
      });
    } catch (error) {
      console.error(error?.response?.data?.message || error.message);
    }
  }, []);

  useEffect(() => {
    getUserById();
  }, [getUserById]);
  useEffect(() => {
    fetchMonthlyStats();
  }, [fetchMonthlyStats]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenu]);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/logout",
        {},
        { withCredentials: true },
      );
      localStorage.removeItem("user");
      navigate("/login");
    } catch (error) {
      console.error(error?.response?.data?.message || error.message);
    }
  };

  const avatarSrc = user?.profilePic
    ? user.profilePic.startsWith("http")
      ? user.profilePic
      : `http://localhost:5000${user.profilePic}`
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(
        user?.fullName || "User",
      )}&background=f97316&color=fff`;

  return (
    <>
      <style>{styles}</style>
      <div className="sp-root">
        {/* Ambient blobs */}
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        <div className="sp-layout">
          {/* ── Desktop Sidebar ── */}
          <aside className="sp-sidebar">
            {/* Logo */}
            <div className="sp-sidebar-logo">
              <div className="sp-logo-icon">💜</div>
              <span className="sp-logo-text">Support</span>
            </div>

            {/* Nav */}
            <nav className="sp-sidebar-nav">
              <NavItems />
            </nav>

            {/* CTA Card */}
            <div className="sp-sidebar-cta">
              <div className="sp-cta-card">
                <div className="sp-cta-emoji">🌸</div>
                <p className="sp-cta-title">You have a story.</p>
                <p className="sp-cta-sub">They make it possible.</p>
                <button className="sp-cta-btn">Share Update</button>
              </div>
            </div>
          </aside>

          {/* ── Mobile Header ── */}
          <div className="sp-mobile-header">
            <div className="sp-mobile-logo">
              <div className="sp-logo-icon">💜</div>
              <span className="sp-logo-text">Support</span>
            </div>
            <div className="sp-mobile-actions">
              <button
                onClick={() => id && navigate(`/profile/${id}`)}
                className="sp-mobile-avatar-btn"
                aria-label="Go to profile"
              >
                <img
                  src={avatarSrc}
                  alt={user?.fullName || "Profile"}
                  className="sp-avatar-sm"
                />
              </button>
              <button
                onClick={() => setMobileMenu((prev) => !prev)}
                className="sp-hamburger"
                aria-label="Toggle menu"
              >
                {mobileMenu ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>

          {/* ── Mobile Drawer ── */}
          {mobileMenu && (
            <>
              <div
                className="sp-drawer-overlay"
                onClick={() => setMobileMenu(false)}
              />
              <div className="sp-drawer">
                <div className="sp-drawer-header">
                  <div className="sp-mobile-logo">
                    <div className="sp-logo-icon">💜</div>
                    <span className="sp-logo-text">Support</span>
                  </div>
                  <button
                    onClick={() => setMobileMenu(false)}
                    className="sp-drawer-close"
                    aria-label="Close menu"
                  >
                    <FaTimes />
                  </button>
                </div>

                <div className="sp-drawer-user">
                  <img
                    src={avatarSrc}
                    alt={user?.fullName || "Profile"}
                    className="sp-drawer-avatar"
                  />
                  <div className="sp-drawer-user-info">
                    <p className="sp-drawer-name">{user?.fullName || "User"}</p>
                    <p className="sp-drawer-email">{user?.email || ""}</p>
                  </div>
                </div>

                <nav className="sp-drawer-nav">
                  <NavItems onItemClick={() => setMobileMenu(false)} />
                </nav>

                <div className="sp-drawer-footer">
                  <button
                    onClick={() => {
                      setMobileMenu(false);
                      handleLogout();
                    }}
                    className="sp-logout-btn"
                  >
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* ── Main Content ── */}
          <main className="sp-main">
            {/* Desktop Top Header */}
            <header className="sp-header">
              <button onClick={() => navigate(-1)} className="sp-back-btn">
                <FaArrowLeft />
                <span>Back</span>
              </button>

              <div className="sp-header-right">
                <NavLink
                  to="/supporter/notifications"
                  className="sp-notif-btn"
                  aria-label="Notifications"
                >
                  <FaBell />
                  <span className="sp-notif-dot" />
                </NavLink>

                <div ref={profileRef} className="sp-profile-wrap">
                  <button
                    onClick={() => setShowProfileMenu((prev) => !prev)}
                    className="sp-profile-btn"
                  >
                    <img
                      src={avatarSrc}
                      alt={user?.fullName || "Profile"}
                      className="sp-avatar-md"
                    />
                    <span className="sp-profile-name">
                      {user?.fullName || "User"}
                    </span>
                    <FaChevronDown
                      className={`sp-chevron${showProfileMenu ? " sp-chevron-up" : ""}`}
                    />
                  </button>

                  {showProfileMenu && (
                    <div className="sp-dropdown">
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          navigate(`/profile/${id}`);
                        }}
                        className="sp-dropdown-item"
                      >
                        <FaUser className="sp-dropdown-icon" />
                        Profile
                      </button>
                      <div className="sp-dropdown-divider" />
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          handleLogout();
                        }}
                        className="sp-dropdown-item sp-dropdown-item-danger"
                      >
                        <FaSignOutAlt />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </header>

            {/* Page Hero */}
            <div className="sp-hero">
              <div className="sp-hero-left">
                <div className="sp-hero-icon">💜</div>
                <div>
                  <h1 className="sp-hero-title">Supporter Showcase</h1>
                  <p className="sp-hero-sub">Your community, your story</p>
                </div>
              </div>
              <div className="sp-hero-badge">
                <FaHeart size={12} />
                <span>Live</span>
              </div>
            </div>

            {/* Page Body */}
            <div className="sp-body">
              <SupporterStats />
              <SupporterTiers />
              <TopSupporters />

              {/* Footer CTA */}
              <div className="sp-footer-cta">
                <div className="sp-footer-cta-left">
                  <div className="sp-footer-emoji-wrap">
                    <span className="sp-footer-emoji">💕</span>
                  </div>
                  <div>
                    <p className="sp-footer-title">
                      Our community is built on kindness and support.
                    </p>
                    <p className="sp-footer-sub">
                      Thank you to every supporter who makes this journey
                      possible.
                    </p>
                  </div>
                </div>
                <button className="sp-become-btn">
                  <span>❤️</span>
                  <span>Become a Supporter</span>
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp    { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes floatBlob { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(20px,-20px) scale(1.05); } }
  @keyframes pulse     { 0%,100% { opacity: 0.4; } 50% { opacity: 0.9; } }

  /* ── ROOT ── */
  .sp-root {
    min-height: 100vh;
    background: radial-gradient(ellipse at 20% 0%, #0d1f3c 0%, #060d1a 70%);
    font-family: 'DM Sans', sans-serif;
    color: #f1f5f9;
    position: relative;
    overflow-x: hidden;
  }

  /* ── BLOBS ── */
  .blob { position: fixed; border-radius: 50%; filter: blur(80px); pointer-events: none; z-index: 0; animation: floatBlob 8s ease-in-out infinite; }
  .blob-1 { width: 320px; height: 320px; background: #f9731618; top: -80px; left: -80px; }
  .blob-2 { width: 260px; height: 260px; background: #3b82f612; bottom: -60px; right: -60px; animation-delay: 3s; }
  .blob-3 { width: 180px; height: 180px; background: #f9731610; top: 40%; right: -40px; animation-delay: 5s; }

  /* ── LAYOUT ── */
  .sp-layout { display: flex; min-height: 100vh; position: relative; z-index: 1; }

  /* ── SIDEBAR ── */
  .sp-sidebar {
    display: none;
    width: 260px;
    background: linear-gradient(180deg, #0a1628 0%, #0d1f3c 100%);
    border-right: 1px solid #1e3a5f;
    flex-direction: column;
    flex-shrink: 0;
    position: sticky;
    top: 0;
    height: 100vh;
    overflow-y: auto;
  }
  @media (min-width: 1024px) { .sp-sidebar { display: flex; } }

  .sp-sidebar-logo {
    padding: 20px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    border-bottom: 1px solid #1e3a5f;
  }
  .sp-logo-icon {
    width: 36px; height: 36px;
    background: linear-gradient(135deg, #f97316, #ef4444);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    box-shadow: 0 4px 14px #f9731445;
    flex-shrink: 0;
  }
  .sp-logo-text { font-size: 17px; font-weight: 700; color: #f1f5f9; }

  .sp-sidebar-nav { flex: 1; padding: 16px 12px; overflow-y: auto; }

  /* ── NAV ITEMS ── */
  .nav-item {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
    color: #64748b;
    text-decoration: none;
    margin-bottom: 4px;
    transition: background 0.15s, color 0.15s;
  }
  .nav-item:hover { background: #1e3a5f40; color: #cbd5e1; }
  .nav-item-active {
    background: linear-gradient(135deg, #f9731618, #ef444412);
    color: #f97316;
    border: 1px solid #f9731430;
  }
  .nav-item-icon { flex-shrink: 0; font-size: 14px; }
  .nav-item-label { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .nav-badge {
    background: linear-gradient(135deg, #f97316, #ef4444);
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 99px;
    flex-shrink: 0;
  }

  /* ── SIDEBAR CTA ── */
  .sp-sidebar-cta { padding: 16px; border-top: 1px solid #1e3a5f; }
  .sp-cta-card {
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 16px;
    padding: 16px;
  }
  .sp-cta-emoji {
    width: 40px; height: 40px;
    background: #f9731615;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; margin-bottom: 10px;
  }
  .sp-cta-title { font-size: 13px; font-weight: 600; color: #f1f5f9; }
  .sp-cta-sub { font-size: 12px; color: #64748b; margin: 4px 0 12px; }
  .sp-cta-btn {
    width: 100%;
    background: linear-gradient(135deg, #f97316, #ef4444);
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 9px;
    font-size: 13px;
    font-weight: 700;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: box-shadow 0.15s;
  }
  .sp-cta-btn:hover { box-shadow: 0 4px 16px #f9731450; }

  /* ── MOBILE HEADER ── */
  .sp-mobile-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: linear-gradient(90deg, #0a1628, #0d1f3c);
    border-bottom: 1px solid #1e3a5f;
    position: sticky;
    top: 0;
    z-index: 50;
  }
  @media (min-width: 1024px) { .sp-mobile-header { display: none; } }

  .sp-mobile-logo { display: flex; align-items: center; gap: 10px; }
  .sp-mobile-actions { display: flex; align-items: center; gap: 10px; }
  .sp-mobile-avatar-btn {
    background: none; border: none; cursor: pointer; padding: 0;
    border-radius: 50%; overflow: hidden;
    border: 2px solid #1e3a5f;
  }
  .sp-avatar-sm { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; display: block; }
  .sp-hamburger {
    background: none; border: none; cursor: pointer;
    color: #94a3b8; font-size: 18px; padding: 4px;
    transition: color 0.15s;
  }
  .sp-hamburger:hover { color: #f97316; }

  /* ── MOBILE DRAWER ── */
  .sp-drawer-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.6);
    z-index: 40;
  }
  .sp-drawer {
    position: fixed; left: 0; top: 0; bottom: 0;
    width: 280px;
    background: linear-gradient(180deg, #0a1628, #0d1f3c);
    border-right: 1px solid #1e3a5f;
    z-index: 50;
    display: flex; flex-direction: column;
    box-shadow: 4px 0 32px #00000060;
  }
  .sp-drawer-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px;
    border-bottom: 1px solid #1e3a5f;
  }
  .sp-drawer-close {
    background: none; border: none; cursor: pointer;
    color: #64748b; font-size: 16px; padding: 4px;
    transition: color 0.15s;
  }
  .sp-drawer-close:hover { color: #ef4444; }

  .sp-drawer-user {
    display: flex; align-items: center; gap: 12px;
    padding: 14px 16px;
    background: #f9731610;
    border-bottom: 1px solid #1e3a5f;
  }
  .sp-drawer-avatar {
    width: 44px; height: 44px; border-radius: 50%;
    object-fit: cover; border: 2px solid #f9731440; flex-shrink: 0;
  }
  .sp-drawer-user-info { min-width: 0; }
  .sp-drawer-name { font-size: 14px; font-weight: 600; color: #f1f5f9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sp-drawer-email { font-size: 12px; color: #64748b; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .sp-drawer-nav { flex: 1; padding: 12px; overflow-y: auto; }
  .sp-drawer-footer { padding: 12px 16px; border-top: 1px solid #1e3a5f; }
  .sp-logout-btn {
    width: 100%;
    display: flex; align-items: center; gap: 10px;
    padding: 10px 12px; border-radius: 12px; border: none;
    background: #ef444415; color: #ef4444;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600;
    cursor: pointer; transition: background 0.15s;
  }
  .sp-logout-btn:hover { background: #ef444425; }

  /* ── MAIN ── */
  .sp-main {
    flex: 1; min-width: 0;
    display: flex; flex-direction: column;
    overflow: auto;
    animation: fadeUp 0.45s ease both;
  }

  /* ── DESKTOP HEADER ── */
  .sp-header {
    display: none;
    align-items: center; justify-content: space-between;
    padding: 12px 24px;
    background: linear-gradient(90deg, #0a1628, #0d1f3c);
    border-bottom: 1px solid #1e3a5f;
    position: sticky; top: 0; z-index: 30;
    gap: 16px;
  }
  @media (min-width: 1024px) { .sp-header { display: flex; } }

  .sp-back-btn {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, #1e3a5f, #0d2444);
    border: 1px solid #2e5080;
    color: #f1f5f9;
    padding: 9px 18px; border-radius: 12px;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 600;
    cursor: pointer;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .sp-back-btn:hover { border-color: #f97316; box-shadow: 0 0 0 1px #f9731440; }

  .sp-header-right { display: flex; align-items: center; gap: 10px; }

  .sp-notif-btn {
    position: relative;
    display: flex; align-items: center; justify-content: center;
    width: 38px; height: 38px; border-radius: 12px;
    background: #1e3a5f30; border: 1px solid #1e3a5f;
    color: #94a3b8;
    text-decoration: none;
    transition: background 0.15s, color 0.15s;
  }
  .sp-notif-btn:hover { background: #f9731618; color: #f97316; border-color: #f9731440; }
  .sp-notif-dot {
    position: absolute; top: 8px; right: 8px;
    width: 8px; height: 8px; border-radius: 50%;
    background: #f97316;
    border: 2px solid #0a1628;
  }

  .sp-profile-wrap { position: relative; }
  .sp-profile-btn {
    display: flex; align-items: center; gap: 8px;
    background: #1e3a5f30; border: 1px solid #1e3a5f;
    padding: 6px 10px 6px 6px; border-radius: 12px;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
  }
  .sp-profile-btn:hover { background: #1e3a5f60; border-color: #f9731440; }
  .sp-avatar-md {
    width: 32px; height: 32px; border-radius: 50%;
    object-fit: cover; border: 2px solid #1e3a5f; flex-shrink: 0;
  }
  .sp-profile-name {
    display: none;
    font-size: 13px; font-weight: 600; color: #f1f5f9;
    max-width: 120px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  @media (min-width: 768px) { .sp-profile-name { display: block; } }
  .sp-chevron { font-size: 11px; color: #64748b; transition: transform 0.2s; }
  .sp-chevron-up { transform: rotate(180deg); }

  /* Dropdown */
  .sp-dropdown {
    position: absolute; right: 0; top: calc(100% + 8px);
    width: 180px;
    background: #0d1f3c;
    border: 1px solid #1e3a5f;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 12px 32px #00000060;
    z-index: 50;
  }
  .sp-dropdown-item {
    width: 100%; display: flex; align-items: center; gap: 10px;
    padding: 12px 16px;
    background: none; border: none;
    font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500;
    color: #cbd5e1; cursor: pointer;
    transition: background 0.15s;
    text-align: left;
  }
  .sp-dropdown-item:hover { background: #1e3a5f50; }
  .sp-dropdown-item-danger { color: #ef4444; }
  .sp-dropdown-item-danger:hover { background: #ef444415; }
  .sp-dropdown-icon { color: #64748b; }
  .sp-dropdown-divider { height: 1px; background: #1e3a5f; }

  /* ── HERO ── */
  .sp-hero {
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 14px;
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 24px;
    padding: 24px 28px;
    margin: 24px 24px 0;
    position: relative; overflow: hidden;
  }
  .sp-hero::before {
    content: '';
    position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.025'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
  }
  @media (max-width: 767px) { .sp-hero { margin: 14px 14px 0; padding: 18px 16px; border-radius: 18px; } }

  .sp-hero-left { display: flex; align-items: center; gap: 16px; }
  .sp-hero-icon {
    width: 48px; height: 48px; border-radius: 14px;
    background: linear-gradient(135deg, #f97316, #ef4444);
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; flex-shrink: 0;
    box-shadow: 0 6px 18px #f9731445;
  }
  .sp-hero-title {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 800; color: #f1f5f9; line-height: 1.2;
  }
  @media (max-width: 767px) { .sp-hero-title { font-size: 18px; } }
  .sp-hero-sub { font-size: 13px; color: #64748b; margin-top: 3px; }

  .sp-hero-badge {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 7px 16px; border-radius: 99px;
    background: linear-gradient(135deg, #f9731618, #ef444412);
    border: 1px solid #f9731440;
    color: #f97316; font-size: 13px; font-weight: 600;
  }

  /* ── BODY ── */
  .sp-body {
    padding: 20px 24px 60px;
    display: flex; flex-direction: column; gap: 20px;
  }
  @media (max-width: 767px) { .sp-body { padding: 14px 14px 60px; gap: 14px; } }

  /* ── FOOTER CTA ── */
  .sp-footer-cta {
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 20px;
    padding: 22px 24px;
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: center;
    justify-content: space-between;
    position: relative; overflow: hidden;
  }
  .sp-footer-cta::before {
    content: '';
    position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
  }
  .sp-footer-cta-left { display: flex; align-items: center; gap: 16px; flex: 1; min-width: 0; }
  .sp-footer-emoji-wrap {
    width: 48px; height: 48px; border-radius: 50%;
    background: #f9731615;
    border: 1px solid #f9731430;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; flex-shrink: 0;
  }
  .sp-footer-emoji { line-height: 1; }
  .sp-footer-title { font-size: 14px; font-weight: 600; color: #f1f5f9; }
  .sp-footer-sub { font-size: 13px; color: #64748b; margin-top: 4px; }

  .sp-become-btn {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, #f97316, #ef4444);
    color: #fff; border: none; border-radius: 12px;
    padding: 11px 22px;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 700;
    cursor: pointer; white-space: nowrap; flex-shrink: 0;
    box-shadow: 0 4px 16px #f9731435;
    transition: box-shadow 0.15s, transform 0.15s;
  }
  .sp-become-btn:hover { box-shadow: 0 6px 22px #f9731455; transform: translateY(-1px); }
  @media (max-width: 640px) { .sp-become-btn { width: 100%; justify-content: center; } }
`;

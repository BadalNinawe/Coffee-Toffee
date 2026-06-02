import { useState } from "react";
import { FaPeopleGroup } from "react-icons/fa6";
import { FaArrowLeft, FaBars, FaTimes, FaCoffee } from "react-icons/fa";
import { Pin, BarChart3, MessageCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export default function LeftBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [railCollapsed, setRailCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const goTo = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  const navItems = [
    { path: "/updates", icon: <Pin size={17} />, label: "Updates" },
    { path: "/network", icon: <FaPeopleGroup size={17} />, label: "Network" },
    { path: "/analytics", icon: <BarChart3 size={17} />, label: "Analytics" },
    { path: "/messages", icon: <MessageCircle size={17} />, label: "Messages" },
    {
      path: "/supporter/notifications",
      icon: <MessageCircle size={17} />,
      label: "Notifications",
    },
  ];

  return (
    <>
      <style>{styles}</style>

      {/* ── Mobile top bar (≤767px) ── */}
      <div className="lb-mobile-bar">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            className="lb-icon-btn"
            onClick={() => navigate("/")}
            aria-label="Go back"
          >
            <FaArrowLeft size={16} />
          </button>
          <div className="lb-logo">
            <div className="lb-logo-icon">
              <FaCoffee size={14} />
            </div>
            <span>Coffee &amp; Toffee</span>
          </div>
        </div>
        <button
          className="lb-icon-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
        </button>
      </div>

      {/* ── Sidebar ── */}
      <aside
        className={`lb-aside ${mobileOpen ? "lb-open" : ""} ${railCollapsed ? "lb-rail" : ""}`}
      >
        {/* Desktop / laptop logo */}
        <div className="lb-desktop-logo">
          {!railCollapsed && (
            <>
              <div className="lb-logo-icon">
                <FaCoffee size={16} />
              </div>
              <span className="lb-logo-text">Coffee &amp; Toffee</span>
            </>
          )}
          {railCollapsed && (
            <div className="lb-logo-icon" style={{ margin: "0 auto" }}>
              <FaCoffee size={16} />
            </div>
          )}
        </div>

        {/* Rail toggle — laptop only */}
        <button
          className="lb-rail-toggle"
          onClick={() => setRailCollapsed(!railCollapsed)}
          aria-label={railCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {railCollapsed ? <FaBars size={13} /> : <FaArrowLeft size={13} />}
        </button>

        {/* Back button */}
        <button
          className="lb-back-btn"
          onClick={() => navigate("/")}
          aria-label="Back to home"
        >
          <FaArrowLeft size={13} />
          {!railCollapsed && <span>Back</span>}
        </button>

        <div className="lb-divider" />

        {/* Nav */}
        <nav className="lb-nav" aria-label="Sidebar navigation">
          {navItems.map((item) => (
            <SidebarItem
              key={item.path}
              icon={item.icon}
              text={item.label}
              active={location.pathname === item.path}
              collapsed={railCollapsed}
              onClick={() => goTo(item.path)}
            />
          ))}
        </nav>
      </aside>

      {/* Overlay — mobile & tablet only */}
      {mobileOpen && (
        <div
          className="lb-overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

function SidebarItem({ icon, text, active, collapsed, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`lb-nav-item ${active ? "lb-nav-active" : ""} ${collapsed ? "lb-nav-collapsed" : ""}`}
      title={collapsed ? text : undefined}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      aria-current={active ? "page" : undefined}
    >
      {active && <span className="lb-active-bar" />}
      <span className="lb-nav-icon">{icon}</span>
      {!collapsed && <span className="lb-nav-label">{text}</span>}
    </div>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

  /* ── MOBILE TOP BAR (≤767px) ── */
  .lb-mobile-bar {
    display: none;
    align-items: center;
    justify-content: space-between;
    padding: 12px 18px;
    background: rgba(6,13,26,0.95);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid #1e3a5f;
    position: sticky;
    top: 0;
    z-index: 60;
  }
  @media (max-width: 767px) {
    .lb-mobile-bar { display: flex; }
  }

  /* ── ASIDE BASE ── */
  .lb-aside {
    width: 240px;
    flex-shrink: 0;
    background: linear-gradient(180deg, #0d1f3c 0%, #0a1628 100%);
    border-right: 1px solid #1e3a5f;
    padding: 24px 14px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    position: relative;
    z-index: 50;
    transition: width 0.25s cubic-bezier(0.4,0,0.2,1);
  }

  /* ── MOBILE: slide-in drawer (≤767px) ── */
  @media (max-width: 767px) {
    .lb-aside {
      position: fixed;
      top: 0; left: 0;
      height: 100%;
      width: 260px;
      z-index: 55;
      transform: translateX(-100%);
      transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
      padding-top: 48px;
    }
    .lb-aside.lb-open { transform: translateX(0); }
    .lb-rail-toggle { display: none !important; }
  }

  /* ── TABLET: persistent narrow sidebar (768px–1023px) ── */
  @media (min-width: 768px) and (max-width: 1023px) {
    .lb-aside {
      width: 200px;
      padding: 20px 12px;
    }
    .lb-rail-toggle { display: none !important; }
    .lb-desktop-logo { margin-bottom: 16px; }
  }

  /* ── LAPTOP: collapsible rail (1024px–1279px) ── */
  @media (min-width: 1024px) and (max-width: 1279px) {
    .lb-aside {
      width: 220px;
      padding: 22px 12px;
    }
    .lb-aside.lb-rail {
      width: 64px;
      padding: 22px 8px;
    }
  }

  /* ── DESKTOP: full sidebar (≥1280px) ── */
  @media (min-width: 1280px) {
    .lb-aside {
      width: 248px;
      padding: 28px 16px;
    }
    .lb-rail-toggle { display: none !important; }
  }

  /* ── RAIL TOGGLE BUTTON ── */
  .lb-rail-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px; height: 30px;
    border-radius: 8px;
    border: 1px solid #1e3a5f;
    background: #0f1f38;
    color: #64748b;
    cursor: pointer;
    margin: 0 auto 4px;
    transition: border-color 0.2s, color 0.2s;
    flex-shrink: 0;
  }
  .lb-rail-toggle:hover { border-color: #f97316; color: #f97316; }

  /* ── LOGO ── */
  .lb-desktop-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 18px;
    padding: 0 6px;
    min-height: 34px;
  }
  @media (max-width: 767px) {
    .lb-desktop-logo { display: none; }
  }
  .lb-logo {
    display: flex; align-items: center; gap: 10px;
    font-family: 'Playfair Display', serif;
    font-size: 15px; font-weight: 800;
    color: #f1f5f9; letter-spacing: -0.01em;
    white-space: nowrap;
  }
  .lb-logo-text {
    font-family: 'Playfair Display', serif;
    font-size: 15px; font-weight: 800;
    color: #f1f5f9; letter-spacing: -0.01em;
    white-space: nowrap;
    overflow: hidden;
  }
  .lb-logo-icon {
    width: 32px; height: 32px; border-radius: 10px;
    background: linear-gradient(135deg, #f97316, #ef4444);
    display: flex; align-items: center; justify-content: center;
    color: #fff; flex-shrink: 0;
    box-shadow: 0 4px 12px #f9731440;
  }

  /* ── BACK BUTTON ── */
  .lb-back-btn {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    height: 40px; padding: 0 14px;
    border-radius: 12px;
    border: 1px solid #1e3a5f;
    background: #0f1f38;
    color: #94a3b8;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 600;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
  }
  .lb-back-btn:hover { border-color: #f97316; color: #f97316; }

  /* Rail: icon-only back button */
  .lb-rail .lb-back-btn {
    padding: 0;
    width: 40px;
    height: 40px;
    margin: 0 auto;
  }

  /* ── DIVIDER ── */
  .lb-divider { height: 1px; background: #1e3a5f; margin: 4px 0 6px; }

  /* ── ICON BTN (mobile bar) ── */
  .lb-icon-btn {
    width: 38px; height: 38px; border-radius: 10px;
    border: 1px solid #1e3a5f; background: #0f1f38;
    color: #94a3b8; display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: border-color 0.2s, color 0.2s;
  }
  .lb-icon-btn:hover { border-color: #f97316; color: #f97316; }

  /* ── NAV ── */
  .lb-nav { display: flex; flex-direction: column; gap: 3px; }

  .lb-nav-item {
    position: relative;
    display: flex; align-items: center; gap: 12px;
    padding: 11px 14px;
    border-radius: 12px;
    cursor: pointer;
    color: #64748b;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px; font-weight: 500;
    transition: background 0.15s, color 0.15s, padding-left 0.15s;
    border: 1px solid transparent;
    white-space: nowrap;
    overflow: hidden;
    outline: none;
  }
  .lb-nav-item:hover {
    background: #1e3a5f30;
    color: #f1f5f9;
    border-color: #1e3a5f;
    padding-left: 18px;
  }
  .lb-nav-item:focus-visible {
    border-color: #f97316;
    color: #f1f5f9;
  }
  .lb-nav-active {
    background: linear-gradient(135deg, #f9731618, #ef444412) !important;
    border-color: #f9731640 !important;
    color: #f97316 !important;
    font-weight: 600 !important;
    padding-left: 18px !important;
  }

  /* Rail: centered icon-only nav items */
  .lb-nav-collapsed {
    justify-content: center;
    padding: 11px 0 !important;
    gap: 0;
  }
  .lb-nav-collapsed:hover { padding-left: 0 !important; }
  .lb-nav-collapsed.lb-nav-active { padding-left: 0 !important; }

  .lb-active-bar {
    position: absolute; left: 0; top: 50%;
    transform: translateY(-50%);
    width: 3px; height: 22px;
    background: linear-gradient(180deg, #f97316, #ef4444);
    border-radius: 0 4px 4px 0;
  }
  .lb-nav-icon { flex-shrink: 0; }
  .lb-nav-label { flex: 1; overflow: hidden; text-overflow: ellipsis; }

  /* ── OVERLAY ── */
  .lb-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.55);
    backdrop-filter: blur(4px);
    z-index: 54;
  }
  @media (min-width: 768px) { .lb-overlay { display: none; } }
`;

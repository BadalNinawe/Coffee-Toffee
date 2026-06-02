import { toast } from "react-toastify";
import React, { useState } from "react";
import axios from "axios";
import { FaCoffee } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [id, setId] = useState(null);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email: formData.email, password: formData.password },
        { withCredentials: true },
      );
      const userId = res.data?.user?._id;
      setId(userId);
      localStorage.setItem("token", res.data?.tkn);
      localStorage.setItem("user", JSON.stringify(res.data?.user));
      toast.success("Login Successful");
      if (res.data?.user?.role === "creator") navigate("/");
      else navigate("/adminpanel");
    } catch (error) {
      console.error(error);
      toast.error("Invalid Credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes fadeUp   { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
        @keyframes shimmer  { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:0.5} }
        @keyframes floatBlob{ 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-20px) scale(1.05)} }

        .login-root {
          min-height: 100vh;
          background: radial-gradient(ellipse at 20% 0%, #0d1f3c 0%, #060d1a 70%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* decorative blobs */
        .blob {
          position: fixed;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
          animation: floatBlob 8s ease-in-out infinite;
        }
        .blob-1 { width:320px; height:320px; background:#f9731620; top:-80px; left:-80px; }
        .blob-2 { width:260px; height:260px; background:#3b82f615; bottom:-60px; right:-60px; animation-delay:3s; }

        .login-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 1080px;
          display: grid;
          grid-template-columns: 1fr;
          border-radius: 28px;
          overflow: hidden;
          border: 1px solid #1e3a5f;
          box-shadow: 0 32px 80px #000a;
          animation: fadeUp 0.55s ease both;
        }

        @media(min-width: 900px) {
          .login-card { grid-template-columns: 1fr 1fr; }
        }

        /* ── LEFT panel ── */
        .left-panel {
          background: linear-gradient(145deg, #0d1f3c 0%, #111f3b 60%, #0f2a4a 100%);
          border-right: 1px solid #1e3a5f;
          padding: 48px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .left-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }
        .logo-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 36px;
          animation: fadeUp 0.5s ease 0.1s both;
        }
        .logo-icon {
          width: 52px; height: 52px;
          border-radius: 16px;
          background: linear-gradient(135deg, #f97316, #ef4444);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; color: #fff;
          box-shadow: 0 8px 24px #f9731640;
        }
        .logo-text {
          font-family: 'Playfair Display', serif;
          font-size: clamp(20px, 2.5vw, 26px);
          font-weight: 800;
          color: #f1f5f9;
          letter-spacing: -0.02em;
        }
        .hero-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(28px, 3.5vw, 42px);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.03em;
          background: linear-gradient(135deg, #f1f5f9 30%, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 18px;
          animation: fadeUp 0.5s ease 0.18s both;
        }
        .hero-sub {
          color: #64748b;
          font-size: clamp(14px, 1.8vw, 16px);
          line-height: 1.75;
          margin-bottom: 36px;
          animation: fadeUp 0.5s ease 0.25s both;
        }
        .features { display: flex; flex-direction: column; gap: 14px; }
        .feature-item {
          display: flex; align-items: center; gap: 14px;
          animation: fadeUp 0.5s ease both;
        }
        .feature-dot {
          width: 36px; height: 36px; flex-shrink: 0;
          border-radius: 10px;
          background: linear-gradient(135deg, #f9731622, #ef444415);
          border: 1px solid #f9731630;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px;
        }
        .feature-text { color: #94a3b8; font-size: 14px; font-weight: 500; }

        /* ── RIGHT panel ── */
        .right-panel {
          background: linear-gradient(135deg, #0f172a 0%, #1a2540 100%);
          padding: 48px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .form-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(26px, 3vw, 36px);
          font-weight: 800;
          color: #f1f5f9;
          letter-spacing: -0.03em;
          margin-bottom: 8px;
          animation: fadeUp 0.5s ease 0.1s both;
        }
        .form-sub {
          color: #475569;
          font-size: 15px;
          margin-bottom: 36px;
          animation: fadeUp 0.5s ease 0.16s both;
        }
        .field-wrap { margin-bottom: 20px; animation: fadeUp 0.5s ease both; }
        .field-label {
          display: block;
          color: #94a3b8;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .field-input {
          width: 100%;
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
        .field-input::placeholder { color: #334155; }
        .field-input:focus {
          border-color: #f97316;
          box-shadow: 0 0 0 3px #f9731618;
        }
        .submit-btn {
          width: 100%;
          height: 52px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          font-size: 16px;
          font-weight: 700;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.02em;
          margin-top: 8px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #f97316, #ef4444);
          color: #fff;
          box-shadow: 0 8px 24px #f9731640;
          transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
          animation: fadeUp 0.5s ease 0.35s both;
        }
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 14px 36px #f9731650;
        }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        /* loading shimmer on button */
        .submit-btn.loading::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent 0%, #ffffff25 50%, transparent 100%);
          background-size: 200% 100%;
          animation: shimmer 1.2s infinite;
        }

        .signup-row {
          text-align: center;
          margin-top: 24px;
          color: #475569;
          font-size: 14px;
          animation: fadeUp 0.5s ease 0.4s both;
        }
        .signup-link {
          color: #f97316;
          font-weight: 700;
          text-decoration: none;
          margin-left: 6px;
          transition: color 0.2s;
        }
        .signup-link:hover { color: #fb923c; }

        /* divider */
        .divider {
          display: flex; align-items: center; gap: 12px;
          margin: 24px 0;
          animation: fadeUp 0.5s ease 0.3s both;
        }
        .divider-line { flex: 1; height: 1px; background: #1e3a5f; }
        .divider-text { color: #334155; font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }

        @media(max-width: 520px) {
          .left-panel, .right-panel { padding: 36px 24px; }
        }
      `}</style>

      <div className="login-root">
        {/* Background blobs */}
        <div className="blob blob-1" />
        <div className="blob blob-2" />

        <div className="login-card">
          {/* ── LEFT PANEL ── */}
          <div className="left-panel">
            <div className="logo-row">
              <div className="logo-icon">
                <FaCoffee />
              </div>
              <span className="logo-text">Coffee &amp; Toffee</span>
            </div>

            <h1 className="hero-headline">
              Support creators you genuinely admire ❤️
            </h1>

            <p className="hero-sub">
              Join a warm creator community where supporters help creators grow,
              build and continue their creative journey.
            </p>

            <div className="features">
              {[
                { emoji: "☕", text: "Support creators with one click" },
                { emoji: "🤝", text: "Join exclusive supporter communities" },
                { emoji: "📈", text: "Track creator milestones & updates" },
                { emoji: "🏅", text: "Unlock badges and appreciation cards" },
              ].map((f, i) => (
                <div
                  className="feature-item"
                  key={i}
                  style={{ animationDelay: `${0.28 + i * 0.07}s` }}
                >
                  <div className="feature-dot">{f.emoji}</div>
                  <span className="feature-text">{f.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="right-panel">
            <h2 className="form-headline">Welcome Back 👋</h2>
            <p className="form-sub">
              Login to continue supporting your favorite creators.
            </p>

            <form onSubmit={handleLogin}>
              <div className="field-wrap" style={{ animationDelay: "0.2s" }}>
                <label className="field-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="field-input"
                  required
                />
              </div>

              <div className="field-wrap" style={{ animationDelay: "0.27s" }}>
                <label className="field-label">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="field-input"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`submit-btn ${loading ? "loading" : ""}`}
              >
                {loading ? "Logging in…" : "Login →"}
              </button>
            </form>

            <div className="divider">
              <div className="divider-line" />
              <span className="divider-text">New here?</span>
              <div className="divider-line" />
            </div>

            <p className="signup-row">
              Don't have an account?
              <Link to="/signup" className="signup-link">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;

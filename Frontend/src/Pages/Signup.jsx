
import React, { useState } from "react";
import axios from "axios";
import { FaCoffee } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword)
      return alert("Passwords do not match");

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          fullName: formData.fullName,
          username: formData.username,
          email: formData.email,
          password: formData.password,
          role: "creator",
        },
        { withCredentials: true }
      );
      alert(res.data.message);
      navigate("/login");
      setFormData({ fullName: "", username: "", email: "", password: "", confirmPassword: "" });
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes fadeUp  { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes floatBlob { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-20px) scale(1.05)} }

        .su-root {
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
        .blob {
          position: fixed; border-radius: 50%;
          filter: blur(80px); pointer-events: none; z-index: 0;
          animation: floatBlob 8s ease-in-out infinite;
        }
        .blob-1 { width:320px; height:320px; background:#f9731620; top:-80px; left:-80px; }
        .blob-2 { width:260px; height:260px; background:#3b82f615; bottom:-60px; right:-60px; animation-delay:3s; }

        .su-card {
          position: relative; z-index: 1;
          width: 100%; max-width: 1080px;
          display: grid; grid-template-columns: 1fr;
          border-radius: 28px; overflow: hidden;
          border: 1px solid #1e3a5f;
          box-shadow: 0 32px 80px #000a;
          animation: fadeUp 0.55s ease both;
        }
        @media(min-width: 900px) { .su-card { grid-template-columns: 1fr 1fr; } }

        /* ── LEFT ── */
        .su-left {
          background: linear-gradient(145deg, #0d1f3c 0%, #111f3b 60%, #0f2a4a 100%);
          border-right: 1px solid #1e3a5f;
          padding: 48px 40px;
          display: flex; flex-direction: column; justify-content: center;
          position: relative; overflow: hidden;
        }
        .su-left::before {
          content: '';
          position: absolute; inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }
        .su-logo-row {
          display: flex; align-items: center; gap: 14px;
          margin-bottom: 36px; animation: fadeUp 0.5s ease 0.1s both;
        }
        .su-logo-icon {
          width: 52px; height: 52px; border-radius: 16px;
          background: linear-gradient(135deg, #f97316, #ef4444);
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; color: #fff;
          box-shadow: 0 8px 24px #f9731640;
        }
        .su-logo-text {
          font-family: 'Playfair Display', serif;
          font-size: clamp(20px, 2.5vw, 26px);
          font-weight: 800; color: #f1f5f9; letter-spacing: -0.02em;
        }
        .su-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(26px, 3.2vw, 40px);
          font-weight: 800; line-height: 1.18; letter-spacing: -0.03em;
          background: linear-gradient(135deg, #f1f5f9 30%, #94a3b8);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          margin-bottom: 18px; animation: fadeUp 0.5s ease 0.18s both;
        }
        .su-sub {
          color: #64748b; font-size: clamp(14px, 1.6vw, 16px);
          line-height: 1.75; margin-bottom: 36px;
          animation: fadeUp 0.5s ease 0.25s both;
        }
        .su-features { display: flex; flex-direction: column; gap: 14px; }
        .su-feature-item {
          display: flex; align-items: center; gap: 14px;
          animation: fadeUp 0.5s ease both;
        }
        .su-feature-dot {
          width: 36px; height: 36px; flex-shrink: 0; border-radius: 10px;
          background: linear-gradient(135deg, #f9731622, #ef444415);
          border: 1px solid #f9731630;
          display: flex; align-items: center; justify-content: center; font-size: 16px;
        }
        .su-feature-text { color: #94a3b8; font-size: 14px; font-weight: 500; }

        /* ── RIGHT ── */
        .su-right {
          background: linear-gradient(135deg, #0f172a 0%, #1a2540 100%);
          padding: 40px 40px;
          display: flex; flex-direction: column; justify-content: center;
          overflow-y: auto;
        }
        .su-form-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 800; color: #f1f5f9; letter-spacing: -0.03em;
          margin-bottom: 6px; animation: fadeUp 0.5s ease 0.1s both;
        }
        .su-form-sub {
          color: #475569; font-size: 15px;
          margin-bottom: 28px; animation: fadeUp 0.5s ease 0.16s both;
        }
        .su-fields-grid {
          display: grid; grid-template-columns: 1fr; gap: 16px;
        }
        @media(min-width: 500px) and (max-width: 899px) {
          .su-fields-grid { grid-template-columns: 1fr 1fr; }
        }
        .su-field-wrap { animation: fadeUp 0.5s ease both; }
        .su-label {
          display: block; color: #94a3b8; font-size: 12px;
          font-weight: 600; letter-spacing: 0.07em;
          text-transform: uppercase; margin-bottom: 7px;
        }
        .su-input {
          width: 100%; height: 48px; border-radius: 13px;
          border: 1px solid #1e3a5f; background: #0f1f38;
          color: #f1f5f9; font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          padding: 0 16px; outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .su-input::placeholder { color: #334155; }
        .su-input:focus {
          border-color: #f97316;
          box-shadow: 0 0 0 3px #f9731618;
        }
        /* full-width fields */
        .su-full { grid-column: 1 / -1; }

        .su-btn {
          width: 100%; height: 50px; border-radius: 14px;
          border: none; cursor: pointer;
          font-size: 15px; font-weight: 700;
          font-family: 'DM Sans', sans-serif;
          letter-spacing: 0.02em;
          margin-top: 6px; position: relative; overflow: hidden;
          background: linear-gradient(135deg, #f97316, #ef4444);
          color: #fff; box-shadow: 0 8px 24px #f9731440;
          transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
          animation: fadeUp 0.5s ease 0.38s both;
        }
        .su-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 14px 36px #f9731450;
        }
        .su-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .su-btn.loading::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(90deg, transparent 0%, #ffffff25 50%, transparent 100%);
          background-size: 200% 100%; animation: shimmer 1.2s infinite;
        }
        .su-divider {
          display: flex; align-items: center; gap: 12px;
          margin: 20px 0; animation: fadeUp 0.5s ease 0.42s both;
        }
        .su-divider-line { flex: 1; height: 1px; background: #1e3a5f; }
        .su-divider-text { color: #334155; font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
        .su-signin-row {
          text-align: center; color: #475569; font-size: 14px;
          animation: fadeUp 0.5s ease 0.46s both;
        }
        .su-signin-link {
          color: #f97316; font-weight: 700; text-decoration: none;
          margin-left: 6px; transition: color 0.2s;
        }
        .su-signin-link:hover { color: #fb923c; }

        @media(max-width: 520px) {
          .su-left, .su-right { padding: 32px 20px; }
        }
      `}</style>

      <div className="su-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />

        <div className="su-card">

          {/* ── LEFT PANEL ── */}
          <div className="su-left">
            <div className="su-logo-row">
              <div className="su-logo-icon"><FaCoffee /></div>
              <span className="su-logo-text">Coffee &amp; Toffee</span>
            </div>

            <h1 className="su-headline">
              Start your creator journey today 🚀
            </h1>

            <p className="su-sub">
              Build your creator community, receive support from your audience and
              grow independently with Coffee &amp; Toffee.
            </p>

            <div className="su-features">
              {[
                { emoji: "🎨", text: "Create your own support page" },
                { emoji: "💸", text: "Receive tips & memberships" },
                { emoji: "📣", text: "Post creator updates & milestones" },
                { emoji: "🤝", text: "Build your supporter community" },
              ].map((f, i) => (
                <div className="su-feature-item" key={i} style={{ animationDelay: `${0.28 + i * 0.07}s` }}>
                  <div className="su-feature-dot">{f.emoji}</div>
                  <span className="su-feature-text">{f.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="su-right">
            <h2 className="su-form-headline">Create Account ✨</h2>
            <p className="su-form-sub">Join Coffee &amp; Toffee and start connecting with supporters.</p>

            <form onSubmit={handleSignup}>
              <div className="su-fields-grid">

                {/* Full Name */}
                <div className="su-field-wrap" style={{ animationDelay: "0.2s" }}>
                  <label className="su-label">Full Name</label>
                  <input
                    type="text" name="fullName" value={formData.fullName}
                    onChange={handleChange} placeholder="John Doe"
                    className="su-input" required
                  />
                </div>

                {/* Username */}
                <div className="su-field-wrap" style={{ animationDelay: "0.24s" }}>
                  <label className="su-label">Username</label>
                  <input
                    type="text" name="username" value={formData.username}
                    onChange={handleChange} placeholder="@badaldev"
                    className="su-input" required
                  />
                </div>

                {/* Email — full width */}
                <div className="su-field-wrap su-full" style={{ animationDelay: "0.28s" }}>
                  <label className="su-label">Email Address</label>
                  <input
                    type="email" name="email" value={formData.email}
                    onChange={handleChange} placeholder="you@example.com"
                    className="su-input" required
                  />
                </div>

                {/* Password */}
                <div className="su-field-wrap" style={{ animationDelay: "0.32s" }}>
                  <label className="su-label">Password</label>
                  <input
                    type="password" name="password" value={formData.password}
                    onChange={handleChange} placeholder="••••••••"
                    className="su-input" required
                  />
                </div>

                {/* Confirm Password */}
                <div className="su-field-wrap" style={{ animationDelay: "0.36s" }}>
                  <label className="su-label">Confirm Password</label>
                  <input
                    type="password" name="confirmPassword" value={formData.confirmPassword}
                    onChange={handleChange} placeholder="••••••••"
                    className="su-input" required
                  />
                </div>

                {/* Submit — full width */}
                <div className="su-full">
                  <button
                    type="submit" disabled={loading}
                    className={`su-btn ${loading ? "loading" : ""}`}
                  >
                    {loading ? "Creating Account…" : "Create Account →"}
                  </button>
                </div>
              </div>
            </form>

            <div className="su-divider">
              <div className="su-divider-line" />
              <span className="su-divider-text">Already a member?</span>
              <div className="su-divider-line" />
            </div>

            <p className="su-signin-row">
              Already have an account?
              <Link to="/login" className="su-signin-link">Login</Link>
            </p>
          </div>

        </div>
      </div>
    </>
  );
};

export default SignupPage;

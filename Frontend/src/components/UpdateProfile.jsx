import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaCoffee, FaArrowLeft } from "react-icons/fa";

function UpdateProfile() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    username: "",
    bio: "",
    theme: "light",
    socialLinks: {
      github: "",
      youtube: "",
      twitter: "",
      instagram: "",
      linkedin: "",
      website: "",
    },
    badges: [],
    achievements: [],
  });

  const [files, setFiles] = useState({ profilePic: null, coverImage: null });
  const [previews, setPreviews] = useState({
    profilePic: null,
    coverImage: null,
  });
  const [badgeInput, setBadgeInput] = useState("");
  const [achievementInput, setAchievementInput] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/auth/getUserById/${userId}`,
          { withCredentials: true },
        );
        const user = data.user;
        setForm({
          username: user.username || "",
          bio: user.bio || "",
          theme: user.theme || "light",
          socialLinks: {
            github: user.socialLinks?.github || "",
            youtube: user.socialLinks?.youtube || "",
            twitter: user.socialLinks?.twitter || "",
            instagram: user.socialLinks?.instagram || "",
            linkedin: user.socialLinks?.linkedin || "",
            website: user.socialLinks?.website || "",
          },
          badges: user.badges || [],
          achievements: user.achievements || [],
        });
      } catch (err) {
        setError("Failed to load profile. Please refresh.");
        console.error(err.message);
      }
    };
    fetchUser();
  }, [userId]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSocialChange = (e) =>
    setForm({
      ...form,
      socialLinks: { ...form.socialLinks, [e.target.name]: e.target.value },
    });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFiles({ ...files, [e.target.name]: file });
    setPreviews({ ...previews, [e.target.name]: URL.createObjectURL(file) });
  };

  const addBadge = () => {
    if (!badgeInput.trim()) return;
    setForm({ ...form, badges: [...form.badges, { name: badgeInput.trim() }] });
    setBadgeInput("");
  };

  const handleBadgeKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addBadge();
    }
  };
  const removeBadge = (index) => {
    const u = [...form.badges];
    u.splice(index, 1);
    setForm({ ...form, badges: u });
  };

  const addAchievement = () => {
    if (!achievementInput.title.trim()) return;
    setForm({
      ...form,
      achievements: [...form.achievements, achievementInput],
    });
    setAchievementInput({ title: "", description: "" });
  };
  const removeAchievement = (index) => {
    const u = [...form.achievements];
    u.splice(index, 1);
    setForm({ ...form, achievements: u });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      const formData = new FormData();
      formData.append("username", form.username);
      formData.append("bio", form.bio);
      formData.append("theme", form.theme);
      Object.keys(form.socialLinks).forEach((key) =>
        formData.append(`socialLinks[${key}]`, form.socialLinks[key] || ""),
      );
      formData.append("badges", JSON.stringify(form.badges));
      formData.append("achievements", JSON.stringify(form.achievements));
      if (files.profilePic) formData.append("profilePic", files.profilePic);
      if (files.coverImage) formData.append("coverImage", files.coverImage);
      await axios.put(
        `http://localhost:5000/api/auth/update/${userId}`,
        formData,
        { withCredentials: true },
      );
      setSuccess(true);
      setTimeout(() => navigate(`/profile/${userId}`), 1500);
    } catch (err) {
      setError(
        err?.response?.data?.message || "Update failed. Please try again.",
      );
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="up-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        {/* NAVBAR */}
        <nav className="up-nav">
          <div className="nav-logo">
            <div className="nav-logo-icon">
              <FaCoffee />
            </div>
            Coffee &amp; Toffee
          </div>
          <button
            type="button"
            className="back-btn"
            onClick={() => navigate(`/profile/${userId}`)}
          >
            <FaArrowLeft size={13} /> Back to Profile
          </button>
        </nav>

        <div className="up-content">
          <form onSubmit={handleSubmit}>
            {/* HEADER */}
            <div
              className="section-card"
              style={{ marginBottom: 24, animation: "fadeUp 0.5s ease both" }}
            >
              <h2 className="page-title">Update Profile ⚙️</h2>
              <p className="page-sub">
                Manage your profile, badges and achievements
              </p>
            </div>

            {/* BANNERS */}
            {success && (
              <div
                className="banner success-banner"
                style={{ animation: "fadeUp 0.3s ease both" }}
              >
                ✅ Profile updated successfully! Redirecting...
              </div>
            )}
            {error && (
              <div
                className="banner error-banner"
                style={{ animation: "fadeUp 0.3s ease both" }}
              >
                ⚠️ {error}
              </div>
            )}

            {/* BASIC INFO */}
            <div className="section-card" style={{ animationDelay: "0.06s" }}>
              <div className="section-title">Basic Info</div>

              <div className="field-wrap">
                <label className="field-label">Username</label>
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  required
                  className="field-input"
                />
              </div>

              <div className="field-wrap">
                <label className="field-label">Bio</label>
                <textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  placeholder="Tell something about yourself..."
                  rows={4}
                  className="field-input field-textarea"
                />
              </div>

              <div className="field-wrap">
                <label className="field-label">Theme</label>
                <select
                  name="theme"
                  value={form.theme}
                  onChange={handleChange}
                  className="field-input field-select"
                >
                  <option value="light">☀️ Light</option>
                  <option value="dark">🌙 Dark</option>
                </select>
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <div className="section-card" style={{ animationDelay: "0.12s" }}>
              <div className="section-title">Social Links 🔗</div>
              <div className="social-grid">
                {Object.keys(form.socialLinks).map((key) => (
                  <div
                    key={key}
                    className="field-wrap"
                    style={{ marginBottom: 0 }}
                  >
                    <label className="field-label">
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </label>
                    <input
                      name={key}
                      value={form.socialLinks[key]}
                      onChange={handleSocialChange}
                      placeholder={`https://${key}.com/yourprofile`}
                      className="field-input"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* BADGES */}
            <div className="section-card" style={{ animationDelay: "0.18s" }}>
              <div className="section-title">Badges 🏆</div>
              <div className="add-row">
                <input
                  value={badgeInput}
                  onChange={(e) => setBadgeInput(e.target.value)}
                  onKeyDown={handleBadgeKeyDown}
                  className="field-input"
                  placeholder="Type a badge name and press Enter or Add"
                />
                <button type="button" onClick={addBadge} className="add-btn">
                  Add
                </button>
              </div>
              <div className="badges-wrap">
                {form.badges.length === 0 && (
                  <p className="empty-text">No badges added yet.</p>
                )}
                {form.badges.map((b, i) => (
                  <span key={i} className="badge-pill">
                    {b.name}
                    <button
                      type="button"
                      onClick={() => removeBadge(i)}
                      className="pill-remove"
                      aria-label={`Remove ${b.name}`}
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* ACHIEVEMENTS */}
            <div className="section-card" style={{ animationDelay: "0.22s" }}>
              <div className="section-title">Achievements 🎯</div>
              <div className="achieve-grid">
                <input
                  value={achievementInput.title}
                  onChange={(e) =>
                    setAchievementInput({
                      ...achievementInput,
                      title: e.target.value,
                    })
                  }
                  placeholder="Achievement title"
                  className="field-input"
                />
                <input
                  value={achievementInput.description}
                  onChange={(e) =>
                    setAchievementInput({
                      ...achievementInput,
                      description: e.target.value,
                    })
                  }
                  placeholder="Short description"
                  className="field-input"
                />
              </div>
              <button
                type="button"
                onClick={addAchievement}
                className="add-btn"
                style={{ marginTop: 12 }}
              >
                Add Achievement
              </button>
              <div
                style={{
                  marginTop: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {form.achievements.length === 0 && (
                  <p className="empty-text">No achievements added yet.</p>
                )}
                {form.achievements.map((a, i) => (
                  <div key={i} className="achieve-item">
                    <div>
                      <p className="achieve-title">{a.title}</p>
                      <p className="achieve-desc">{a.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAchievement(i)}
                      className="remove-btn"
                      aria-label={`Remove ${a.title}`}
                    >
                      ✕ Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* IMAGES */}
            <div className="section-card" style={{ animationDelay: "0.28s" }}>
              <div className="section-title">Profile Images</div>

              <div className="field-wrap">
                <label className="field-label">Profile Picture</label>
                {previews.profilePic && (
                  <img
                    src={previews.profilePic}
                    alt="Profile preview"
                    className="preview-avatar"
                  />
                )}
                <label className="file-label">
                  <input
                    type="file"
                    name="profilePic"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                  <span className="file-btn">Choose Photo</span>
                  <span className="file-hint">
                    {files.profilePic
                      ? files.profilePic.name
                      : "No file chosen"}
                  </span>
                </label>
              </div>

              <div className="field-wrap" style={{ marginBottom: 0 }}>
                <label className="field-label">Cover Image</label>
                {previews.coverImage && (
                  <img
                    src={previews.coverImage}
                    alt="Cover preview"
                    className="preview-cover"
                  />
                )}
                <label className="file-label">
                  <input
                    type="file"
                    name="coverImage"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                  <span className="file-btn">Choose Cover</span>
                  <span className="file-hint">
                    {files.coverImage
                      ? files.coverImage.name
                      : "No file chosen"}
                  </span>
                </label>
              </div>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className={`submit-btn ${loading ? "loading" : ""}`}
              style={{ animation: "fadeUp 0.5s ease 0.34s both" }}
            >
              {loading ? "Updating..." : "Update Profile 🚀"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp    { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
  @keyframes floatBlob { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-20px) scale(1.05)} }
  @keyframes shimmer   { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
  @keyframes pulse     { 0%,100%{opacity:1} 50%{opacity:.4} }

  .up-root {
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
  .up-nav {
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
  .up-content {
    position: relative; z-index: 1;
    max-width: 860px; margin: 0 auto;
    padding: 40px 24px 80px;
  }

  /* PAGE HEADER */
  .page-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(24px,3vw,34px); font-weight: 800;
    letter-spacing: -0.03em;
    background: linear-gradient(135deg,#f1f5f9 30%,#94a3b8);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    margin-bottom: 6px;
  }
  .page-sub { color: #475569; font-size: 14px; }

  /* SECTION CARD */
  .section-card {
    background: linear-gradient(145deg,#0d1f3c,#111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 24px; padding: 28px 28px;
    margin-bottom: 20px;
    position: relative; overflow: hidden;
    animation: fadeUp 0.5s ease both;
  }
  .section-card::before {
    content:''; position:absolute; inset:0;
    background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.025'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  .section-title {
    font-family: 'Playfair Display',serif;
    font-size: 18px; font-weight: 700;
    color: #f1f5f9; margin-bottom: 20px;
  }

  /* BANNERS */
  .banner {
    border-radius: 14px; padding: 14px 18px;
    font-size: 14px; font-weight: 600;
    margin-bottom: 20px;
  }
  .success-banner { background: #22c55e18; border: 1px solid #22c55e40; color: #22c55e; }
  .error-banner   { background: #ef444418; border: 1px solid #ef444440; color: #ef4444; }

  /* FIELDS */
  .field-wrap { margin-bottom: 18px; }
  .field-label {
    display: block; color: #94a3b8;
    font-size: 12px; font-weight: 600;
    letter-spacing: 0.07em; text-transform: uppercase;
    margin-bottom: 8px;
  }
  .field-input {
    width: 100%;
    min-height: 52px;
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
  .field-input:focus { border-color: #f97316; box-shadow: 0 0 0 3px #f9731618; }
  .field-textarea { padding: 14px 18px; min-height: 110px; resize: none; line-height: 1.7; }
  .field-select { appearance: none; cursor: pointer; padding: 0 18px; }

  /* SOCIAL GRID */
  .social-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  @media(max-width:600px) { .social-grid { grid-template-columns: 1fr; } }

  /* ADD ROW */
  .add-row { display: flex; gap: 12px; }
  @media(max-width:520px) { .add-row { flex-direction: column; } }
  .add-btn {
    height: 52px; padding: 0 24px;
    border-radius: 14px; border: none;
    background: linear-gradient(135deg,#f97316,#ef4444);
    color: #fff; font-family: 'DM Sans',sans-serif;
    font-size: 14px; font-weight: 700; cursor: pointer;
    white-space: nowrap;
    box-shadow: 0 6px 18px #f9731440;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .add-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 24px #f9731450; }

  /* BADGES */
  .badges-wrap { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
  .badge-pill {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 14px; border-radius: 99px;
    background: linear-gradient(135deg,#f9731622,#ef444415);
    border: 1px solid #f9731630; color: #f97316;
    font-size: 13px; font-weight: 600;
  }
  .pill-remove {
    background: none; border: none; cursor: pointer;
    color: #f9731680; font-size: 12px; font-weight: 700;
    transition: color 0.2s; line-height: 1;
  }
  .pill-remove:hover { color: #f97316; }
  .empty-text { color: #334155; font-size: 13px; }

  /* ACHIEVEMENTS */
  .achieve-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  @media(max-width:520px) { .achieve-grid { grid-template-columns: 1fr; } }
  .achieve-item {
    background: #0f1f38; border: 1px solid #1e3a5f;
    border-radius: 14px; padding: 14px 16px;
    display: flex; align-items: flex-start;
    justify-content: space-between; gap: 12px;
    transition: border-color 0.2s;
  }
  .achieve-item:hover { border-color: #f9731650; }
  .achieve-title { font-weight: 700; font-size: 14px; color: #f1f5f9; margin-bottom: 4px; }
  .achieve-desc { font-size: 13px; color: #64748b; line-height: 1.6; }
  .remove-btn {
    background: none; border: none; cursor: pointer;
    color: #ef444480; font-size: 12px; font-weight: 700;
    white-space: nowrap; flex-shrink: 0;
    transition: color 0.2s; font-family: 'DM Sans',sans-serif;
  }
  .remove-btn:hover { color: #ef4444; }

  /* FILE UPLOAD */
  .file-label { display: flex; align-items: center; gap: 14px; cursor: pointer; }
  .file-btn {
    display: inline-flex; align-items: center;
    height: 44px; padding: 0 20px; border-radius: 12px;
    border: 1px solid #1e3a5f; background: #0f1f38;
    color: #94a3b8; font-size: 13px; font-weight: 600;
    transition: border-color 0.2s, color 0.2s; white-space: nowrap;
  }
  .file-label:hover .file-btn { border-color: #f97316; color: #f97316; }
  .file-hint { color: #475569; font-size: 13px; }
  .preview-avatar {
    width: 72px; height: 72px; border-radius: 50%;
    object-fit: cover; border: 3px solid #1e3a5f;
    margin-bottom: 12px; display: block;
  }
  .preview-cover {
    width: 100%; height: 120px; object-fit: cover;
    border-radius: 14px; border: 1px solid #1e3a5f;
    margin-bottom: 12px; display: block;
  }

  /* SUBMIT */
  .submit-btn {
    width: 100%; height: 56px;
    border-radius: 16px; border: none; cursor: pointer;
    font-size: 16px; font-weight: 700;
    font-family: 'DM Sans', sans-serif;
    letter-spacing: 0.02em;
    background: linear-gradient(135deg,#f97316,#ef4444);
    color: #fff; box-shadow: 0 8px 24px #f9731440;
    transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
    position: relative; overflow: hidden;
    animation: fadeUp 0.5s ease 0.34s both;
  }
  .submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 14px 36px #f9731450; }
  .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
  .submit-btn.loading::after {
    content:''; position:absolute; inset:0;
    background: linear-gradient(90deg,transparent 0%,#ffffff25 50%,transparent 100%);
    background-size: 200% 100%;
    animation: shimmer 1.2s infinite;
  }
`;

export default UpdateProfile;

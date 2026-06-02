import {
  BarChart3,
  MessageCircle,
  Heart,
  Image,
  Video,
  Trophy,
  Plus,
} from "lucide-react";
import { FaCoffee } from "react-icons/fa";
import UpdateModal from "./UpdateModal";
import { useEffect, useState } from "react";
import axios from "axios";
import TextPost from "./TextPost";
import MilestonePost from "./MilestonePost";
import PollPost from "./PollPost";
import ImagePost from "./ImagePost";
import VideoPost from "./VideoPost";
import Achievement from "./Achievement";
import LeftBar from "./LeftBar";

export default function Updates() {
  const [activeFilter, setActiveFilter] = useState("All Updates");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [posts, setPosts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const totalUpdates = posts.length;
  const totalAchievements = posts.filter(
    (p) => p.type === "achievement",
  ).length;
  const totalPollPosts = posts.filter((p) => p.type === "poll").length;
  const totalVideoPosts = posts.filter((p) => p.type === "video").length;
  const totalTextPosts = posts.filter((p) => p.type === "text").length;
  const totalImagePosts = posts.filter((p) => p.type === "image").length;
  const totalMilestones = posts.filter((p) => p.type === "milestone").length;

  const filters = [
    "All Updates",
    "Text",
    "Image",
    "Video",
    "Polls",
    "Milestones",
    "Achievement",
  ];

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/updates/post", {
        withCredentials: true,
      });
      setPosts(res.data.data || []);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const filteredPosts = posts.filter((item) => {
    if (activeFilter === "All Updates") return true;
    if (activeFilter === "Pinned") return item.pinned;
    const map = {
      Text: "text",
      Image: "image",
      Video: "video",
      Polls: "poll",
      Milestones: "milestone",
      Achievement: "achievement",
    };
    return item.type === map[activeFilter];
  });

  return (
    <>
      <style>{styles}</style>
      <div className="up-root">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        <div className="up-layout">
          <LeftBar />

          <main className="up-main">
            {/* PAGE HEADER */}
            <div className="up-header">
              <div>
                <h1 className="up-title">Updates</h1>
                <p className="up-subtitle">{totalUpdates} posts shared</p>
              </div>
              {/* Stats toggle — mobile/tablet only */}
              <button
                className="stats-toggle-btn"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Toggle stats panel"
              >
                <BarChart3 size={16} />
                <span>Stats</span>
              </button>
            </div>

            {/* FILTER PILLS */}
            <div className="filter-scroll-wrap">
              <div className="filter-row">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`filter-btn ${activeFilter === filter ? "filter-btn-active" : ""}`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* CONTENT GRID */}
            <div className="content-grid">
              {/* POSTS COLUMN */}
              <div className="posts-col">
                {filteredPosts.length === 0 && (
                  <div className="empty-state">
                    <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
                    <p style={{ color: "#64748b", fontSize: 15 }}>
                      No posts found for this filter.
                    </p>
                  </div>
                )}
                {filteredPosts.map((item) => (
                  <div key={item._id} className="post-card">
                    {item.type === "text" && <TextPost post={item} />}
                    {item.type === "image" && <ImagePost post={item} />}
                    {item.type === "video" && <VideoPost post={item} />}
                    {item.type === "poll" && <PollPost post={item} />}
                    {item.type === "milestone" && <MilestonePost post={item} />}
                    {item.type === "achievement" && <Achievement post={item} />}
                  </div>
                ))}
              </div>

              {/* RIGHT SIDEBAR */}
              <div
                className={`sidebar-col ${sidebarOpen ? "sidebar-col-open" : ""}`}
              >
                {/* Activities card */}
                <div className="dark-card">
                  <div className="card-title">You Can Do These Activities</div>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 4 }}
                  >
                    <ActionItem
                      icon={<MessageCircle size={16} />}
                      title="Text Post"
                    />
                    <ActionItem icon={<Image size={16} />} title="Image Post" />
                    <ActionItem icon={<Video size={16} />} title="Video Post" />
                    <ActionItem icon={<BarChart3 size={16} />} title="Poll" />
                    <ActionItem icon={<Trophy size={16} />} title="Milestone" />
                    <ActionItem
                      icon={<Heart size={16} />}
                      title="Thank You Post"
                    />
                  </div>
                </div>

                {/* Stats card */}
                <div className="dark-card">
                  <div className="card-title">Your Update Stats</div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <StatRow
                      title="Total Updates"
                      value={totalUpdates}
                      accent
                    />
                    <StatRow title="Achievements" value={totalAchievements} />
                    <StatRow title="Poll Posts" value={totalPollPosts} />
                    <StatRow title="Video Posts" value={totalVideoPosts} />
                    <StatRow title="Text Posts" value={totalTextPosts} />
                    <StatRow title="Image Posts" value={totalImagePosts} />
                    <StatRow title="Milestones" value={totalMilestones} last />
                  </div>
                </div>
              </div>
            </div>

            {/* FAB */}
            <button className="fab" onClick={() => setIsModalOpen(true)}>
              <Plus size={18} />
              <span className="fab-label">Create Update</span>
            </button>

            <UpdateModal
              open={isModalOpen}
              onClose={() => setIsModalOpen(false)}
            />
          </main>
        </div>
      </div>
    </>
  );
}

function ActionItem({ icon, title }) {
  return (
    <div className="action-item">
      <div className="action-icon">{icon}</div>
      <span className="action-label">{title}</span>
    </div>
  );
}

function StatRow({ title, value, accent, last }) {
  return (
    <div
      className="stat-row"
      style={{ borderBottom: last ? "none" : "1px solid #1e3a5f" }}
    >
      <span className="stat-title">{title}</span>
      <span className={`stat-value ${accent ? "stat-accent" : ""}`}>
        {value}
      </span>
    </div>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp    { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  @keyframes floatBlob { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,-20px) scale(1.05)} }

  /* ── ROOT ── */
  .up-root {
    min-height: 100vh;
    background: radial-gradient(ellipse at 20% 0%, #0d1f3c 0%, #060d1a 70%);
    font-family: 'DM Sans', sans-serif;
    color: #f1f5f9;
    position: relative;
    overflow-x: hidden;
  }

  /* blobs */
  .blob { position:fixed; border-radius:50%; filter:blur(80px); pointer-events:none; z-index:0; animation:floatBlob 8s ease-in-out infinite; }
  .blob-1 { width:320px; height:320px; background:#f9731618; top:-80px; left:-80px; }
  .blob-2 { width:260px; height:260px; background:#3b82f612; bottom:-60px; right:-60px; animation-delay:3s; }
  .blob-3 { width:180px; height:180px; background:#f9731610; top:40%; right:-40px; animation-delay:5s; }

  /* ── LAYOUT SHELL ── */
  .up-layout {
    display: flex;
    min-height: 100vh;
    position: relative;
    z-index: 1;
  }

  /* ── MAIN ── */
  .up-main {
    flex: 1;
    min-width: 0;
    padding: 28px 24px 100px;
    overflow-x: hidden;
    animation: fadeUp 0.45s ease both;
  }
  @media (max-width: 767px) {
    .up-main { padding: 16px 14px 100px; }
  }
  @media (min-width: 768px) and (max-width: 1023px) {
    .up-main { padding: 22px 20px 100px; }
  }

  /* ── PAGE HEADER ── */
  .up-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 20px;
    gap: 12px;
  }
  .up-title {
    font-family: 'Playfair Display', serif;
    font-size: 26px; font-weight: 800;
    color: #f1f5f9; line-height: 1.2;
  }
  @media (max-width: 767px) {
    .up-title { font-size: 22px; }
  }
  .up-subtitle {
    font-size: 13px; color: #64748b; margin-top: 3px;
  }

  /* Stats toggle — visible only on mobile & tablet */
  .stats-toggle-btn {
    display: none;
    align-items: center; gap: 6px;
    height: 38px; padding: 0 14px;
    border-radius: 12px;
    border: 1px solid #1e3a5f;
    background: #0f1f38;
    color: #94a3b8;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 600;
    cursor: pointer;
    flex-shrink: 0;
    transition: border-color 0.2s, color 0.2s;
  }
  .stats-toggle-btn:hover { border-color: #f97316; color: #f97316; }
  @media (max-width: 1199px) {
    .stats-toggle-btn { display: flex; }
  }

  /* ── FILTER ROW ── */
  .filter-scroll-wrap {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    margin-bottom: 24px;
    /* hide scrollbar */
    scrollbar-width: none;
  }
  .filter-scroll-wrap::-webkit-scrollbar { display: none; }

  .filter-row {
    display: flex;
    gap: 8px;
    width: max-content;
    padding-bottom: 2px;
  }

  .filter-btn {
    height: 38px; padding: 0 16px;
    border-radius: 99px;
    border: 1px solid #1e3a5f;
    background: #0f1f38;
    color: #64748b;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px; font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: border-color 0.2s, color 0.2s, background 0.2s;
  }
  .filter-btn:hover { border-color: #f9731650; color: #f97316; }
  .filter-btn-active {
    background: linear-gradient(135deg,#f97316,#ef4444);
    border-color: transparent;
    color: #fff;
    box-shadow: 0 4px 16px #f9731440;
  }

  /* ── CONTENT GRID ── */
  .content-grid {
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 24px;
    align-items: start;
  }
  /* Tablet: hide sidebar in grid; it becomes a dropdown panel */
  @media (max-width: 1199px) {
    .content-grid { grid-template-columns: 1fr; }
  }

  /* ── POSTS COLUMN ── */
  .posts-col { display: flex; flex-direction: column; gap: 18px; }

  .post-card {
    background: linear-gradient(145deg,#0d1f3c,#111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 20px;
    padding: 24px 20px;
    position: relative; overflow: hidden;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  @media (max-width: 767px) {
    .post-card { border-radius: 16px; padding: 18px 14px; }
  }
  .post-card:hover { border-color: #f9731640; box-shadow: 0 8px 32px #00000040; }
  .post-card::before {
    content:''; position:absolute; inset:0;
    background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }

  .empty-state {
    background: linear-gradient(145deg,#0d1f3c,#111f3b);
    border: 1px solid #1e3a5f; border-radius: 20px;
    padding: 60px 24px; text-align: center;
  }

  /* ── SIDEBAR COLUMN ── */
  .sidebar-col {
    display: flex; flex-direction: column; gap: 18px;
    position: sticky; top: 24px;
  }

  /* On tablet/mobile: sidebar is hidden by default, shown when toggled */
  @media (max-width: 1199px) {
    .sidebar-col {
      position: static;
      display: none;
      order: -1;
      margin-bottom: 4px;
    }
    .sidebar-col.sidebar-col-open {
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      gap: 14px;
    }
    .sidebar-col.sidebar-col-open .dark-card {
      flex: 1 1 280px;
    }
  }
  @media (max-width: 767px) {
    .sidebar-col.sidebar-col-open {
      flex-direction: column;
    }
  }

  /* ── CARDS ── */
  .dark-card {
    background: linear-gradient(145deg,#0d1f3c,#111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 20px; padding: 20px;
    position: relative; overflow: hidden;
  }
  @media (max-width: 767px) {
    .dark-card { border-radius: 16px; padding: 16px; }
  }
  .dark-card::before {
    content:''; position:absolute; inset:0;
    background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.025'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events:none;
  }
  .card-title {
    font-family: 'Playfair Display', serif;
    font-size: 16px; font-weight: 700;
    color: #f1f5f9; margin-bottom: 14px;
  }

  /* ── ACTION ITEMS ── */
  .action-item {
    display: flex; align-items: center; gap: 12px;
    padding: 9px 10px; border-radius: 12px;
    cursor: pointer; transition: background 0.15s;
  }
  .action-item:hover { background: #1e3a5f40; }
  .action-icon {
    width: 32px; height: 32px; border-radius: 10px;
    background: linear-gradient(135deg,#f9731618,#ef444412);
    border: 1px solid #f9731628;
    display: flex; align-items: center; justify-content: center;
    color: #f97316; flex-shrink: 0;
  }
  .action-label { color: #94a3b8; font-size: 14px; font-weight: 500; }

  /* ── STAT ROWS ── */
  .stat-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 11px 0;
  }
  .stat-title { color: #64748b; font-size: 13px; font-weight: 500; }
  .stat-value { font-weight: 700; font-size: 15px; color: #f1f5f9; }
  .stat-accent {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    background: linear-gradient(135deg,#f97316,#ef4444);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }

  /* ── FAB ── */
  .fab {
    position: fixed; bottom: 24px; right: 24px;
    display: flex; align-items: center; gap: 10px;
    height: 50px; padding: 0 22px;
    border-radius: 16px; border: none; cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px; font-weight: 700;
    background: linear-gradient(135deg,#f97316,#ef4444);
    color: #fff;
    box-shadow: 0 8px 28px #f9731450;
    transition: transform 0.2s, box-shadow 0.2s;
    z-index: 50;
  }
  .fab:hover { transform: translateY(-3px); box-shadow: 0 14px 36px #f9731460; }

  /* Mobile: icon-only FAB */
  @media (max-width: 480px) {
    .fab {
      width: 52px; height: 52px;
      border-radius: 50%;
      padding: 0;
      justify-content: center;
      bottom: 20px; right: 18px;
    }
    .fab-label { display: none; }
  }
`;

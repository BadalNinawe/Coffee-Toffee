import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUsers,
  FaExchangeAlt,
  FaRupeeSign,
  FaCalendarAlt,
} from "react-icons/fa";

export default function SupporterStats() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalAmount: 0,
    totalTransactions: 0,
    totalSupporters: 0,
    month: "",
  });

  useEffect(() => {
    fetchMonthlyStats();
  }, []);

  const fetchMonthlyStats = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        "http://localhost:5000/api/support/monthly-stats",
        { withCredentials: true },
      );
      setStats({
        totalAmount: data?.data?.totalAmount || 0,
        totalTransactions: data?.data?.totalTransactions || 0,
        totalSupporters: data?.data?.totalSupporters || 0,
        month: data?.month || "",
      });
    } catch (error) {
      console.error(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: "Total Supporters",
      value: stats.totalSupporters,
      subtitle: stats.month || "Current Month",
      icon: <FaUsers />,
      accent: "#f97316",
      accentBg: "#f9731618",
      accentBorder: "#f9731440",
      glow: "#f9731430",
    },
    {
      title: "Transactions",
      value: stats.totalTransactions,
      subtitle: "Successful payments",
      icon: <FaExchangeAlt />,
      accent: "#3b82f6",
      accentBg: "#3b82f618",
      accentBorder: "#3b82f640",
      glow: "#3b82f630",
    },
    {
      title: "Total Amount",
      value: `₹${stats.totalAmount.toLocaleString()}`,
      subtitle: "Contributions",
      icon: <FaRupeeSign />,
      accent: "#22c55e",
      accentBg: "#22c55e18",
      accentBorder: "#22c55e40",
      glow: "#22c55e30",
    },
    {
      title: "Month",
      value: stats.month || "—",
      subtitle: "Platform statistics",
      icon: <FaCalendarAlt />,
      accent: "#a855f7",
      accentBg: "#a855f718",
      accentBorder: "#a855f740",
      glow: "#a855f730",
    },
  ];

  return (
    <>
      <style>{styles}</style>
      <section className="ss-section">
        {/* Stats Grid */}
        <div className="ss-grid">
          {loading
            ? [...Array(4)].map((_, i) => (
                <div key={i} className="ss-skeleton" />
              ))
            : cards.map((card, i) => (
                <div
                  key={i}
                  className="ss-card"
                  style={{
                    "--accent": card.accent,
                    "--accent-bg": card.accentBg,
                    "--accent-bd": card.accentBorder,
                    "--accent-glow": card.glow,
                  }}
                >
                  {/* Top accent line */}
                  <div className="ss-card-bar" />

                  <div className="ss-card-inner">
                    <div className="ss-card-text">
                      <p className="ss-card-title">{card.title}</p>
                      <h2 className="ss-card-value">{card.value}</h2>
                      <p className="ss-card-sub">{card.subtitle}</p>
                    </div>

                    <div className="ss-icon-wrap">
                      <span className="ss-icon">{card.icon}</span>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </section>
    </>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

  @keyframes fadeUp  { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes shimmer { 0%   { background-position: -400px 0; } 100% { background-position: 400px 0; } }

  /* ── SECTION ── */
  .ss-section {
    font-family: 'DM Sans', sans-serif;
    animation: fadeUp 0.4s ease both;
  }

  /* ── GRID ── */
  .ss-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px;
  }
  @media (max-width: 480px)  { .ss-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; } }
  @media (max-width: 340px)  { .ss-grid { grid-template-columns: 1fr; } }

  /* ── SKELETON ── */
  .ss-skeleton {
    height: 130px;
    border-radius: 18px;
    background: linear-gradient(90deg, #0d1f3c 25%, #1a2f4a 50%, #0d1f3c 75%);
    background-size: 800px 100%;
    animation: shimmer 1.6s ease-in-out infinite;
    border: 1px solid #1e3a5f;
  }

  /* ── CARD ── */
  .ss-card {
    background: linear-gradient(145deg, #0d1f3c, #111f3b);
    border: 1px solid #1e3a5f;
    border-radius: 18px;
    padding: 18px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
    cursor: default;
  }
  .ss-card::before {
    content: '';
    position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23f97316' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
  }
  .ss-card:hover {
    border-color: var(--accent-bd);
    box-shadow: 0 8px 28px var(--accent-glow);
    transform: translateY(-3px);
  }

  /* accent bar */
  .ss-card-bar {
    position: absolute; top: 0; left: 0; right: 0;
    height: 3px; border-radius: 18px 18px 0 0;
    background: var(--accent);
    opacity: 0.7;
    transition: opacity 0.2s;
  }
  .ss-card:hover .ss-card-bar { opacity: 1; }

  /* ── CARD INNER ── */
  .ss-card-inner {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
    margin-top: 8px;
  }

  .ss-card-text { flex: 1; min-width: 0; }

  .ss-card-title {
    font-size: 12px;
    font-weight: 500;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .ss-card-value {
    font-family: 'Playfair Display', serif;
    font-size: 26px;
    font-weight: 800;
    color: #f1f5f9;
    margin: 6px 0 4px;
    line-height: 1.1;
    word-break: break-word;
  }
  @media (max-width: 480px) { .ss-card-value { font-size: 22px; } }
  .ss-card-sub {
    font-size: 12px;
    color: #475569;
  }

  /* ── ICON ── */
  .ss-icon-wrap {
    width: 40px; height: 40px;
    border-radius: 12px;
    background: var(--accent-bg);
    border: 1px solid var(--accent-bd);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: box-shadow 0.2s;
  }
  .ss-card:hover .ss-icon-wrap {
    box-shadow: 0 4px 14px var(--accent-glow);
  }
  .ss-icon {
    font-size: 16px;
    color: var(--accent);
    display: flex;
  }
`;

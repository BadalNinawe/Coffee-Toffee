import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  IndianRupee,
  UserPlus,
  Clock,
  FileText,
  MessageCircle,
  Heart,
  TrendingUp,
  Eye,
  Zap,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";

const BASE_URL = "http://localhost:5000";

/* ── Custom Tooltip ─────────────────────────────────────────────────────── */
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "#1a1a2e",
          border: "1px solid #f97316",
          borderRadius: 12,
          padding: "10px 16px",
          color: "#fff",
          fontSize: 13,
        }}
      >
        <p style={{ color: "#f97316", marginBottom: 4 }}>{label}</p>
        <p style={{ fontWeight: 700 }}>₹{payload[0].value?.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

/* ── Skeleton ───────────────────────────────────────────────────────────── */
const Skeleton = ({ w = "100%", h = 20, radius = 8 }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: radius,
      background: "linear-gradient(90deg,#1e2a3a 25%,#243040 50%,#1e2a3a 75%)",
      backgroundSize: "200% 100%",
      animation: "shimmer 1.4s infinite",
    }}
  />
);

/* ── Stat Card ──────────────────────────────────────────────────────────── */
const StatCard = ({ title, value, icon: Icon, color, delay = 0 }) => (
  <div
    style={{
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      border: "1px solid #1e3a5f",
      borderRadius: 20,
      padding: "20px 18px",
      position: "relative",
      overflow: "hidden",
      animation: `slideUp 0.5s ease both`,
      animationDelay: `${delay}ms`,
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "default",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.boxShadow = `0 12px 32px ${color}33`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
    }}
  >
    {/* Glow blob */}
    <div
      style={{
        position: "absolute",
        top: -20,
        right: -20,
        width: 80,
        height: 80,
        borderRadius: "50%",
        background: `${color}20`,
        filter: "blur(20px)",
        pointerEvents: "none",
      }}
    />

    <div
      style={{
        width: 42,
        height: 42,
        borderRadius: 12,
        background: `${color}22`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color,
        marginBottom: 14,
      }}
    >
      <Icon size={20} />
    </div>

    <div
      style={{
        color: "#fff",
        fontSize: 26,
        fontWeight: 800,
        lineHeight: 1,
        marginBottom: 6,
      }}
    >
      {value}
    </div>
    <div
      style={{
        color: "#64748b",
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
      }}
    >
      {title}
    </div>
  </div>
);

/* ── Section Card ───────────────────────────────────────────────────────── */
const Card = ({ children, style = {} }) => (
  <div
    style={{
      background: "linear-gradient(135deg, #0f172a 0%, #1a2540 100%)",
      border: "1px solid #1e3a5f",
      borderRadius: 24,
      padding: "24px 20px",
      ...style,
    }}
  >
    {children}
  </div>
);

const SectionTitle = ({ children }) => (
  <h2
    style={{
      color: "#f1f5f9",
      fontSize: 18,
      fontWeight: 700,
      marginBottom: 20,
      fontFamily: "'Georgia', serif",
      letterSpacing: "-0.02em",
    }}
  >
    {children}
  </h2>
);

/* ════════════════════════════════════════════════════════════════════════ */
function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/auth/analytics`, {
        withCredentials: true,
      });
      setAnalytics(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const stats = analytics
    ? [
        {
          title: "Supporters",
          value: analytics.totalSupporters,
          icon: Users,
          color: "#f97316",
        },
        {
          title: "Revenue",
          value: `₹${analytics.totalSupportAmount?.toLocaleString()}`,
          icon: IndianRupee,
          color: "#22c55e",
        },
        {
          title: "Connections",
          value: analytics.totalConnections,
          icon: UserPlus,
          color: "#3b82f6",
        },
        {
          title: "Pending",
          value: analytics.pendingRequests,
          icon: Clock,
          color: "#eab308",
        },
        {
          title: "Posts",
          value: analytics.totalPosts,
          icon: FileText,
          color: "#a855f7",
        },
        {
          title: "Comments",
          value: analytics.totalComments,
          icon: MessageCircle,
          color: "#06b6d4",
        },
        {
          title: "Likes",
          value: analytics.totalLikes,
          icon: Heart,
          color: "#ef4444",
        },
      ]
    : [];

  const monthlyChart =
    analytics?.monthlySupport?.map((item) => ({
      month: new Date(item._id.year, item._id.month - 1).toLocaleString(
        "default",
        { month: "short" },
      ),
      amount: item.totalAmount,
    })) || [];

  /* ── Loading skeleton ── */
  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#060d1a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            border: "3px solid #1e3a5f",
            borderTop: "3px solid #f97316",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <p
          style={{
            color: "#64748b",
            fontFamily: "'Georgia', serif",
            fontSize: 16,
          }}
        >
          Loading Analytics…
        </p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at 20% 0%, #0d1f3c 0%, #060d1a 60%)",
        color: "#f1f5f9",
        fontFamily: "'system-ui', sans-serif",
        padding: "0 0 60px",
      }}
    >
      <style>{`
        @keyframes slideUp  { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shimmer  { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes fadeIn   { from{opacity:0} to{opacity:1} }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        /* Responsive helpers */
        .analytics-wrap   { max-width: 1280px; margin: 0 auto; padding: 28px 16px; }
        .stats-grid       { display: grid; gap: 14px; grid-template-columns: repeat(2, 1fr); }
        .two-col          { display: grid; gap: 20px; grid-template-columns: 1fr; }
        .engage-grid      { display: grid; gap: 16px; grid-template-columns: repeat(3, 1fr); }

        @media(min-width: 480px)  { .stats-grid { grid-template-columns: repeat(3, 1fr); } }
        @media(min-width: 768px)  {
          .analytics-wrap { padding: 36px 28px; }
          .stats-grid     { grid-template-columns: repeat(4, 1fr); }
          .two-col        { grid-template-columns: 1fr 1fr; }
        }
        @media(min-width: 1024px) { .stats-grid { grid-template-columns: repeat(7, 1fr); } }

        .support-row { display:flex; justify-content:space-between; align-items:flex-start; padding: 14px 0; border-bottom: 1px solid #1e3a5f; gap: 8px; }
        .support-row:last-child { border-bottom: none; }

        .rank-badge { width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:800; flex-shrink:0; }
      `}</style>

      {/* ── Header ── */}
      <div
        style={{
          background: "linear-gradient(180deg, #0d1f3c 0%, transparent 100%)",
          borderBottom: "1px solid #1e3a5f",
          padding: "24px 16px 20px",
          animation: "fadeIn 0.4s ease",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 6,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "linear-gradient(135deg, #f97316, #ef4444)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Zap size={18} color="#fff" />
            </div>
            <h1
              style={{
                fontSize: "clamp(20px, 4vw, 32px)",
                fontWeight: 800,
                fontFamily: "'Georgia', serif",
                letterSpacing: "-0.03em",
                background: "linear-gradient(90deg, #f97316, #fbbf24)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Creator Analytics
            </h1>
          </div>
          <p style={{ color: "#475569", fontSize: 14 }}>
            Real-time insights into your growth and earnings
          </p>
        </div>
      </div>

      <div className="analytics-wrap">
        <div className="stats-grid" style={{ marginBottom: 28 }}>
          {stats.map((s, i) => (
            <StatCard key={i} {...s} delay={i * 60} />
          ))}
        </div>

        <Card
          style={{ marginBottom: 24, animation: "slideUp 0.5s ease 0.3s both" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 20,
            }}
          >
            <TrendingUp size={18} color="#f97316" />
            <SectionTitle>Monthly Support Revenue</SectionTitle>
          </div>

          {monthlyChart.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                color: "#475569",
                padding: "40px 0",
              }}
            >
              No monthly data yet
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart
                data={monthlyChart}
                margin={{ top: 4, right: 8, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1e3a5f"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={48}
                  tickFormatter={(v) =>
                    `₹${v >= 1000 ? (v / 1000).toFixed(0) + "k" : v}`
                  }
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#f97316"
                  strokeWidth={2.5}
                  fill="url(#revGrad)"
                  dot={{ fill: "#f97316", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </Card>

        {/* ── Recent + Top Supporters ── */}
        <div className="two-col" style={{ marginBottom: 24 }}>
          {/* Recent Supports */}
          <Card style={{ animation: "slideUp 0.5s ease 0.4s both" }}>
            <SectionTitle>Recent Supports</SectionTitle>
            <div>
              {analytics?.recentSupports?.length === 0 && (
                <p style={{ color: "#475569", fontSize: 14 }}>
                  No recent supports yet.
                </p>
              )}
              {analytics?.recentSupports?.map((support) => (
                <div key={support._id} className="support-row">
                  <div style={{ minWidth: 0 }}>
                    <p
                      style={{
                        fontWeight: 700,
                        color: "#f1f5f9",
                        fontSize: 15,
                        marginBottom: 3,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {support.supporter?.username || "Anonymous"}
                    </p>
                    <p
                      style={{
                        fontSize: 13,
                        color: "#64748b",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        maxWidth: "200px",
                      }}
                    >
                      {support.message || "No message"}
                    </p>
                  </div>
                  <span
                    style={{
                      background: "linear-gradient(135deg, #052e16, #14532d)",
                      color: "#4ade80",
                      fontWeight: 800,
                      fontSize: 15,
                      padding: "4px 12px",
                      borderRadius: 10,
                      flexShrink: 0,
                      border: "1px solid #166534",
                    }}
                  >
                    ₹{support.amount}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Top Supporters */}
          <Card style={{ animation: "slideUp 0.5s ease 0.5s both" }}>
            <SectionTitle>Top Supporters</SectionTitle>
            <div>
              {analytics?.topSupporters?.length === 0 && (
                <p style={{ color: "#475569", fontSize: 14 }}>
                  No supporters yet.
                </p>
              )}
              {analytics?.topSupporters?.map((user, index) => {
                const medals = ["#f59e0b", "#9ca3af", "#cd7c2f"];
                const medal = medals[index] || "#3b82f6";
                return (
                  <div key={user._id} className="support-row">
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 12 }}
                    >
                      <div
                        className="rank-badge"
                        style={{
                          background: `${medal}22`,
                          color: medal,
                          border: `1px solid ${medal}55`,
                        }}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <p
                          style={{
                            fontWeight: 700,
                            color: "#f1f5f9",
                            fontSize: 15,
                            marginBottom: 2,
                          }}
                        >
                          {user.username || `Supporter #${index + 1}`}
                        </p>
                        <p style={{ fontSize: 13, color: "#64748b" }}>
                          {user.count} supports
                        </p>
                      </div>
                    </div>
                    <span
                      style={{
                        background: "linear-gradient(135deg, #431407, #7c2d12)",
                        color: "#fb923c",
                        fontWeight: 800,
                        fontSize: 15,
                        padding: "4px 12px",
                        borderRadius: 10,
                        flexShrink: 0,
                        border: "1px solid #9a3412",
                      }}
                    >
                      ₹{user.totalAmount?.toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* ── Engagement Overview ── */}
        <Card style={{ animation: "slideUp 0.5s ease 0.6s both" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 24,
            }}
          >
            <Eye size={18} color="#f97316" />
            <SectionTitle>Engagement Overview</SectionTitle>
          </div>

          <div className="engage-grid">
            {[
              {
                label: "Likes",
                value: analytics?.totalLikes,
                color: "#ef4444",
                icon: Heart,
                bg: "#450a0a",
              },
              {
                label: "Comments",
                value: analytics?.totalComments,
                color: "#3b82f6",
                icon: MessageCircle,
                bg: "#0c1a3a",
              },
              {
                label: "Views",
                value: analytics?.totalViews,
                color: "#22c55e",
                icon: Eye,
                bg: "#052e16",
              },
            ].map(({ label, value, color, icon: Icon, bg }) => (
              <div
                key={label}
                style={{
                  background: `linear-gradient(135deg, ${bg} 0%, #0f172a 100%)`,
                  border: `1px solid ${color}33`,
                  borderRadius: 18,
                  padding: "20px 16px",
                  textAlign: "center",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <Icon
                  size={22}
                  color={color}
                  style={{ margin: "0 auto 10px" }}
                />
                <div
                  style={{
                    fontSize: "clamp(28px, 5vw, 40px)",
                    fontWeight: 800,
                    color,
                    lineHeight: 1,
                    marginBottom: 8,
                  }}
                >
                  {value?.toLocaleString() ?? 0}
                </div>
                <div
                  style={{
                    color: "#64748b",
                    fontSize: 13,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.07em",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Analytics;

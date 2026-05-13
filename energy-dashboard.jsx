import { useState, useEffect, useMemo } from "react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ScatterChart, Scatter, ZAxis
} from "recharts";

// ─── DATASET ──────────────────────────────────────────────────────────────────
const MONTHLY_SALES = [
  { month: "Jan", revenue: 4820000, units: 12400, customers: 1820, target: 4500000, costs: 3100000, renewals: 780 },
  { month: "Feb", revenue: 4230000, units: 10800, customers: 1650, target: 4500000, costs: 2890000, renewals: 720 },
  { month: "Mar", revenue: 5610000, units: 14300, customers: 2100, target: 5000000, costs: 3480000, renewals: 910 },
  { month: "Apr", revenue: 5980000, units: 15200, customers: 2340, target: 5500000, costs: 3720000, renewals: 1050 },
  { month: "May", revenue: 6450000, units: 16800, customers: 2580, target: 6000000, costs: 3950000, renewals: 1180 },
  { month: "Jun", revenue: 7120000, units: 18400, customers: 2890, target: 6500000, costs: 4210000, renewals: 1320 },
  { month: "Jul", revenue: 8340000, units: 21200, customers: 3210, target: 7500000, costs: 4890000, renewals: 1540 },
  { month: "Aug", revenue: 8790000, units: 22400, customers: 3450, target: 8000000, costs: 5120000, renewals: 1680 },
  { month: "Sep", revenue: 7650000, units: 19600, customers: 3010, target: 7500000, costs: 4560000, renewals: 1390 },
  { month: "Oct", revenue: 6870000, units: 17500, customers: 2720, target: 7000000, costs: 4230000, renewals: 1210 },
  { month: "Nov", revenue: 5940000, units: 15100, customers: 2340, target: 6000000, costs: 3810000, renewals: 1030 },
  { month: "Dec", revenue: 6380000, units: 16200, customers: 2510, target: 6000000, costs: 4020000, renewals: 1140 },
];

const SEGMENT_DATA = [
  { name: "Residential", value: 38, revenue: 26800000, customers: 18420, avgBill: 142, growth: 8.4, color: "#00D4FF" },
  { name: "Commercial", value: 31, revenue: 21900000, customers: 4230, avgBill: 1840, growth: 12.1, color: "#7B61FF" },
  { name: "Industrial", value: 21, revenue: 14800000, customers: 380, avgBill: 38900, growth: 6.8, color: "#FF6B6B" },
  { name: "Government", value: 10, revenue: 7100000, customers: 210, avgBill: 33800, growth: 3.2, color: "#FFB347" },
];

const REGIONAL_DATA = [
  { region: "North", q1: 12.4, q2: 15.8, q3: 18.2, q4: 14.6, total: 61.0, growth: 14.2 },
  { region: "South", q1: 18.9, q2: 22.4, q3: 26.8, q4: 20.1, total: 88.2, growth: 18.7 },
  { region: "East",  q1: 9.8,  q2: 12.1, q3: 14.3, q4: 11.2, total: 47.4, growth: 9.8  },
  { region: "West",  q1: 15.3, q2: 19.2, q3: 22.9, q4: 17.8, total: 75.2, growth: 16.3 },
  { region: "Central", q1: 11.2, q2: 14.5, q3: 17.1, q4: 13.4, total: 56.2, growth: 11.9 },
];

const PRODUCT_MIX = [
  { product: "Solar Packages", revenue: 18400000, units: 4820, margin: 34.2, nps: 72, growth: 28.4 },
  { product: "Wind Energy",    revenue: 12800000, units: 2140, margin: 29.8, nps: 68, growth: 18.9 },
  { product: "Grid Standard",  revenue: 24600000, units: 18400, margin: 18.4, nps: 54, growth: 4.2 },
  { product: "Smart Home Bundle", revenue: 9200000, units: 3210, margin: 41.2, nps: 81, growth: 35.6 },
  { product: "EV Charging Plans", revenue: 5600000, units: 1840, margin: 38.9, nps: 77, growth: 52.1 },
];

const AGENT_PERFORMANCE = [
  { name: "Sarah Chen",     deals: 142, revenue: 4820000, quota: 120, satisfaction: 94, retention: 91 },
  { name: "Marcus Webb",    deals: 138, revenue: 4650000, quota: 120, satisfaction: 91, retention: 89 },
  { name: "Priya Sharma",   deals: 131, revenue: 4210000, quota: 120, satisfaction: 96, retention: 93 },
  { name: "James Liu",      deals: 124, revenue: 3980000, quota: 120, satisfaction: 89, retention: 87 },
  { name: "Elena Vasquez",  deals: 118, revenue: 3720000, quota: 120, satisfaction: 92, retention: 90 },
  { name: "Tom Okafor",     deals: 112, revenue: 3490000, quota: 120, satisfaction: 88, retention: 86 },
];

const KPI_CARDS = [
  { label: "Total Revenue",    value: "$70.6M",  delta: "+14.2%", trend: "up",   icon: "⚡", sub: "vs last year" },
  { label: "Active Customers", value: "28,450",  delta: "+9.8%",  trend: "up",   icon: "👥", sub: "vs last year" },
  { label: "Avg Deal Size",    value: "$2,481",  delta: "+6.3%",  trend: "up",   icon: "📊", sub: "vs last year" },
  { label: "Churn Rate",       value: "3.2%",    delta: "-0.8%",  trend: "down-good", icon: "🔄", sub: "vs last year" },
  { label: "Gross Margin",     value: "31.4%",   delta: "+2.1%",  trend: "up",   icon: "💰", sub: "vs last year" },
  { label: "NPS Score",        value: "68",      delta: "+5pts",  trend: "up",   icon: "⭐", sub: "vs last year" },
];

const ENERGY_CONSUMPTION = [
  { hour: "00:00", residential: 42, commercial: 18, industrial: 68 },
  { hour: "03:00", residential: 28, commercial: 12, industrial: 72 },
  { hour: "06:00", residential: 58, commercial: 35, industrial: 78 },
  { hour: "09:00", residential: 72, commercial: 89, industrial: 91 },
  { hour: "12:00", residential: 68, commercial: 94, industrial: 88 },
  { hour: "15:00", residential: 74, commercial: 98, industrial: 85 },
  { hour: "18:00", residential: 96, commercial: 82, industrial: 82 },
  { hour: "21:00", residential: 88, commercial: 52, industrial: 71 },
];

const RADAR_DATA = [
  { subject: "Revenue",     A: 92, B: 78, fullMark: 100 },
  { subject: "Volume",      A: 88, B: 82, fullMark: 100 },
  { subject: "Retention",   A: 94, B: 71, fullMark: 100 },
  { subject: "NPS",         A: 86, B: 76, fullMark: 100 },
  { subject: "Efficiency",  A: 79, B: 88, fullMark: 100 },
  { subject: "Growth",      A: 96, B: 65, fullMark: 100 },
];

// ─── FORMATTERS ───────────────────────────────────────────────────────────────
const fmt = (n) => n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `$${(n / 1e3).toFixed(0)}K` : `$${n}`;
const fmtN = (n) => n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(0)}K` : n;

// ─── CUSTOM TOOLTIP ───────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label, prefix = "$" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "rgba(8,12,28,0.97)", border: "1px solid rgba(0,212,255,0.3)", borderRadius: 10, padding: "10px 16px", fontSize: 12 }}>
      <div style={{ color: "#8892B0", marginBottom: 6, fontFamily: "monospace" }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || "#00D4FF", marginBottom: 2 }}>
          <span style={{ color: "#8892B0" }}>{p.name}: </span>
          <strong>{prefix === "$" && typeof p.value === "number" ? fmt(p.value) : p.value}</strong>
        </div>
      ))}
    </div>
  );
};

// ─── SPARKLINE ────────────────────────────────────────────────────────────────
const Spark = ({ data, color }) => (
  <ResponsiveContainer width="100%" height={40}>
    <AreaChart data={data} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
      <defs>
        <linearGradient id={`sg-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor={color} stopOpacity={0.3} />
          <stop offset="95%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <Area type="monotone" dataKey="revenue" stroke={color} strokeWidth={2} fill={`url(#sg-${color})`} dot={false} />
    </AreaChart>
  </ResponsiveContainer>
);

// ─── SECTION WRAPPER ──────────────────────────────────────────────────────────
const Section = ({ title, subtitle, children, span = 1, badge }) => (
  <div style={{
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16,
    padding: "22px 24px",
    gridColumn: span > 1 ? `span ${span}` : undefined,
    backdropFilter: "blur(8px)",
    position: "relative",
    overflow: "hidden",
  }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, #00D4FF22, #7B61FF88, #00D4FF22)" }} />
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
      <div>
        <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#CCD6F6", letterSpacing: "0.06em", textTransform: "uppercase" }}>{title}</h3>
        {subtitle && <p style={{ margin: "3px 0 0", fontSize: 11, color: "#4A5568" }}>{subtitle}</p>}
      </div>
      {badge && <span style={{ fontSize: 10, padding: "3px 10px", background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.3)", borderRadius: 20, color: "#00D4FF", letterSpacing: "0.08em" }}>{badge}</span>}
    </div>
    {children}
  </div>
);

// ─── MAIN DASHBOARD ───────────────────────────────────────────────────────────
export default function EnergyDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [timeRange, setTimeRange] = useState("YTD");
  const [animating, setAnimating] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setAnimating(false), 1200);
    const interval = setInterval(() => setTick(t => t + 1), 3000);
    return () => { clearTimeout(t); clearInterval(interval); };
  }, []);

  const filteredMonthly = useMemo(() => {
    if (timeRange === "Q1") return MONTHLY_SALES.slice(0, 3);
    if (timeRange === "Q2") return MONTHLY_SALES.slice(3, 6);
    if (timeRange === "Q3") return MONTHLY_SALES.slice(6, 9);
    if (timeRange === "Q4") return MONTHLY_SALES.slice(9, 12);
    return MONTHLY_SALES;
  }, [timeRange]);

  const totalRevenue = filteredMonthly.reduce((s, r) => s + r.revenue, 0);
  const totalUnits   = filteredMonthly.reduce((s, r) => s + r.units, 0);
  const totalProfit  = filteredMonthly.reduce((s, r) => s + (r.revenue - r.costs), 0);

  const tabs = ["overview", "sales", "segments", "operations", "agents"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #050810 0%, #080C1C 40%, #050810 100%)",
      color: "#CCD6F6",
      fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background grid */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
        pointerEvents: "none",
      }} />

      {/* Glow orbs */}
      <div style={{ position: "fixed", top: "10%", left: "5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "15%", right: "8%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(123,97,255,0.05) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1440, margin: "0 auto", padding: "0 24px 40px" }}>

        {/* ── HEADER ── */}
        <header style={{ padding: "24px 0 20px", borderBottom: "1px solid rgba(255,255,255,0.06)", marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: "linear-gradient(135deg, #00D4FF, #7B61FF)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, boxShadow: "0 0 20px rgba(0,212,255,0.4)"
              }}>⚡</div>
              <div>
                <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: "0.02em", color: "#E6F1FF" }}>
                  VOLT<span style={{ color: "#00D4FF" }}>IQ</span> ANALYTICS
                </h1>
                <p style={{ margin: 0, fontSize: 11, color: "#4A5568", letterSpacing: "0.12em" }}>ENERGY UTILITY · SALES & BUSINESS INTELLIGENCE</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {/* Time filter */}
              {["Q1","Q2","Q3","Q4","YTD"].map(t => (
                <button key={t} onClick={() => setTimeRange(t)} style={{
                  padding: "6px 14px", borderRadius: 8, border: "1px solid",
                  borderColor: timeRange === t ? "#00D4FF" : "rgba(255,255,255,0.1)",
                  background: timeRange === t ? "rgba(0,212,255,0.12)" : "transparent",
                  color: timeRange === t ? "#00D4FF" : "#8892B0",
                  fontSize: 11, cursor: "pointer", fontFamily: "inherit", fontWeight: 600, letterSpacing: "0.06em",
                  transition: "all 0.2s",
                }}>{t}</button>
              ))}
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00FF88", boxShadow: "0 0 8px #00FF88", marginLeft: 8, animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: 10, color: "#00FF88", letterSpacing: "0.1em" }}>LIVE</span>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, marginTop: 18 }}>
            {tabs.map(t => (
              <button key={t} onClick={() => setActiveTab(t)} style={{
                padding: "8px 20px", borderRadius: 8, border: "1px solid",
                borderColor: activeTab === t ? "#7B61FF" : "transparent",
                background: activeTab === t ? "rgba(123,97,255,0.15)" : "transparent",
                color: activeTab === t ? "#CCD6F6" : "#4A5568",
                fontSize: 11, cursor: "pointer", fontFamily: "inherit",
                fontWeight: 600, letterSpength: "0.08em", textTransform: "uppercase",
                transition: "all 0.2s",
              }}>{t}</button>
            ))}
          </div>
        </header>

        {/* ── KPI CARDS ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14, marginBottom: 20 }}>
          {KPI_CARDS.map((k, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14, padding: "16px 18px",
              position: "relative", overflow: "hidden",
              transition: "all 0.3s",
              cursor: "default",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.3)"; e.currentTarget.style.background = "rgba(0,212,255,0.04)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
            >
              <div style={{ fontSize: 18, marginBottom: 8 }}>{k.icon}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#E6F1FF", letterSpacing: "-0.02em", marginBottom: 2 }}>{k.value}</div>
              <div style={{ fontSize: 10, color: "#4A5568", marginBottom: 6, letterSpacing: "0.06em" }}>{k.label}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: k.trend === "down-good" || k.trend === "up" ? "#00FF88" : "#FF6B6B" }}>
                  {k.delta}
                </span>
                <span style={{ fontSize: 10, color: "#4A5568" }}>{k.sub}</span>
              </div>
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${i % 2 === 0 ? "#00D4FF" : "#7B61FF"}44, transparent)` }} />
            </div>
          ))}
        </div>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === "overview" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>

            {/* Revenue vs Target */}
            <Section title="Revenue vs Target" subtitle="Monthly performance comparison" span={2} badge={timeRange}>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={filteredMonthly} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="tgtGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7B61FF" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#7B61FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={v => `$${(v/1e6).toFixed(1)}M`} tick={{ fontSize: 10, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11, color: "#8892B0" }} />
                  <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#00D4FF" strokeWidth={2} fill="url(#revGrad)" dot={false} />
                  <Area type="monotone" dataKey="target" name="Target" stroke="#7B61FF" strokeWidth={2} strokeDasharray="5 3" fill="url(#tgtGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </Section>

            {/* Segment Pie */}
            <Section title="Revenue by Segment" subtitle="Current period allocation">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={SEGMENT_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                    paddingAngle={3} dataKey="value" stroke="none">
                    {SEGMENT_DATA.map((s, i) => <Cell key={i} fill={s.color} opacity={0.9} />)}
                  </Pie>
                  <Tooltip formatter={(v, n) => [`${v}%`, n]} contentStyle={{ background: "rgba(8,12,28,0.95)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 4 }}>
                {SEGMENT_DATA.map((s, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: s.color, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 10, color: "#8892B0" }}>{s.name}</div>
                      <div style={{ fontSize: 11, color: "#CCD6F6", fontWeight: 700 }}>{s.value}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>

            {/* Profit Waterfall */}
            <Section title="Profit & Cost Analysis" subtitle="Revenue decomposition" span={2} badge="MONTHLY">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={filteredMonthly} margin={{ top: 4, right: 8, bottom: 0, left: 0 }} barSize={16}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={v => `$${(v/1e6).toFixed(0)}M`} tick={{ fontSize: 10, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11, color: "#8892B0" }} />
                  <Bar dataKey="revenue" name="Revenue" fill="#00D4FF" radius={[4,4,0,0]} opacity={0.85} />
                  <Bar dataKey="costs" name="Costs" fill="#FF6B6B" radius={[4,4,0,0]} opacity={0.75} />
                </BarChart>
              </ResponsiveContainer>
            </Section>

            {/* Live metrics */}
            <Section title="Live Metrics" subtitle="Real-time indicators" badge="LIVE">
              {[
                { label: "Grid Load", val: 78, unit: "%", color: "#00D4FF" },
                { label: "Peak Demand", val: 91, unit: "%", color: "#FF6B6B" },
                { label: "Renewable Mix", val: 43, unit: "%", color: "#00FF88" },
                { label: "Uptime SLA", val: 99.7, unit: "%", color: "#7B61FF" },
              ].map((m, i) => (
                <div key={i} style={{ marginBottom: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 11, color: "#8892B0" }}>{m.label}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: m.color }}>{m.val}{m.unit}</span>
                  </div>
                  <div style={{ height: 5, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${m.val}%`, background: `linear-gradient(90deg, ${m.color}88, ${m.color})`, borderRadius: 3, transition: "width 1s ease", boxShadow: `0 0 8px ${m.color}55` }} />
                  </div>
                </div>
              ))}
            </Section>
          </div>
        )}

        {/* ── SALES TAB ── */}
        {activeTab === "sales" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>

            <Section title="Customers & Renewals" subtitle="Acquisition and retention volume" span={2}>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={filteredMonthly} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip prefix="" />} />
                  <Legend wrapperStyle={{ fontSize: 11, color: "#8892B0" }} />
                  <Bar dataKey="customers" name="New Customers" fill="#00D4FF" radius={[4,4,0,0]} opacity={0.85} />
                  <Bar dataKey="renewals" name="Renewals" fill="#7B61FF" radius={[4,4,0,0]} opacity={0.85} />
                </BarChart>
              </ResponsiveContainer>
            </Section>

            <Section title="Competitive Radar" subtitle="This Year vs Last Year">
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={RADAR_DATA}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#8892B0" }} />
                  <Radar name="2024" dataKey="A" stroke="#00D4FF" fill="#00D4FF" fillOpacity={0.15} strokeWidth={2} />
                  <Radar name="2023" dataKey="B" stroke="#7B61FF" fill="#7B61FF" fillOpacity={0.1} strokeWidth={2} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </RadarChart>
              </ResponsiveContainer>
            </Section>

            {/* Product Mix Table */}
            <Section title="Product Mix Performance" subtitle="Revenue, margin and NPS by product" span={3}>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                      {["Product", "Revenue", "Units Sold", "Gross Margin", "NPS", "YoY Growth"].map(h => (
                        <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: 10, color: "#4A5568", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {PRODUCT_MIX.map((p, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(0,212,255,0.04)"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                        <td style={{ padding: "12px 12px", color: "#CCD6F6", fontWeight: 600 }}>{p.product}</td>
                        <td style={{ padding: "12px 12px", color: "#00D4FF" }}>{fmt(p.revenue)}</td>
                        <td style={{ padding: "12px 12px", color: "#8892B0" }}>{fmtN(p.units)}</td>
                        <td style={{ padding: "12px 12px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div style={{ height: 4, width: 60, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                              <div style={{ height: "100%", width: `${p.margin}%`, background: "#00FF88", borderRadius: 2 }} />
                            </div>
                            <span style={{ color: "#00FF88" }}>{p.margin}%</span>
                          </div>
                        </td>
                        <td style={{ padding: "12px 12px" }}>
                          <span style={{ padding: "3px 10px", borderRadius: 20, background: p.nps > 70 ? "rgba(0,255,136,0.1)" : "rgba(255,179,71,0.1)", color: p.nps > 70 ? "#00FF88" : "#FFB347", fontSize: 11 }}>{p.nps}</span>
                        </td>
                        <td style={{ padding: "12px 12px", color: p.growth > 20 ? "#00FF88" : "#FFB347", fontWeight: 700 }}>+{p.growth}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>
          </div>
        )}

        {/* ── SEGMENTS TAB ── */}
        {activeTab === "segments" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>

            {SEGMENT_DATA.map((seg, i) => (
              <Section key={i} title={seg.name} subtitle={`${seg.customers.toLocaleString()} accounts · Avg $${seg.avgBill.toLocaleString()}/mo`} badge={`+${seg.growth}% YoY`}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                  {[
                    { l: "Revenue", v: fmt(seg.revenue), c: seg.color },
                    { l: "Customers", v: seg.customers.toLocaleString(), c: "#8892B0" },
                    { l: "Avg Bill", v: `$${seg.avgBill.toLocaleString()}`, c: "#FFB347" },
                    { l: "Market Share", v: `${seg.value}%`, c: "#00FF88" },
                  ].map((item, j) => (
                    <div key={j} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "12px 14px" }}>
                      <div style={{ fontSize: 10, color: "#4A5568", marginBottom: 4 }}>{item.l}</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: item.c }}>{item.v}</div>
                    </div>
                  ))}
                </div>
                <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${seg.value * 2}%`, background: `linear-gradient(90deg, ${seg.color}88, ${seg.color})`, borderRadius: 2, boxShadow: `0 0 10px ${seg.color}44` }} />
                </div>
                <Spark data={MONTHLY_SALES.slice(-6)} color={seg.color} />
              </Section>
            ))}

            <Section title="Regional Breakdown" subtitle="Quarterly revenue by region (millions)" span={3}>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={REGIONAL_DATA} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="region" tick={{ fontSize: 11, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#4A5568" }} axisLine={false} tickLine={false} unit="M" />
                  <Tooltip contentStyle={{ background: "rgba(8,12,28,0.95)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 8, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="q1" name="Q1" fill="#00D4FF" radius={[2,2,0,0]} opacity={0.7} />
                  <Bar dataKey="q2" name="Q2" fill="#7B61FF" radius={[2,2,0,0]} opacity={0.7} />
                  <Bar dataKey="q3" name="Q3" fill="#FF6B6B" radius={[2,2,0,0]} opacity={0.8} />
                  <Bar dataKey="q4" name="Q4" fill="#FFB347" radius={[2,2,0,0]} opacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            </Section>
          </div>
        )}

        {/* ── OPERATIONS TAB ── */}
        {activeTab === "operations" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>

            <Section title="24h Load Profile" subtitle="Consumption by customer type (normalized)" span={2}>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={ENERGY_CONSUMPTION} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="hour" tick={{ fontSize: 11, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#4A5568" }} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip contentStyle={{ background: "rgba(8,12,28,0.95)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 8, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="residential" name="Residential" stroke="#00D4FF" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="commercial" name="Commercial" stroke="#7B61FF" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="industrial" name="Industrial" stroke="#FF6B6B" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </Section>

            <Section title="Operational KPIs" subtitle="Infrastructure health">
              {[
                { label: "Transformer Efficiency", val: 94.2, color: "#00FF88", unit: "%" },
                { label: "Outage Rate", val: 0.3, color: "#00D4FF", unit: "%" },
                { label: "Maintenance Compliance", val: 97.8, color: "#7B61FF", unit: "%" },
                { label: "Smart Meter Rollout", val: 68.4, color: "#FFB347", unit: "%" },
                { label: "Renewable Integration", val: 43.1, color: "#00FF88", unit: "%" },
              ].map((item, i) => (
                <div key={i} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 11, color: "#8892B0" }}>{item.label}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: item.color }}>{item.val}{item.unit}</span>
                  </div>
                  <div style={{ height: 5, background: "rgba(255,255,255,0.05)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${Math.min(item.val, 100)}%`, background: `linear-gradient(90deg, ${item.color}55, ${item.color})`, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </Section>

            {/* Units sold trend */}
            <Section title="Energy Units Sold (MWh)" subtitle="Monthly delivery volume" span={3}>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={filteredMonthly} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="unitsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7B61FF" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#7B61FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip prefix="" />} />
                  <Area type="monotone" dataKey="units" name="Units (MWh)" stroke="#7B61FF" strokeWidth={2} fill="url(#unitsGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </Section>
          </div>
        )}

        {/* ── AGENTS TAB ── */}
        {activeTab === "agents" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>

            {AGENT_PERFORMANCE.map((agent, i) => (
              <Section key={i} title={agent.name} subtitle={`Rank #${i + 1} · ${agent.deals} deals closed`}>
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: "#4A5568" }}>Quota Attainment</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: agent.deals >= agent.quota ? "#00FF88" : "#FF6B6B" }}>
                      {Math.round((agent.deals / agent.quota) * 100)}%
                    </span>
                  </div>
                  <div style={{ height: 6, background: "rgba(255,255,255,0.05)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{
                      height: "100%",
                      width: `${Math.min((agent.deals / agent.quota) * 100, 100)}%`,
                      background: agent.deals >= agent.quota ? "linear-gradient(90deg, #00FF8855, #00FF88)" : "linear-gradient(90deg, #FF6B6B55, #FF6B6B)",
                      borderRadius: 3,
                    }} />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                  {[
                    { l: "Revenue", v: fmt(agent.revenue), c: "#00D4FF" },
                    { l: "CSAT", v: `${agent.satisfaction}%`, c: "#FFB347" },
                    { l: "Retention", v: `${agent.retention}%`, c: "#7B61FF" },
                  ].map((m, j) => (
                    <div key={j} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "10px 10px" }}>
                      <div style={{ fontSize: 9, color: "#4A5568", marginBottom: 3 }}>{m.l}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: m.c }}>{m.v}</div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 6 }}>
                  {Array.from({ length: 5 }).map((_, s) => (
                    <div key={s} style={{ flex: 1, height: 3, borderRadius: 2, background: s < Math.round(agent.satisfaction / 20) ? "#00D4FF" : "rgba(255,255,255,0.06)" }} />
                  ))}
                </div>
              </Section>
            ))}

            <Section title="Team Revenue Distribution" subtitle="Agent contribution share" span={3}>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={AGENT_PERFORMANCE} layout="vertical" margin={{ top: 4, right: 60, bottom: 4, left: 80 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                  <XAxis type="number" tickFormatter={v => fmt(v)} tick={{ fontSize: 10, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: "#8892B0" }} axisLine={false} tickLine={false} width={80} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="revenue" name="Revenue" radius={[0,4,4,0]} fill="url(#agentBar)">
                    {AGENT_PERFORMANCE.map((_, i) => (
                      <Cell key={i} fill={`hsl(${190 + i * 18}, 80%, ${55 - i * 3}%)`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Section>
          </div>
        )}

        {/* ── FOOTER ── */}
        <footer style={{ marginTop: 28, padding: "16px 0", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 20 }}>
            {[
              { l: "Total Revenue", v: fmt(totalRevenue) },
              { l: "Units Delivered", v: `${fmtN(totalUnits)} MWh` },
              { l: "Gross Profit", v: fmt(totalProfit) },
              { l: "Profit Margin", v: `${((totalProfit / totalRevenue) * 100).toFixed(1)}%` },
            ].map((item, i) => (
              <div key={i}>
                <span style={{ fontSize: 10, color: "#4A5568" }}>{item.l}: </span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#00D4FF" }}>{item.v}</span>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 10, color: "#2D3748" }}>VOLTIQ ANALYTICS · DATA AS OF {new Date().toLocaleDateString()} · CONFIDENTIAL</div>
        </footer>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap');
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); }
        ::-webkit-scrollbar-thumb { background: rgba(0,212,255,0.3); border-radius: 2px; }
      `}</style>
    </div>
  );
}

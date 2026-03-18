"use client";

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
AreaChart,
Area,
} from "recharts";

// ─── Data ─────────────────────────────────────────────────────────────────────
const engagementData = [
{ month: "JAN", value: 2100 },
{ month: "FEB", value: 2800 },
{ month: "MAR", value: 2400 },
{ month: "APR", value: 4900, highlight: true },
{ month: "MAY", value: 3200 },
{ month: "JUN", value: 3800 },
];

const balanceSparkline = [
{ v: 28000 }, { v: 29500 }, { v: 27800 }, { v: 31000 },
{ v: 30200 }, { v: 32678 },
];

const paymentHistory = [
{
    name: "Dribbble Design",
    change: "+18.67%",
    date: "16 Jun 2025",
    time: "10:30 PM",
    status: "Successful",
    amount: "89,345.23 USD",
    color: "#ea4c89",
    initials: "D",
},
{
    name: "Google Pay",
    change: "+9.34%",
    date: "15 Jun 2025",
    time: "11:45 PM",
    status: "Successful",
    amount: "12,345.89 USD",
    color: "#4285F4",
    initials: "G",
},
{
    name: "Amazon Shopping",
    change: "+12.23%",
    date: "14 Jun 2025",
    time: "10:15 PM",
    status: "Successful",
    amount: "32,123.67 USD",
    color: "#FF9900",
    initials: "A",
},
];

const avatarColors = ["#f97316", "#3b82f6", "#8b5cf6", "#ec4899", "#10b981"];

// ─── Shared styles ────────────────────────────────────────────────────────────
const card: React.CSSProperties = {
background: "#ffffff",
borderRadius: "18px",
padding: "20px",
boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
};

const cardTitle: React.CSSProperties = {
fontSize: "14px",
fontWeight: 700,
color: "#111827",
margin: 0,
};

const cardSubtitle: React.CSSProperties = {
fontSize: "11px",
color: "#9ca3af",
margin: "2px 0 0",
};

const expandIcon = (
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 3 21 3 21 9" />
    <polyline points="9 21 3 21 3 15" />
    <line x1="21" y1="3" x2="14" y2="10" />
    <line x1="3" y1="21" x2="10" y2="14" />
</svg>
);

const Badge = ({ text, positive = true }: { text: string; positive?: boolean }) => (
<span style={{
    background: positive ? "#dcfce7" : "#fee2e2",
    color: positive ? "#16a34a" : "#dc2626",
    fontSize: "11px",
    fontWeight: 600,
    borderRadius: "20px",
    padding: "3px 8px",
}}>
    {text}
</span>
);

// ─── Custom Tooltip for Bar Chart ─────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: any) => {
if (active && payload && payload.length) {
    return (
    <div style={{
        background: "#111827",
        color: "#fff",
        borderRadius: "8px",
        padding: "8px 12px",
        fontSize: "12px",
        fontWeight: 600,
    }}>
        {label}: {payload[0].value.toLocaleString()}
    </div>
    );
}
return null;
};

// ─── LEFT COLUMN ──────────────────────────────────────────────────────────────

const VisaCard = () => (
<div style={{ ...card }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
    <div>
        <p style={cardTitle}>Payment Goal</p>
        <p style={cardSubtitle}>Total amount goal</p>
    </div>
    {expandIcon}
    </div>

    {/* Visa card */}
    <div style={{
    background: "linear-gradient(135deg, #1a7a4a 0%, #15803d 60%, #166534 100%)",
    borderRadius: "14px",
    padding: "20px",
    color: "#fff",
    position: "relative",
    overflow: "hidden",
    }}>
    {/* decorative circles */}
    <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
    <div style={{ position: "absolute", bottom: -30, right: 20, width: 130, height: 130, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
        <span style={{ fontWeight: 800, fontSize: "18px", letterSpacing: "1px" }}>VISA</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5">
        <path d="M1 6h22v12H1z" rx="2" /><circle cx="7" cy="12" r="3" fill="rgba(255,255,255,0.3)" /><circle cx="12" cy="12" r="3" fill="rgba(255,255,255,0.15)" />
        </svg>
    </div>

    <p style={{ fontSize: "11px", opacity: 0.7, margin: "0 0 4px", letterSpacing: "0.5px" }}>Credit Card</p>
    <p style={{ fontSize: "24px", fontWeight: 800, margin: "0 0 16px", letterSpacing: "-0.5px" }}>
        $ 78,989.09
    </p>

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "13px", letterSpacing: "2px", opacity: 0.8 }}>•••• 909090</span>
        <span style={{ fontSize: "12px", opacity: 0.7 }}>EXP 09/26</span>
    </div>
    </div>
</div>
);

const WeeklyRevenueCard = () => (
<div style={{ ...card }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
    <div>
        <p style={cardSubtitle}>Weekly Revenue</p>
        <p style={{ margin: "4px 0 0", fontSize: "22px", fontWeight: 800, color: "#111827", letterSpacing: "-0.5px" }}>
        +3,945 USD
        </p>
    </div>
    <Badge text="+12.8%" />
    </div>
</div>
);

const PaymentHistoryTable = () => (
<div style={card}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
    <div>
        <p style={cardTitle}>Payment History</p>
        <p style={cardSubtitle}>Recent payments history</p>
    </div>
    {expandIcon}
    </div>

    {/* Table header */}
    <div style={{
    display: "grid",
    gridTemplateColumns: "2fr 1.2fr 1fr 1fr 1.2fr",
    gap: "8px",
    padding: "0 4px 10px",
    borderBottom: "1px solid #f3f4f6",
    }}>
    {["Name", "Date", "Time", "Status", "Amount"].map((h) => (
        <span key={h} style={{ fontSize: "11px", color: "#9ca3af", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</span>
    ))}
    </div>

    {/* Rows */}
    {paymentHistory.map((row, i) => (
    <div
        key={i}
        style={{
        display: "grid",
        gridTemplateColumns: "2fr 1.2fr 1fr 1fr 1.2fr",
        gap: "8px",
        padding: "12px 4px",
        borderBottom: i < paymentHistory.length - 1 ? "1px solid #f9fafb" : "none",
        alignItems: "center",
        transition: "background 0.12s",
        borderRadius: "8px",
        cursor: "pointer",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = "#fafafa")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = "transparent")}
    >
        {/* Name */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
            width: 32, height: 32, borderRadius: "8px",
            background: row.color + "20",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "13px", fontWeight: 700, color: row.color, flexShrink: 0,
        }}>
            {row.initials}
        </div>
        <div>
            <p style={{ margin: 0, fontSize: "12px", fontWeight: 600, color: "#111827" }}>{row.name}</p>
            <p style={{ margin: 0, fontSize: "11px", color: "#16a34a" }}>{row.change}</p>
        </div>
        </div>
        <span style={{ fontSize: "12px", color: "#6b7280" }}>{row.date}</span>
        <span style={{ fontSize: "12px", color: "#6b7280" }}>{row.time}</span>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
        <span style={{ fontSize: "12px", color: "#22c55e", fontWeight: 500 }}>{row.status}</span>
        </div>
        <span style={{ fontSize: "12px", fontWeight: 600, color: "#111827" }}>{row.amount}</span>
    </div>
    ))}
</div>
);

// ─── CENTER COLUMN ────────────────────────────────────────────────────────────

const EngagementChart = () => {
const [mode, setMode] = React.useState<"Monthly" | "Annually">("Annually");

return (
    <div style={{ ...card }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
            width: 32, height: 32, borderRadius: "8px",
            background: "#f0fdf4",
            display: "flex", alignItems: "center", justifyContent: "center",
        }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1DB954" strokeWidth="2">
            <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
            </svg>
        </div>
        <div>
            <p style={cardTitle}>Engagement Rate</p>
        </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {/* Toggle */}
        <div style={{
            display: "flex",
            background: "#f3f4f6",
            borderRadius: "8px",
            padding: "3px",
            gap: "2px",
        }}>
            {(["Monthly", "Annually"] as const).map((m) => (
            <button
                key={m}
                onClick={() => setMode(m)}
                style={{
                border: "none",
                borderRadius: "6px",
                padding: "5px 12px",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
                background: mode === m ? "#1DB954" : "transparent",
                color: mode === m ? "#fff" : "#6b7280",
                transition: "all 0.15s",
                }}
            >
                {m}
            </button>
            ))}
        </div>
        {expandIcon}
        </div>
    </div>

    <ResponsiveContainer width="100%" height={260}>
        <BarChart data={engagementData} barSize={38} barCategoryGap="25%">
        <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#9ca3af", fontWeight: 600 }}
        />
        <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#d1d5db" }}
            tickFormatter={(v) => `${v / 1000}k`}
        />
        <Tooltip content={<CustomTooltip />} cursor={false} />
        <Bar
            dataKey="value"
            radius={[10, 10, 0, 0]}
            fill="#bbf7d0"
            label={false}
        >
            {engagementData.map((entry, index) => (
            <rect key={index} fill={entry.highlight ? "#1DB954" : "#bbf7d0"} />
            ))}
        </Bar>
        </BarChart>
    </ResponsiveContainer>

    {/* Highlight label manually */}
    <div style={{ display: "flex", justifyContent: "center", marginTop: "-8px" }}>
        <span style={{
        background: "#1DB954",
        color: "#fff",
        fontSize: "11px",
        fontWeight: 700,
        borderRadius: "6px",
        padding: "2px 8px",
        }}>
        +17.8% APR
        </span>
    </div>
    </div>
);
};

// ─── RIGHT COLUMN ─────────────────────────────────────────────────────────────

const TotalBalanceCard = () => (
<div style={{ ...card, marginBottom: "16px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
    <div>
        <p style={cardTitle}>Payment Goal</p>
        <p style={cardSubtitle}>Total amount goal</p>
    </div>
    {expandIcon}
    </div>

    <p style={{ fontSize: "11px", color: "#9ca3af", margin: "0 0 4px" }}>Total Balance</p>
    <p style={{ margin: "0 0 12px", fontSize: "26px", fontWeight: 800, letterSpacing: "-0.8px", color: "#111827" }}>
    $32,678.90
    </p>

    {/* Sparkline */}
    <div style={{ height: 60, marginBottom: "16px" }}>
    <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={balanceSparkline}>
        <defs>
            <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#1DB954" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#1DB954" stopOpacity={0} />
            </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke="#1DB954" strokeWidth={2} fill="url(#balGrad)" dot={false} />
        </AreaChart>
    </ResponsiveContainer>
    </div>

    {/* Send / Receive */}
    <div style={{ display: "flex", gap: "10px" }}>
    <button style={{
        flex: 1, padding: "9px", borderRadius: "10px",
        background: "#1DB954", border: "none", color: "#fff",
        fontSize: "13px", fontWeight: 600, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
        transition: "opacity 0.15s",
    }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.85")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
    >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></svg>
        Send
    </button>
    <button style={{
        flex: 1, padding: "9px", borderRadius: "10px",
        background: "#f3f4f6", border: "none", color: "#374151",
        fontSize: "13px", fontWeight: 600, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
        transition: "background 0.15s",
    }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#e5e7eb")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#f3f4f6")}
    >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" /></svg>
        Receive
    </button>
    </div>
</div>
);

const CreditCard = () => (
<div style={{ ...card, height: "100%", boxSizing: "border-box" }}>
    {/* ── Amount of credit ── */}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
        width: 32, height: 32, borderRadius: "8px",
        background: "#f0fdf4",
        display: "flex", alignItems: "center", justifyContent: "center",
        }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1DB954" strokeWidth="2">
            <rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" />
        </svg>
        </div>
        <div>
        <p style={cardTitle}>Amount of credit</p>
        <p style={cardSubtitle}>Total refund amount with fee</p>
        </div>
    </div>
    {expandIcon}
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
    <p style={{ margin: 0, fontSize: "26px", fontWeight: 800, letterSpacing: "-0.8px", color: "#111827" }}>
        $8,945.89
    </p>
    <Badge text="+12.8%" />
    </div>

    {/* ── Divider ── */}
    <div style={{ height: 1, background: "#f3f4f6", marginBottom: "16px" }} />

    {/* ── Mandatory Payments ── */}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
    <div>
        <p style={cardTitle}>Mandatory Payments</p>
        <p style={cardSubtitle}>Recent payments</p>
    </div>
    {expandIcon}
    </div>

    <div style={{ display: "flex", alignItems: "center" }}>
    {avatarColors.map((color, i) => (
        <div
        key={i}
        style={{
            width: 36, height: 36,
            borderRadius: "50%",
            background: color,
            border: "2.5px solid #fff",
            marginLeft: i === 0 ? 0 : -10,
            zIndex: avatarColors.length - i,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "12px", fontWeight: 700, color: "#fff",
            boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
        }}
        >
        {i < 4 ? String.fromCharCode(65 + i) : null}
        </div>
    ))}
    <div style={{
        width: 36, height: 36, borderRadius: "50%",
        background: "#1DB954",
        border: "2.5px solid #fff",
        marginLeft: -10,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "11px", fontWeight: 700, color: "#fff",
        zIndex: 0,
    }}>
        +2
    </div>
    </div>
</div>
);

// ─── Need React import for useState in EngagementChart ───────────────────────
import React from "react";

// ─── MAIN LAYOUT ──────────────────────────────────────────────────────────────
export default function DashboardMain() {
return (
    <div
    style={{
        display: "grid",
        gridTemplateColumns: "340px 1fr 320px",
        gridTemplateRows: "auto auto",
        gap: "16px",
        padding: "0 32px 32px 32px",
        boxSizing: "border-box",
    }}
    >
    {/* Fila 1 col 1 — VisaCard + WeeklyRevenue */}
    <div style={{ gridColumn: "1", gridRow: "1", display: "flex", flexDirection: "column", gap: "16px" }}>
        <VisaCard />
        <WeeklyRevenueCard />
    </div>

    {/* Fila 1 col 2 — Engagement Rate (misma altura que VisaCard) */}
    <div style={{ gridColumn: "2", gridRow: "1" }}>
        <EngagementChart />
    </div>

    {/* Col 3 filas 1+2 — Right cards apiladas */}
    <div style={{
        gridColumn: "3",
        gridRow: "1 / 3",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
    }}>
        <TotalBalanceCard />
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <CreditCard />
        </div>
    </div>

    {/* Fila 2 col 1+2 — Payment History ocupa ambas columnas */}
    <div style={{ gridColumn: "1 / 3", gridRow: "2" }}>
        <PaymentHistoryTable />
    </div>
    </div>
);
}
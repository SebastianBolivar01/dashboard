"use client";

import { useState } from "react";

// ─── Icons ────────────────────────────────────────────────────────────────────
const SearchIcon = () => (
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
</svg>
);

const BellIcon = () => (
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
</svg>
);

const CalendarIcon = () => (
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
</svg>
);

const ChevronDownIcon = () => (
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
</svg>
);

const PlusIcon = () => (
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
</svg>
);

// ─── Date Range Picker (simple display) ──────────────────────────────────────
const DateRangeBadge = () => {
const [open, setOpen] = useState(false);

return (
    <div style={{ position: "relative" }}>
    <button
        onClick={() => setOpen(!open)}
        style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        padding: "8px 14px",
        cursor: "pointer",
        fontSize: "13px",
        color: "#374151",
        fontWeight: 500,
        transition: "box-shadow 0.15s",
        boxShadow: open ? "0 0 0 3px rgba(29,185,84,0.15)" : "0 1px 3px rgba(0,0,0,0.06)",
        }}
    >
        <span style={{ color: "#6b7280" }}><CalendarIcon /></span>
        <span>29 Jun, 2025 – 29 August, 2025</span>
        <span style={{ color: "#9ca3af" }}><ChevronDownIcon /></span>
    </button>

    {open && (
        <div
        style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            right: 0,
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            padding: "12px 16px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
            zIndex: 200,
            minWidth: 200,
        }}
        >
        {["Last 30 days", "Last 60 days", "Last 90 days", "Custom range"].map((opt) => (
            <div
            key={opt}
            onClick={() => setOpen(false)}
            style={{
                padding: "8px 10px",
                borderRadius: "8px",
                fontSize: "13px",
                cursor: "pointer",
                color: "#374151",
                transition: "background 0.12s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = "#f0fdf4")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = "transparent")}
            >
            {opt}
            </div>
        ))}
        </div>
    )}
    </div>
);
};

// ─── Notification Bell ────────────────────────────────────────────────────────
const NotificationBell = () => {
const [hasNew] = useState(true);

return (
    <button
    style={{
        width: 38,
        height: 38,
        borderRadius: "10px",
        border: "1px solid #e5e7eb",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        position: "relative",
        color: "#6b7280",
        transition: "color 0.15s, box-shadow 0.15s",
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    }}
    onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.color = "#1DB954";
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 3px rgba(29,185,84,0.15)";
    }}
    onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.color = "#6b7280";
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)";
    }}
    >
    <BellIcon />
    {hasNew && (
        <span
        style={{
            position: "absolute",
            top: 7,
            right: 7,
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "#1DB954",
            border: "1.5px solid #fff",
        }}
        />
    )}
    </button>
);
};

// ─── Search Button ────────────────────────────────────────────────────────────
const SearchButton = () => (
<button
    style={{
    width: 38,
    height: 38,
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#6b7280",
    transition: "color 0.15s, box-shadow 0.15s",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    }}
    onMouseEnter={(e) => {
    (e.currentTarget as HTMLButtonElement).style.color = "#1DB954";
    (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 3px rgba(29,185,84,0.15)";
    }}
    onMouseLeave={(e) => {
    (e.currentTarget as HTMLButtonElement).style.color = "#6b7280";
    (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)";
    }}
>
    <SearchIcon />
</button>
);

// ─── Avatar ───────────────────────────────────────────────────────────────────
const Avatar = () => (
<button
    style={{
    width: 38,
    height: 38,
    borderRadius: "50%",
    border: "2.5px solid #1DB954",
    background: "#d1fae5",
    cursor: "pointer",
    overflow: "hidden",
    padding: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: 700,
    color: "#065f46",
    transition: "box-shadow 0.15s",
    }}
    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 3px rgba(29,185,84,0.25)")}
    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.boxShadow = "none")}
>
    S
</button>
);

// ─── Add New Wallet Button ────────────────────────────────────────────────────
const AddWalletButton = () => (
<button
    style={{
    display: "flex",
    alignItems: "center",
    gap: "7px",
    background: "#111827",
    border: "none",
    borderRadius: "10px",
    padding: "9px 16px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: 600,
    color: "#ffffff",
    letterSpacing: "-0.1px",
    transition: "background 0.15s, transform 0.1s",
    boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
    }}
    onMouseEnter={(e) => {
    (e.currentTarget as HTMLButtonElement).style.background = "#1DB954";
    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
    }}
    onMouseLeave={(e) => {
    (e.currentTarget as HTMLButtonElement).style.background = "#111827";
    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
    }}
>
    <PlusIcon />
    Add New Wallet
</button>
);

// ─── Main Header Component ────────────────────────────────────────────────────
export default function Header() {
return (
    <header
    style={{
        width: "100%",
        background: "#E8E8E3",
        padding: "28px 32px 20px 32px",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px",
    }}
    >
    {/* Left: Welcome */}
    <div>
        <h1
        style={{
            margin: 0,
            fontSize: "28px",
            fontWeight: 800,
            letterSpacing: "-0.6px",
            color: "#111827",
            lineHeight: 1.2,
        }}
        >
        Welcome Back,{" "}
        <span style={{ color: "#9ca3af", fontWeight: 700 }}>Sujon</span>
        </h1>
    </div>

    {/* Right: controls */}
    <div
        style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        flexShrink: 0,
        }}
    >
        <DateRangeBadge />
        <AddWalletButton />
    </div>
    </header>
);
}
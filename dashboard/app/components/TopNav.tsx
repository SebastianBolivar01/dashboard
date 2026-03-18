"use client";

import { useState } from "react";

// ─── Icons ────────────────────────────────────────────────────────────────────
const SearchIcon = () => (
<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
</svg>
);

const BellIcon = () => (
<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
</svg>
);

// ─── Nav links ────────────────────────────────────────────────────────────────
const navLinks = ["Dashboard", "Reports", "Documents", "History", "Contacts"];

export default function TopNav() {
const [active, setActive] = useState("Dashboard");
const [hasNotif] = useState(true);

return (
    <nav
    style={{
        position: "fixed",
        top: 12,
        left: 12,
        right: 12,
        zIndex: 200,
        background: "#ffffff",
        borderRadius: "20px",
        border: "1px solid #ebebе6",
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        height: 56,
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        boxSizing: "border-box",
    }}
    >
    {/* Logo */}
    <div style={{ display: "flex", alignItems: "center", gap: "9px", minWidth: 160 }}>
        <div style={{
        width: 32,
        height: 32,
        borderRadius: "50%",
        background: "#1DB954",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        }}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="white">
            <path d="M12 3C7 3 3 7 3 12s4 9 9 9 9-4 9-9-4-9-9-9zm-1 13H9V8h2v8zm4 0h-2V8h2v8z" />
        </svg>
        </div>
        <span style={{
        fontWeight: 800,
        fontSize: "16px",
        color: "#111827",
        letterSpacing: "-0.4px",
        }}>
        Quixotic
        </span>
    </div>

    {/* Center nav links — dentro de una pastilla */}
    <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    }}>
        <div style={{
        display: "flex",
        alignItems: "center",
        background: "#f3f4f6",
        borderRadius: "50px",
        padding: "4px",
        gap: "2px",
        }}>
        {navLinks.map((link) => {
            const isActive = active === link;
            return (
            <button
                key={link}
                onClick={() => setActive(link)}
                style={{
                border: "none",
                background: isActive ? "#ffffff" : "transparent",
                padding: "7px 18px",
                borderRadius: "50px",
                fontSize: "14px",
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "#111827" : "#6b7280",
                cursor: "pointer",
                transition: "all 0.15s",
                boxShadow: isActive ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.color = "#111827";
                }
                }}
                onMouseLeave={(e) => {
                if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.color = "#6b7280";
                }
                }}
            >
                {link}
            </button>
            );
        })}
        </div>
    </div>

    {/* Right: search, bell, avatar */}
    <div style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        minWidth: 160,
        justifyContent: "flex-end",
    }}>
        {/* Search */}
        <button
        style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: "none",
            background: "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#6b7280",
            transition: "background 0.15s, color 0.15s",
        }}
        onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "#f3f4f6";
            (e.currentTarget as HTMLButtonElement).style.color = "#111827";
        }}
        onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            (e.currentTarget as HTMLButtonElement).style.color = "#6b7280";
        }}
        >
        <SearchIcon />
        </button>

        {/* Bell */}
        <button
        style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: "none",
            background: "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#6b7280",
            position: "relative",
            transition: "background 0.15s, color 0.15s",
        }}
        onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "#f3f4f6";
            (e.currentTarget as HTMLButtonElement).style.color = "#111827";
        }}
        onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            (e.currentTarget as HTMLButtonElement).style.color = "#6b7280";
        }}
        >
        <BellIcon />
        {hasNotif && (
            <span style={{
            position: "absolute",
            top: 7,
            right: 7,
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "#1DB954",
            border: "1.5px solid #fff",
            }} />
        )}
        </button>

        {/* Avatar */}
        <button
        style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: "2.5px solid #e5e7eb",
            background: "#d1fae5",
            cursor: "pointer",
            overflow: "hidden",
            padding: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "13px",
            fontWeight: 700,
            color: "#065f46",
            transition: "border-color 0.15s",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.borderColor = "#1DB954")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.borderColor = "#e5e7eb")}
        >
        S
        </button>
    </div>
    </nav>
);
}
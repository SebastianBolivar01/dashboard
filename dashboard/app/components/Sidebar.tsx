"use client";

import React, { useState } from "react";

// ─── Icons (inline SVG para no depender de librerías externas) ───────────────
const GridIcon = () => (
<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
</svg>
);

const ChartIcon = () => (
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
</svg>
);

const WalletIcon = () => (
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 12V8a2 2 0 0 0-2-2H6a2 2 0 0 1-2-2v0a2 2 0 0 1 2-2h12" />
    <path d="M4 6v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4" />
    <circle cx="18" cy="12" r="2" />
</svg>
);

const CardIcon = () => (
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
</svg>
);

const TransferIcon = () => (
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 3l4 4-4 4" />
    <path d="M3 7h18" />
    <path d="M7 21l-4-4 4-4" />
    <path d="M21 17H3" />
</svg>
);

const MailIcon = () => (
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
</svg>
);

const ClockIcon = () => (
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
</svg>
);

const SettingsIcon = () => (
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
</svg>
);

const LogoutIcon = () => (
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
</svg>
);

// ─── Logo Quixotic ────────────────────────────────────────────────────────────
const QuixoticLogo = () => (
<div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "36px", paddingLeft: "4px" }}>
    <div style={{
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#1a7a4a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    }}>
    {/* Leaf-like shape */}
    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
    </svg>
    </div>
    <span style={{ fontWeight: 700, fontSize: "17px", color: "#111", letterSpacing: "-0.3px" }}>
    Quixotic
    </span>
</div>
);

// ─── Nav Items ────────────────────────────────────────────────────────────────
const navItemsTop = [
{ id: "dashboard", icon: <GridIcon />, label: "Dashboard" },
{ id: "reports",   icon: <ChartIcon />, label: "Reports" },
{ id: "wallet",    icon: <WalletIcon />, label: "Wallet" },
{ id: "cards",     icon: <CardIcon />, label: "Cards" },
];

const navItemsMid = [
{ id: "transfer",  icon: <TransferIcon />, label: "Transfer" },
{ id: "messages",  icon: <MailIcon />, label: "Messages" },
{ id: "history",   icon: <ClockIcon />, label: "History" },
];

const bottomItems = [
{ id: "settings", icon: <SettingsIcon />, label: "Settings" },
{ id: "logout",   icon: <LogoutIcon />, label: "Logout" },
];

// ─── Estilos compartidos ──────────────────────────────────────────────────────
const pillCard: React.CSSProperties = {
background: "#ffffff",
borderRadius: "20px",
padding: "8px",
display: "flex",
flexDirection: "column",
alignItems: "center",
gap: "4px",
boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function Sidebar() {
const [active, setActive] = useState("dashboard");

const NavButton = ({
    item,
}: {
    item: { id: string; icon: React.ReactNode; label: string };
}) => {
    const isActive = active === item.id;
    return (
    <button
        onClick={() => setActive(item.id)}
        title={item.label}
        style={{
        width: 44,
        height: 44,
        borderRadius: "14px",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: isActive ? "#1DB954" : "transparent",
        color: isActive ? "#fff" : "#9ca3af",
        transition: "background 0.18s, color 0.18s, transform 0.12s",
        transform: isActive ? "scale(1.06)" : "scale(1)",
        flexShrink: 0,
        }}
        onMouseEnter={(e) => {
        if (!isActive) {
            (e.currentTarget as HTMLButtonElement).style.background = "#f0fdf4";
            (e.currentTarget as HTMLButtonElement).style.color = "#1DB954";
        }
        }}
        onMouseLeave={(e) => {
        if (!isActive) {
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            (e.currentTarget as HTMLButtonElement).style.color = "#9ca3af";
        }
        }}
    >
        {item.icon}
    </button>
    );
};

return (
    <aside
    style={{
        width: 70,
        height: "calc(100vh - 172px)",
        background: "transparent",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0",
        padding: "0",
        boxSizing: "border-box",
        position: "fixed",
        left: 12,
        top: 140,
        zIndex: 100,
    }}
    >
    {/* Pastilla 1 — primeros 4 items */}
    <div style={{ ...pillCard }}>
        {navItemsTop.map((item) => (
        <NavButton key={item.id} item={item} />
        ))}
    </div>

    {/* Pastilla 2 — siguientes 3 items */}
    <div style={{ ...pillCard, marginTop: "10px" }}>
        {navItemsMid.map((item) => (
        <NavButton key={item.id} item={item} />
        ))}
    </div>

    {/* Spacer flexible */}
    <div style={{ flex: 1 }} />

    {/* Pastilla 3 — Settings + Logout, pegada al fondo del contenedor */}
    <div style={{ ...pillCard }}>
        {bottomItems.map((item) => (
        <NavButton key={item.id} item={item} />
        ))}
    </div>
    </aside>
);
}
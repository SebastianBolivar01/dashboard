import type { Metadata } from "next";
import TopNav from "./components/TopNav";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import "./globals.css";

export const metadata: Metadata = { title: "Quixotic Dashboard" };

// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <TopNav />
        <div style={{
          display: "flex",
          background: "#E8E8E3",
          minHeight: "100vh",
          paddingTop: "80px",  // ← 56px altura + 12px top + 12px espacio
        }}>
          <Sidebar />
          <div style={{
            marginLeft: "94px",  // ← 70px sidebar + 12px left + 12px gap
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}>
            <Header />
            <main style={{ flex: 1 }}>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
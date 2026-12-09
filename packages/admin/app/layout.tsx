import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { AdminNav } from "./admin-nav";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const sans = Outfit({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Cine Reserve Admin",
  description: "Create and review movies and theaters for Cine Reserve.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`} style={{ fontFamily: "var(--font-sans), sans-serif" }}>
        <div className="shell">
          <aside className="rail">
            <p className="mark">Cine <span>Reserve</span></p>
            <p className="mark-sub">Admin</p>
            <AdminNav />
          </aside>
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}

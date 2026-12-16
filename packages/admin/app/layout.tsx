import { AntdRegistry } from "@ant-design/nextjs-registry";
import type { Metadata } from "next";
import { AntdProvider } from "@/components/antd-provider";
import { AdminNav } from "./admin-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cine Reserve Admin",
  description: "Create and review movies and theaters for Cine Reserve.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>
          <AntdProvider>
            <div className="shell">
              <aside className="rail">
                <p className="mark">Cine Reserve</p>
                <p className="mark-sub">Admin</p>
                <AdminNav />
              </aside>
              <main className="main">{children}</main>
            </div>
          </AntdProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}

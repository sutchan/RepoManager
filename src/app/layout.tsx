// src/app/layout.tsx v2.3.21
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Repo Manager · 让前端项目保持干净",
  description:
    "跨平台的本地仓库清理工具：7 项功能统一管理全局 node_modules 与项目缓存，危险操作二次确认，支持预演模式。",
  applicationName: "Repo Manager",
  keywords: ["Repo Manager", "node_modules", "仓库清理", "前端工具链", "Fyne", "Go"],
  openGraph: {
    title: "Repo Manager · 让前端项目保持干净",
    description: "7 项功能、三语界面、三平台单二进制；危险操作二次确认，先预演再执行。",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh" id="root-html">
      <body id="root-body" className="font-sans antialiased">
        <div id="app-shell" className="min-h-screen bg-background text-foreground">
          {children}
        </div>
      </body>
    </html>
  );
}

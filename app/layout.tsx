import type React from "react";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// 👇 NUEVA RUTA CORRECTA
import AgentforceChat from "@/components/ui/Agentforce";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Strategic Advisory & Business Consulting",
  description:
    "Professional services for business transformation and strategic growth",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        {/* 💬 Chat de Agentforce */}
        <AgentforceChat />
        <Analytics />
      </body>
    </html>
  );
}

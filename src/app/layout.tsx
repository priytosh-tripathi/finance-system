import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-num",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aura Finance — Track every asset, in full Aura",
  description:
    "A modern wealth & investment tracker. Unified portfolio across crypto, stocks, mutual funds and cash — with real-time P&L and beautiful analytics.",
  openGraph: {
    title: "Aura Finance",
    description: "Track investments, returns and net worth — in full Aura.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[color:var(--bg)] text-foreground">
        {children}
        <Toaster
          theme="dark"
          position="top-center"
          toastOptions={{
            style: {
              background: "var(--bg-elev-2)",
              border: "1px solid var(--border-strong)",
              color: "var(--foreground)",
            },
          }}
        />
      </body>
    </html>
  );
}

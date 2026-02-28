import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ledger Live — Wallet",
  description: "Ledger-style hardware wallet companion",
  applicationName: "Ledger Wallet",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icons/ledger-logo.png",
    apple: "/icons/ledger-logo.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Ledger Wallet",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1117",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0d1117] font-sans antialiased text-gray-100">
        {children}
      </body>
    </html>
  );
}

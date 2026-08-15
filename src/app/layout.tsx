import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trading School By Aurélien - Formation Trading Premium",
  description: "Plateforme de formation trading premium. Apprenez les stratégies, l'analyse technique, la gestion des risques et bien plus encore avec nos experts.",
  keywords: ["trading", "formation", "analyse technique", "gestion des risques", "forex", "crypto", "bourse"],
  authors: [{ name: "Aurélien" }],
  icons: {
    icon: "/logo-app.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

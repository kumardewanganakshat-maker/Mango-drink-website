import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Nano Banana | Future of Freshness",
  description: "Experience the premium scrollytelling journey of Nano Banana juice. Cold-pressed, never heated, pure farm to bottle liquid gold.",
  authors: [{ name: "Antigravity Creative Architect" }],
  openGraph: {
    title: "Nano Banana | Future of Freshness",
    description: "Experience the premium scrollytelling journey of Nano Banana juice. Cold-pressed, never heated, pure farm to bottle liquid gold.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

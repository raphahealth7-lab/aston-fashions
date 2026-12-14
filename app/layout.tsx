
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://aston-fashions.vercel.app"),

  title: {
    default: "Aston Fashions | Fashion Beyond Borders",
    template: "%s | Aston Fashions",
  },

  description:
    "Discover fashion beyond borders with Aston Fashions. Explore women's, men's and children's fashion, stylish collections and more. Proudly starting in Uganda, with a vision to serve customers worldwide.",

  applicationName: "Aston Fashions",

  keywords: [
    "Aston Fashions",
    "Aston Fashions Uganda",
    "online fashion Uganda",
    "women's fashion",
    "men's fashion",
    "children's fashion",
    "fashion beyond borders",
    "international fashion",
    "fashion collections",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Aston Fashions | Fashion Beyond Borders",
    description:
      "Explore fashion for every style. Proudly starting in Uganda, with a vision to serve customers worldwide.",
    url: "https://aston-fashions.vercel.app",
    siteName: "Aston Fashions",
    locale: "en_UG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Aston Fashions | Fashion Beyond Borders",
    description:
      "Discover your style with Aston Fashions. Fashion beyond borders, starting in Uganda.",
  },

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: "LWQu28MotPgIw8D5cV4c3luzpElTTDwT7Kjzh566hA8",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-UG">
      <body>{children}</body>
    </html>
  );
}

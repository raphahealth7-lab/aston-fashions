
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aston Fashions",
  description: "Discover your style with Aston Fashions.",
  verification: {
    google: "LWQu28MotPgIw8D5cV4c3luzpElTTDwT7Kjzh566hA8",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aston Fashions",
  description: "Discover your style with Aston Fashions."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

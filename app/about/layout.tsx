
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Aston Fashions | Fashion Beyond Borders",
  description:
    "Discover the story, vision and values of Aston Fashions, a Ugandan fashion brand with ambitions to connect style, creativity and individuality with the world.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Aston Fashions",
    description:
      "Learn about our story, our vision and our journey from Uganda to the world.",
    url: "https://aston-fashions.vercel.app/about",
    siteName: "Aston Fashions",
    type: "website",
  },
};
  
export default function AboutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}

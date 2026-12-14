
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Aston Fashions | Get in Touch",
  description:
    "Get in touch with Aston Fashions for customer support, business enquiries and information about our fashion brand, proudly starting in Uganda.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Aston Fashions",
    description:
      "Connect with Aston Fashions for customer support and business enquiries.",
    url: "https://aston-fashions.vercel.app/contact",
    siteName: "Aston Fashions",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}

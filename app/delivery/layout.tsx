
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delivery, Returns and Refunds | Aston Fashions",
  description:
    "Learn about Aston Fashions' planned delivery, returns, exchanges and refund information for customers in Uganda and international markets.",
  alternates: {
    canonical: "/delivery",
  },
  openGraph: {
    title: "Delivery and Returns | Aston Fashions",
    description:
      "Find delivery, returns and refund information from Aston Fashions.",
    url: "https://aston-fashions.vercel.app/delivery",
    siteName: "Aston Fashions",
    type: "website",
  },
};

export default function DeliveryLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}

import type { Metadata } from "next";
import { Source_Serif_4, DM_Sans } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-display-family",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body-family",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pro-Star Painters | Hamilton's Trusted Residential Painters",
  description:
    "Pro-Star Painters delivers quality interior and exterior residential painting across Hamilton. Referred by realtors, praised for craftsmanship. 5-star rated.",
  openGraph: {
    title: "Pro-Star Painters | Hamilton Area Residential Painting",
    description:
      "Quality interior and exterior painting in Hamilton. Realtors refer their clients to Pro-Star. 5-star workmanship.",
    images: ["/images/photo1.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}

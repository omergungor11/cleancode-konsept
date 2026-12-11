import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "lenis/dist/lenis.css";

const zimula = localFont({
  src: [
    { path: "../public/fonts/ZimulaStandard-Regular.woff2", weight: "400" },
    { path: "../public/fonts/ZimulaStandard-Medium.woff2", weight: "500" },
    { path: "../public/fonts/ZimulaStandard-SemiBold.woff2", weight: "600" },
  ],
  variable: "--font-zimula",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clleancode — Agency Partnerships & White-Label Delivery",
  description:
    "Your digital execution partner for strategy, design and technology. White-label delivery for agencies and product teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={zimula.variable}>
      <body>{children}</body>
    </html>
  );
}

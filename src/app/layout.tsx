import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/dm-sans";
import "./globals.css";

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
);

export const metadata: Metadata = {
  // Next.js adds basePath to generated metadata routes itself.
  metadataBase: new URL(siteUrl.origin),
  title: "Chinmay Anmulwar | Electrical Engineering & Intelligent Systems",
  description:
    "Electrical engineering student in Nagpur working across embedded systems, renewable energy, hardware, and applied AI. Explore Chinmay Anmulwar’s engineering projects and VNIT research experience.",
  openGraph: {
    title: "Chinmay Anmulwar | Electrical Engineering Portfolio",
    description:
      "My projects, research internships, and work with embedded systems, renewable energy, and applied AI.",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

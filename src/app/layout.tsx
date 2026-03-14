import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thomas Sesler — Product Designer & Web Developer",
  description:
    "Thomas Sesler is a product designer and web developer based in Erie, PA. Design portfolio at straydesign.co. Web design agency at straywebdesign.co.",
  metadataBase: new URL("https://thomas-sesler.xyz"),
  openGraph: {
    title: "Thomas Sesler — Product Designer & Web Developer",
    description:
      "Product designer and web developer based in Erie, PA.",
    url: "https://thomas-sesler.xyz",
    siteName: "Thomas Sesler",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Thomas Sesler — Product Designer & Web Developer",
    description:
      "Product designer and web developer based in Erie, PA.",
  },
  alternates: {
    canonical: "https://thomas-sesler.xyz",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

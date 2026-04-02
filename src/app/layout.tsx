import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Gumcraft — Digital Marketplace",
    template: "%s | Gumcraft",
  },
  description:
    "Digital products marketplace for creators selling ebooks, courses, UI kits, and templates. Features instant download, creator profiles, and revenue analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} font-[var(--font-geist)] antialiased`}>
        {children}
      </body>
    </html>
  );
}

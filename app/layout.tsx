import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeFinderMap",
  description: "Interactive map application for finding your next home",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full w-full m-0">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Kumar — AI & Backend Systems Engineer",
  description: "Dev Kumar builds applied-AI products, distributed inference workflows, backend APIs, and trustworthy product-insight systems.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

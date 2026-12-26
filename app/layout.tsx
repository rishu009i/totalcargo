import type { Metadata } from "next";
import { siteTitle, siteDescription } from "../frontend/content/site";
import "../frontend/styles/index.css";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  icons: { icon: "/favicon.svg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}

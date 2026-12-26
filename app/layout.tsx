import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Totalcargo | Truck booking by Fast Logistics",
  description: "Plan a truck shipment across India. Compare freight estimates, request a truck and track your shipment with Totalcargo by Fast Logistics.",
  icons: { icon: "/favicon.svg" },
};
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en-IN"><body>{children}</body></html>;
}

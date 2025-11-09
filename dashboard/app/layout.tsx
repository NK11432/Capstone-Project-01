import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bridging the Digital Divide - Dashboard",
  description: "Secure Satellite Internet Dashboard for Rural Communities",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

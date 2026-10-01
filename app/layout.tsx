import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Linkdeck — Start with links. Grow into a website.",
  description: "A modern, developer-friendly, widget-based Link-in-Bio platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}

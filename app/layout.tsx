import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Linkdeck: Start with links. Grow into a website.",
  description: "A modern, developer-friendly, widget-based Link-in-Bio platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body
        className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-background text-foreground antialiased font-sans selection:bg-foreground selection:text-background`}
      >
        {children}
      </body>
    </html>
  );
}

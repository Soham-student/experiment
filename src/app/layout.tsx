import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IRIS | Intelligence, Engineered Beautifully",
  description: "Advancing innovation through research, intelligent systems, and beautifully engineered experiences.",
  keywords: ["IRIS", "Artificial Intelligence", "Neural Processing", "Research Platform", "Creative Technology"],
  authors: [{ name: "IRIS Labs" }],
  openGraph: {
    title: "IRIS | Intelligence, Engineered Beautifully",
    description: "Advancing innovation through research, intelligent systems, and beautifully engineered experiences.",
    url: "https://iris.tech",
    siteName: "IRIS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IRIS | Intelligence, Engineered Beautifully",
    description: "Advancing innovation through research, intelligent systems, and beautifully engineered experiences.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ backgroundColor: "#050505" }}
    >
      <body className="min-h-full bg-background text-foreground selection:bg-iris-950 selection:text-iris-100">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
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
  title: {
    default: "Stark Nigeria | Thoughtful software for ambitious organisations",
    template: "%s | Stark Nigeria",
  },
  description:
    "Stark Nigeria is an independent software engineering and digital product studio. We build custom web and mobile applications, cybersecurity systems and connected products for ambitious organisations.",
  keywords: [
    "Stark Nigeria",
    "custom software development Nigeria",
    "web application development",
    "mobile app development",
    "cybersecurity",
    "IoT development",
    "digital product studio",
  ],
  authors: [{ name: "Stark Nigeria Limited" }],
  creator: "Stark Nigeria Limited",
  publisher: "Stark Nigeria Limited",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Stark Nigeria | Thoughtful software for ambitious organisations",
    description:
      "We turn ambitious ideas into software your customers love and your business can grow on.",
    url: "https://starknigeria.com",
    siteName: "Stark Nigeria",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stark Nigeria | Thoughtful software for ambitious organisations",
    description:
      "We turn ambitious ideas into software your customers love and your business can grow on.",
    creator: "@starknigeria",
  },
  icons: {
    icon: "/stark-mark.svg",
    shortcut: "/stark-mark.svg",
  },
  metadataBase: new URL("https://starknigeria.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

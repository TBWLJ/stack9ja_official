import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Stack9ja | Build. Launch. Scale.",
    template: "%s | Stack9ja",
  },
  description:
    "Stack9ja is a digital product and software studio working across Canada and Nigeria. We build custom websites, e-commerce, web and mobile applications, business software, cloud systems and connected products.",
  keywords: [
    "Stack9ja",
    "custom software development Nigeria",
    "custom software development Canada",
    "web application development",
    "mobile app development",
    "e-commerce development",
    "cloud systems",
    "software maintenance",
    "cybersecurity",
    "IoT development",
    "digital product studio",
  ],
  authors: [{ name: "Stack9ja" }],
  creator: "Stack9ja",
  publisher: "Stack9ja",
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
    title: "Stack9ja | Build. Launch. Scale.",
    description:
      "We build custom software, web and mobile applications, e-commerce and connected systems that help businesses grow.",
    url: "https://stack9ja.com.ng",
    siteName: "Stack9ja",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stack9ja | Build. Launch. Scale.",
    description:
      "We build custom software, web and mobile applications, e-commerce and connected systems that help businesses grow.",
    creator: "@stack9ja",
  },
  icons: {
    icon: "/stack9ja-mark.svg",
    shortcut: "/stack9ja-mark.svg",
  },
  metadataBase: new URL("https://stack9ja.com.ng"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "GBPC - Trusted, Transparent, British",
  description: "GBPC is a fully-backed digital version of the British Pound, built for institutions, fintech, and everyday users. Send Pounds as easily as a text.",
  keywords: ["GBPC", "British Pound", "Digital Currency", "Stablecoin", "Cryptocurrency", "Fintech", "Blockchain", "UK", "Sterling"],
  authors: [{ name: "GBPC Team" }],
  creator: "GBPC",
  publisher: "GBPC",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://thegbpc.com",
    title: "GBPC - Trusted, Transparent, British",
    description: "GBPC is a fully-backed digital version of the British Pound, built for institutions, fintech, and everyday users.",
    siteName: "GBPC",
    images: [
      {
        url: "/images/gbpc_coin.png",
        width: 1200,
        height: 630,
        alt: "GBPC - Digital British Pound",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GBPC - Trusted, Transparent, British",
    description: "GBPC is a fully-backed digital version of the British Pound, built for institutions, fintech, and everyday users.",
    images: ["/images/gbpc_coin.png"],
    creator: "@GBPC",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "256x256", type: "image/x-icon" },
      { url: "/images/gbpc_coin.png" }
    ],
    apple: [
      { url: "/images/gbpc_coin.png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

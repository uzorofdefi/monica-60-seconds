
import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "60 SECONDS | The Year That Almost Slipped Away",

  description:
    "Five years of hard work. Twenty minutes of uncertainty. One minute that changed everything. An interactive cinematic experience inspired by Monica.",

  applicationName: "60 SECONDS",

  authors: [{ name: "Uzor" }],
  creator: "Uzor",

  keywords: [
    "Monica",
    "Monica Creator Challenge",
    "60 Seconds",
    "The Art of the Unexpected",
    "Interactive Storytelling",
    "Crypto to Naira",
    "Nigeria",
    "Digital Experience",
    "Uzor",
  ],

  robots: {
    index: true,
    follow: true,
  },

 icons: {
  icon: "/brand/favicon.svg",
},

  openGraph: {
    title: "60 SECONDS — The Year That Almost Slipped Away",

    description:
      "Five years. Twenty minutes. One unexpected solution. Experience an interactive cinematic story inspired by Monica.",

    siteName: "60 SECONDS",
    locale: "en_NG",
    type: "website",

    images: [
      {
        url: "/brand/social-preview.png",
        width: 1200,
        height: 630,
        alt: "60 Seconds — The Year That Almost Slipped Away",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "60 SECONDS — The Year That Almost Slipped Away",
    description:
      "Five years of hard work. Twenty minutes of uncertainty. One minute that changed everything.",
    creator: "@uzor_of_defi",
    images: ["/brand/social-preview.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D2B17",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={outfit.variable}>
        {children}
      </body>
    </html>
  );
}

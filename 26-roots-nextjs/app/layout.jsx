import "./globals.css";

const siteUrl = "https://www.26rootshci.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "26 Roots Handcrafted Instruments — Hand-Built Bass Guitars, Nashville TN",
    template: "%s | 26 Roots Handcrafted Instruments",
  },
  description:
    "Handcrafted bass guitars built one at a time in Nashville, Tennessee by William Lowrimore. Original 36-inch scale 5-string designs, exotic tops over laminate, custom builds. Memphis roots. Nashville built.",
  keywords: [
    "handcrafted bass guitar",
    "custom bass guitar Nashville",
    "luthier Nashville Tennessee",
    "5-string bass",
    "36 inch scale bass",
    "handmade bass guitar",
    "26 Roots",
  ],
  authors: [{ name: "William Lowrimore" }],
  creator: "26 Roots Handcrafted Instruments",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "26 Roots Handcrafted Instruments",
    title: "26 Roots Handcrafted Instruments — Built by hand. Rooted in the music.",
    description:
      "Handcrafted bass guitars from Nashville, Tennessee — designed, carved, and finished one at a time. Join the build list for finished instruments and custom build slots.",
    images: [
      {
        url: "/images/walnut-5string.webp",
        width: 1200,
        height: 900,
        alt: "26 Roots 5-string bass design rendering with figured walnut top",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "26 Roots Handcrafted Instruments",
    description:
      "Hand-built bass guitars, Nashville TN. Memphis roots. Nashville built.",
    images: ["/images/walnut-5string.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "26 Roots Handcrafted Instruments",
  description:
    "Handcrafted bass guitars built one at a time in Nashville, Tennessee.",
  url: siteUrl,
  founder: { "@type": "Person", name: "William Lowrimore" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nashville",
    addressRegion: "TN",
    addressCountry: "US",
  },
  sameAs: [
    "https://www.facebook.com/26rootshci",
    "https://www.instagram.com/26rootshci",
    "https://www.tiktok.com/@26rootshci",
    "https://www.youtube.com/@26rootshci",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

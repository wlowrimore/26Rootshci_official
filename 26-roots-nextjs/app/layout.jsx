import "./globals.css";

export const metadata = {
  title: "26 Roots Handcrafted Instruments — Hand-Built Bass Guitars, Nashville TN",
  description:
    "Handcrafted bass guitars built one at a time in Nashville, Tennessee. Memphis roots. Nashville built.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

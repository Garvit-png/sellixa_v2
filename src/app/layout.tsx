import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Display font — editorial, high-contrast thin strokes
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sellixa Creator Sprint 2027 | 45-Day Creator Bootcamp at Rishihood",
  description:
    "Join 50 Rishihood students in a 45-day creator bootcamp. Learn, build, grow – and get paid. Applications close 10 Jan 2027. Fee: ₹1,499.",
  keywords: ["creator", "bootcamp", "rishihood", "sellixa", "content creation"],
  authors: [{ name: "Sellixa" }],
  openGraph: {
    title: "Sellixa Creator Sprint 2027",
    description: "45-day creator bootcamp. Applications close 10 Jan 2027.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="antialiased">
        {children}
        
        {/* Dev warning for missing content */}
        {process.env.NODE_ENV === "development" && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                console.log("%c🚀 Sellixa Creator Sprint 2027", "font-size: 20px; font-weight: bold; color: #d4af37;");
                console.log("%c⚠️ Dev Mode: Some content is using placeholders", "color: #f59e0b;");
                console.log("Check CONTENT_TODO.md for missing items");
              `,
            }}
          />
        )}
      </body>
    </html>
  );
}

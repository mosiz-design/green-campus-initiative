import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Green Campus Initiative | Empowering Youth for a Sustainable Africa",
    template: "%s | Green Campus Initiative",
  },
  description:
    "Green Campus Initiative (GCI) is a youth-led sustainability platform promoting environmental consciousness, climate action, and green innovation across tertiary institutions in Africa.",
  keywords: [
    "Green Campus Initiative",
    "GCI",
    "sustainability",
    "climate action",
    "environmental education",
    "youth leadership",
    "green campuses",
    "Africa",
  ],
  authors: [{ name: "Green Campus Initiative" }],
  openGraph: {
    title: "Green Campus Initiative",
    description:
      "Empowering youth-led environmental sustainability across African tertiary institutions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Green Campus Initiative",
    description:
      "Youth-led environmental sustainability across African tertiary institutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} bg-background text-foreground antialiased`}
      >
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}

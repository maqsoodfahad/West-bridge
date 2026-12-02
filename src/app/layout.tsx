import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/providers/MotionProvider";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Westbridge Value Partners | Licensing Business Data to AI Partners",
    template: "%s | Westbridge Value Partners",
  },
  description:
    "Westbridge Value Partners introduces established businesses to specialist data partners who may license existing operational records — emails, documents, CRM, project and technical files — for AI development. Check your eligibility in around 10 minutes.",
  keywords: [
    "business data licensing",
    "AI training data",
    "operational data licensing",
    "licence business data to AI companies",
    "data partner introductions",
    "enterprise data monetisation",
  ],
  openGraph: {
    title: "Westbridge Value Partners | Licensing Business Data to AI Partners",
    description:
      "Westbridge Value Partners introduces established businesses to specialist data partners who may license existing operational records — emails, documents, CRM, project and technical files — for AI development. Check your eligibility in around 10 minutes.",
    type: "website",
    locale: "en_GB",
    siteName: "Westbridge Value Partners Limited",
  },
  twitter: {
    card: "summary_large_image",
    title: "Westbridge Value Partners | Licensing Business Data to AI Partners",
    description:
      "Westbridge Value Partners introduces established businesses to specialist data partners who may license existing operational records for AI development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0E17",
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
      lang="en-GB"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F5] text-[#0A0E17]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

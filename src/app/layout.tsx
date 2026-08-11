import type { Metadata } from "next";
import { Inter_Tight, Sora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-heading" });
const sora = Sora({ subsets: ["latin"], variable: "--font-accent" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "ETJ International | Trusted Export Partner From India",
  description: "ETJ International delivers reliable sourcing, export coordination, product supply, and international logistics support for global buyers.",
  keywords: "India export, global sourcing, export logistics, B2B trade, Indian manufacturer, export compliance, international buyers",
  icons: {
    icon: "/favicon-solid.png",
  },
  openGraph: {
    title: "ETJ International | Trusted Export Partner From India",
    description: "Reliable sourcing, export coordination, and international logistics support.",
    url: "https://etjinternational.com",
    siteName: "ETJ International",
    images: [
      {
        url: "https://images.unsplash.com/photo-1586528116311-ad8ed745d433?q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "ETJ International Export Operations",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", jakarta.variable, interTight.variable, sora.variable)}>
      <body className={cn(jakarta.className, "min-h-screen flex flex-col antialiased selection:bg-blue-100 selection:text-blue-900")}>
        <TooltipProvider>
          <Navbar />
          <main className="flex-1 w-full relative">
            {children}
          </main>
          <Footer />
        </TooltipProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}

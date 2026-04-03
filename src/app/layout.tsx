import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { ShieldCheck, Anchor, Verified } from 'lucide-react';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ETJ EXIM Platform",
  description: "Enterprise-Grade Import/Export Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={inter.className}>
        <AuthProvider>
          <TooltipProvider>
            <div className="min-h-screen bg-zinc-50 flex flex-col">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />

          </div>
        </TooltipProvider>
      </AuthProvider>
      </body>
    </html>
  );
}

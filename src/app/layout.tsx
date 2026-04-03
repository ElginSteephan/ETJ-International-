import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { ShieldCheck, Anchor, Verified } from 'lucide-react';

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
            <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
              <div className="container flex h-16 items-center justify-between mx-auto px-4">
                <div className="font-bold text-2xl tracking-tight text-zinc-900">
                  ETJ <span className="text-primary">EXIM</span>
                </div>
              </div>
            </header>
            <main className="flex-1">
              {children}
            </main>
            
            {/* Global Trust Footer / Phase 7 implementation */}
            <footer className="border-t bg-white mt-auto py-6 text-sm text-zinc-500">
              <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                 <div className="flex items-center gap-6">
                    <span className="flex items-center gap-1.5 font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shadow-sm transition-all hover:scale-105 cursor-default">
                       <ShieldCheck className="w-4 h-4" /> IEC Verified
                    </span>
                    <span className="flex items-center gap-1.5 font-medium text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200 shadow-sm transition-all hover:scale-105 cursor-default">
                       <Verified className="w-4 h-4" /> GST Compliant
                    </span>
                 </div>
                 <div className="flex items-center gap-2 cursor-pointer hover:text-zinc-800 transition-colors">
                    <Anchor className="w-4 h-4 text-zinc-400" />
                    <span>Over <strong>10,000+</strong> shipments managed globally</span>
                 </div>
              </div>
            </footer>

          </div>
        </TooltipProvider>
      </AuthProvider>
      </body>
    </html>
  );
}

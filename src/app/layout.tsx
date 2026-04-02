import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
import { cn } from "@/lib/utils";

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
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}

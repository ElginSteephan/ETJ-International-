"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHomePage = pathname === '/';
  const isNavSolid = isScrolled || !isHomePage;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Markets", href: "/markets" },
    { name: "Certifications", href: "/certifications" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isNavSolid
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-zinc-200 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className={`flex items-center gap-2 group z-50 transition-all duration-300 ${!isNavSolid ? "bg-white/95 rounded-full p-1 pr-4 shadow-sm hover:scale-105" : "hover:scale-105"}`}>
          <div className="flex items-center justify-center bg-white rounded-full p-0.5">
            <Image 
              src="/logo-circle.png" 
              alt="ETJ International Logo" 
              width={40}
              height={40}
              priority
              className="object-contain transition-all duration-300 h-8 w-8 sm:h-9 sm:w-9"
            />
          </div>
          <span className="font-heading font-bold text-lg sm:text-xl tracking-tight transition-colors duration-300">
            <span className="text-[#C19B4C]">ETJ</span>
            <span className="ml-1 text-primary">International</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  isActive 
                    ? "text-accent font-semibold" 
                    : isNavSolid 
                      ? "text-zinc-600" 
                      : "text-white/90"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link href="/rfq">
            <Button className="bg-accent hover:bg-accent/90 text-white shadow-lg font-semibold rounded-sm px-6">
              Request Quotation
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`lg:hidden z-50 p-2 ${isNavSolid || mobileMenuOpen ? "text-primary" : "text-white"}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-0 left-0 w-full h-screen bg-white flex flex-col pt-24 px-6 z-40 overflow-y-auto"
              >
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-2xl font-heading font-semibold flex items-center justify-between border-b border-zinc-100 pb-4 ${
                        isActive ? "text-accent" : "text-primary"
                      }`}
                    >
                      {link.name}
                      <ChevronRight className={isActive ? "text-accent" : "text-zinc-300"} />
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-auto pb-12 flex flex-col gap-4">
                <Link href="/rfq" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full h-14 text-lg bg-accent hover:bg-accent/90 text-white">Request Quotation</Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

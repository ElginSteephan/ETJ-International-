import Link from "next/link";
import { ShieldCheck, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-zinc-950 text-zinc-300 py-12 pb-6 border-t border-zinc-800">
      <div className="container mx-auto max-w-7xl px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl tracking-tight text-white">
              ETJ International
            </span>
          </Link>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-sm">
            Empowering global trade through seamless logistics, verified sourcing, and transparent supply chain management.
          </p>
          <div className="flex items-center gap-2 text-blue-400 bg-blue-900/20 w-fit px-3 py-1.5 rounded-full border border-blue-900/50 mt-4">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs font-semibold">IEC Verified Entity</span>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Solutions</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-blue-400 transition">Ocean Freight</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Air Cargo</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Customs Clearance</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">RFQ Sourcing</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:text-blue-400 transition">About Us</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Careers</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Contact</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Partners</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-zinc-500 mt-0.5" />
              <span>123 Global Trade Block,<br />Mumbai, MH 400001, India</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-zinc-500" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-zinc-500" />
              <span>operations@etj-exim.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 border-t border-zinc-800 pt-6 mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-zinc-500">
          &copy; {new Date().getFullYear()} ETJ International. All rights reserved.
        </p>
        <div className="flex gap-4 text-xs text-zinc-500">
          <Link href="#" className="hover:text-white transition">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

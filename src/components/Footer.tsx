import Link from "next/link";
import { ShieldCheck, Anchor, Globe, Mail, Phone, MapPin } from "lucide-react";

const FacebookIcon = ({size}: {size: number}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const TwitterIcon = ({size}: {size: number}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>;
const LinkedinIcon = ({size}: {size: number}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
const InstagramIcon = ({size}: {size: number}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>;

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 border-t border-primary/20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Company Overview */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group inline-flex transition-transform hover:scale-105">
              <div className="bg-white/95 p-1 rounded-full shadow-md">
                <img 
                  src="/logo-circle.png" 
                  alt="ETJ International Logo" 
                  className="h-12 w-12 object-contain"
                />
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight">
                <span className="text-[#C19B4C]">ETJ</span>
                <span className="ml-1.5 text-white">International</span>
              </span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed">
              ETJ International is a premier export company based in India, facilitating seamless global trade, reliable product sourcing, and end-to-end logistics solutions for international buyers.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-colors"><LinkedinIcon size={16} /></Link>
              <Link href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-colors"><TwitterIcon size={16} /></Link>
              <Link href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-colors"><FacebookIcon size={16} /></Link>
              <Link href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-colors"><InstagramIcon size={16} /></Link>
            </div>
          </div>

          {/* Column 2: Export Categories */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 flex items-center gap-2"><Anchor size={18} className="text-accent" /> Export Categories</h3>
            <ul className="space-y-3">
              <li><Link href="/products/agriculture" className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full"></span> Agricultural Products</Link></li>
              <li><Link href="/products/spices" className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full"></span> Premium Spices</Link></li>
              <li><Link href="/products/coconut" className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full"></span> Coconut Derivatives</Link></li>
              <li><Link href="/products/industrial" className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full"></span> Industrial Materials</Link></li>
              <li><Link href="/products/consumer" className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-accent rounded-full"></span> Consumer Goods</Link></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 flex items-center gap-2"><Globe size={18} className="text-accent" /> Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-zinc-400 hover:text-white transition-colors">About Company</Link></li>
              <li><Link href="/certifications" className="text-sm text-zinc-400 hover:text-white transition-colors">Licenses & Certifications</Link></li>
              <li><Link href="/markets" className="text-sm text-zinc-400 hover:text-white transition-colors">Global Export Markets</Link></li>
              <li><Link href="/gallery" className="text-sm text-zinc-400 hover:text-white transition-colors">Operational Gallery</Link></li>
              <li><Link href="/rfq" className="text-sm text-zinc-400 hover:text-white transition-colors">Request Quotation (RFQ)</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 flex items-center gap-2"><ShieldCheck size={18} className="text-accent" /> Contact Office</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent mt-1 shrink-0" />
                <span className="text-sm text-zinc-400">123 Export Trade Zone,<br/>Industrial Park Phase II,<br/>Mumbai, India 400001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent shrink-0" />
                <span className="text-sm text-zinc-400">+91 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent shrink-0" />
                <span className="text-sm text-zinc-400">exports@etjinternational.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} ETJ International. All rights reserved. 
            <span className="mx-2">|</span> 
            IEC Code: 0123456789
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-zinc-500 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-zinc-500 hover:text-white transition-colors">Terms of Trade</Link>
            <Link href="/compliance" className="text-xs text-zinc-500 hover:text-white transition-colors">Export Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

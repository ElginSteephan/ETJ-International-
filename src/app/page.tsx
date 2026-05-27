"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ShieldCheck, Globe, Anchor, CheckCircle, PackageCheck, BarChart3, Clock, BadgeCheck, FileText, Map, Award, Users } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function Home() {
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* 1. PREMIUM HERO SECTION */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-primary pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply z-10" />
          <Image 
            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2000" 
            alt="Export Operations" 
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 max-w-7xl">
          <motion.div 
            initial="hidden" animate="visible" variants={fadeUpVariant}
            className="max-w-3xl space-y-8"
          >
            <div className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold text-accent bg-accent/10 border border-accent/20 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-accent mr-2 animate-pulse"></span>
              Govt. of India Recognized Export House
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-extrabold text-white leading-tight tracking-tight">
              Trusted Export Partner <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-400">From India</span>
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-300 font-light max-w-2xl leading-relaxed">
              ETJ International delivers reliable sourcing, export coordination, product supply, and international logistics support for global buyers. We bridge the gap between Indian manufacturing and global markets.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/products">
                <Button size="lg" className="h-14 px-8 text-lg bg-accent hover:bg-accent/90 text-white font-semibold w-full sm:w-auto transition-transform hover:scale-105 shadow-xl shadow-accent/20">
                  Explore Product Catalog <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/rfq">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg bg-white/5 text-white border-white/20 hover:bg-white/10 w-full sm:w-auto font-semibold">
                  Request Quotation
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/10 mt-12">
              <div>
                <div className="text-3xl md:text-4xl font-heading font-bold text-white">25+</div>
                <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mt-1">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-heading font-bold text-white">40+</div>
                <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mt-1">Countries Served</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-heading font-bold text-accent">10k+</div>
                <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mt-1">Shipments Delivered</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST INDICATORS SECTION */}
      <section className="py-12 bg-white border-b border-zinc-100 relative z-30 -mt-8 mx-4 md:mx-auto max-w-7xl rounded-xl shadow-xl">
        <div className="container px-6">
          <div className="flex flex-wrap justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-primary" />
              <div>
                <div className="text-sm font-bold text-zinc-900">IEC Certified</div>
                <div className="text-xs text-zinc-500">Import Export Code</div>
              </div>
            </div>
            <div className="w-px h-12 bg-zinc-200 hidden md:block"></div>
            <div className="flex items-center gap-3">
              <BadgeCheck className="w-8 h-8 text-primary" />
              <div>
                <div className="text-sm font-bold text-zinc-900">ISO 9001:2015</div>
                <div className="text-xs text-zinc-500">Quality Management</div>
              </div>
            </div>
            <div className="w-px h-12 bg-zinc-200 hidden md:block"></div>
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-primary" />
              <div>
                <div className="text-sm font-bold text-zinc-900">GST Registered</div>
                <div className="text-xs text-zinc-500">Govt. of India</div>
              </div>
            </div>
            <div className="w-px h-12 bg-zinc-200 hidden lg:block"></div>
            <div className="flex items-center gap-3">
              <Globe className="w-8 h-8 text-primary" />
              <div>
                <div className="text-sm font-bold text-zinc-900">FIEO Member</div>
                <div className="text-xs text-zinc-500">Export Organization</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT COMPANY SECTION */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
              className="space-y-6"
            >
              <div className="text-accent font-bold tracking-wider uppercase text-sm">About ETJ International</div>
              <h2 className="text-4xl font-heading font-extrabold text-primary leading-tight">
                Empowering Global Supply Chains from India
              </h2>
              <p className="text-lg text-zinc-600 leading-relaxed">
                We are a dedicated export house managing the end-to-end sourcing, quality control, and logistics of Indian products for international buyers. Our mission is to provide operational transparency and guaranteed compliance for every shipment.
              </p>
              <ul className="space-y-4 pt-4">
                {['Direct access to certified Indian manufacturers', 'Stringent quality inspection protocols', 'Complete export documentation & customs clearance', 'Dedicated account managers for global buyers'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-accent shrink-0" />
                    <span className="text-zinc-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-6">
                <Link href="/about">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">Learn More About Us</Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="relative"
            >
              <Image 
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1000" 
                alt="Warehouse Operations" 
                width={1000}
                height={667}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-xl shadow-xl hidden md:block border border-zinc-100">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-full"><Anchor className="w-8 h-8 text-primary" /></div>
                  <div>
                    <div className="text-2xl font-bold text-primary">100%</div>
                    <div className="text-sm font-medium text-zinc-500">Export Compliance</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATALOG SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-extrabold text-primary">Premium Export Categories</h2>
            <p className="mt-4 text-lg text-zinc-600">Sourced from certified manufacturers, processed to international standards, and ready for global shipment.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Agricultural Products", img: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=600", desc: "Rice, Wheat, Pulses" },
              { title: "Premium Spices", img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600", desc: "Cardamom, Pepper, Turmeric" },
              { title: "Coconut Derivatives", img: "https://images.unsplash.com/photo-1550254478-ead40cc54513?q=80&w=600", desc: "Coir, Shell Charcoal, Oil" },
              { title: "Industrial Materials", img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600", desc: "Metals, Minerals, Chemicals" },
              { title: "Construction Materials", img: "/images/construction_materials_1779866887858.png", desc: "Granite, Ceramics, Cement" },
              { title: "Consumer Goods", img: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=600", desc: "Textiles, Handicrafts, Apparel" }
            ].map((cat, idx) => (
              <motion.div 
                key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
                className="group relative rounded-2xl overflow-hidden border border-zinc-200 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors z-10" />
                  <Image src={cat.img} alt={cat.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 bg-white relative z-20">
                  <h3 className="text-xl font-bold text-primary mb-2">{cat.title}</h3>
                  <p className="text-zinc-500 text-sm mb-4">{cat.desc}</p>
                  <div className="flex justify-between items-center border-t border-zinc-100 pt-4">
                    <span className="text-xs font-semibold text-zinc-400 uppercase">Bulk Export</span>
                    <Link href={`/products/${cat.title.toLowerCase().replace(/ /g, '-')}`} className="text-accent font-medium text-sm hover:underline flex items-center">
                      View Specs <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8">View Full Catalog</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. EXPORT WORKFLOW SECTION */}
      <section className="py-16 md:py-24 bg-primary text-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-extrabold text-white">Our Operational Workflow</h2>
            <p className="mt-4 text-lg text-zinc-300">A streamlined process guaranteeing product quality, compliance, and timely global delivery.</p>
          </div>
          
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: "01", title: "Inquiry & RFQ", desc: "Submit requirements. We provide a transparent landed cost quote." },
                { step: "02", title: "Sourcing & QA", desc: "We procure from vetted suppliers and conduct rigorous quality inspections." },
                { step: "03", title: "Documentation", desc: "Handling all customs, insurance, and export compliance paperwork." },
                { step: "04", title: "Global Logistics", desc: "Secure loading, freight booking, and delivery to your destination port." }
              ].map((item, idx) => (
                <div key={idx} className="bg-primary/50 backdrop-blur-sm border border-white/10 p-8 rounded-2xl relative group hover:bg-white/5 transition-colors">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-bold text-xl mb-6 shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. RFQ CTA SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="bg-secondary rounded-3xl p-8 md:p-16 text-center border border-zinc-200 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-primary mb-6">Ready to source from India?</h2>
              <p className="text-xl text-zinc-600 mb-10 max-w-2xl mx-auto">
                Submit your product requirements and let our enterprise platform calculate your optimal sourcing and logistics strategy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/rfq">
                  <Button size="lg" className="h-16 px-10 text-lg bg-accent hover:bg-accent/90 text-white font-semibold shadow-xl shadow-accent/20 transition-transform hover:scale-105 rounded-full">
                    Start Your Inquiry <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="h-16 px-10 text-lg border-primary text-primary hover:bg-primary/5 font-semibold rounded-full">
                    Contact Sales Team
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

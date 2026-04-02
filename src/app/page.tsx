import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Box, ShieldCheck, Globe, TrendingUp, Anchor, CheckCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative px-4 pt-24 pb-32 sm:px-6 lg:px-8 overflow-hidden bg-zinc-900 border-b border-zinc-800">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-purple-900/20 -z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8ed716d40a?q=80&w=2070')] bg-cover bg-center opacity-10 mix-blend-overlay -z-10" />
        
        <div className="max-w-5xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold text-blue-300 bg-blue-900/30 border border-blue-800/50">
            <span className="flex h-2 w-2 rounded-full bg-blue-400 mr-2 animate-pulse"></span>
            ETJ International — Premium Import-Export Management
          </div>
          
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
            Import anything.<br/>
            <span className="text-blue-400">We handle everything.</span>
          </h1>
          
          <p className="text-xl text-zinc-300 leading-relaxed max-w-3xl mx-auto font-light">
            Stop worrying about customs, hidden duties, and logistics delays.
            We source, negotiate, clear, and deliver your B2B shipments seamlessly. 
            Get instant landed cost estimates and track every container in real-time.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link href="/rfq">
               <Button size="lg" className="rounded-full px-8 shadow-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg h-14">
                 Request Import Quote
               </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="rounded-full px-8 bg-white/5 text-white border-zinc-700 hover:bg-white/10 hover:text-white font-semibold text-lg h-14">
                Client Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-24 bg-zinc-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">The Unified EXIM Workflow</h2>
            <p className="mt-4 text-lg text-muted-foreground">From a single inquiry to warehouse delivery, completely transparent.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "1. Smart RFQ", desc: "Tell us what you need. Our system predicts exact landed costs immediately.", icon: Box },
              { title: "2. Expert Sourcing", desc: "We contact trusted suppliers in Asia and negotiate the optimal rate.", icon: Globe },
              { title: "3. Logistics & Customs", desc: "We handle the freight booking, BOL, and 100% of standard customs clearance.", icon: Anchor },
              { title: "4. Door Delivery", desc: "Your goods arrive at your warehouse precisely on time.", icon: CheckCircle }
            ].map((step, idx) => (
              <div key={idx} className="relative p-6 bg-white rounded-2xl shadow-sm border border-zinc-100 hover:shadow-md transition-shadow">
                <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRY SECTIONS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl mb-4">Specialized Sourcing Corridors</h2>
                <p className="text-lg text-muted-foreground">We hold extensive networks in key manufacturing hubs, ensuring factory-direct pricing for enterprise clients.</p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Import from China (Tech & Raw)",
                  "Import from Vietnam (Textiles)",
                  "Heavy Construction Materials",
                  "Consumer Electronics"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center p-4 bg-zinc-50 rounded-lg border border-zinc-100">
                    <TrendingUp className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="font-medium text-zinc-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600 rounded-3xl transform translate-x-4 translate-y-4 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2070" 
                alt="Cargo Shipping Container" 
                className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-20 bg-blue-900 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="grid md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-blue-800">
            <div className="p-6">
              <ShieldCheck className="h-10 w-10 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">IEC Verified</h3>
              <p className="text-blue-200">Fully compliant with Gov. Import Export Codes</p>
            </div>
            <div className="p-6">
              <CheckCircle className="h-10 w-10 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">GST Compliant</h3>
              <p className="text-blue-200">Transparent taxation and duty structures</p>
            </div>
            <div className="p-6">
              <Globe className="h-10 w-10 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">10,000+</h3>
              <p className="text-blue-200">TEU Shipments successfully handled</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 text-center px-4">
        <div className="max-w-3xl mx-auto space-y-8">
           <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900">Ready to scale your supply chain?</h2>
           <p className="text-xl text-muted-foreground">Submit a quick RFQ and let our algorithms instantly calculate your landed costs.</p>
           <Link href="/rfq" className="inline-block mt-8">
              <Button size="lg" className="rounded-full px-12 shadow-lg bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-lg h-16">
                 Submit New Quote Request
              </Button>
           </Link>
        </div>
      </section>
    </div>
  );
}

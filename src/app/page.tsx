import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Box, ShieldCheck, Globe, TrendingUp, Anchor, CheckCircle, ArrowRight, BarChart3, Clock, PackageCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* HERO SECTION - REIMAGINED FLEXPORT-LEVEL */}
      <section className="relative px-4 pt-32 pb-40 sm:px-6 lg:px-8 overflow-hidden bg-[#0A0A0A] border-b border-zinc-800">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-zinc-900 to-purple-900/10 -z-10" />
        
        {/* Floating background orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none -z-10 animate-pulse transition-all duration-1000" />
        
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold text-emerald-300 bg-emerald-900/40 border border-emerald-800/50 shadow-sm backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 mr-2 animate-pulse"></span>
              Live: 24/7 Global Fleet Active
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              Import anything.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">We handle everything.</span>
            </h1>
            
            <p className="text-lg text-zinc-400 leading-relaxed max-w-xl font-light">
              Stop worrying about customs, hidden duties, and logistics delays.
              We source, negotiate, clear, and deliver your B2B shipments seamlessly. 
              Get absolute cost transparency and live container tracking.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/rfq" className="group">
                 <Button size="lg" className="rounded-full px-8 shadow-lg shadow-blue-900/20 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg h-14 w-full sm:w-auto transition-all group-hover:scale-105">
                   Get an Instant Quote <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                 </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="rounded-full px-8 bg-white/5 text-white border-zinc-700 w-full sm:w-auto hover:bg-white/10 hover:border-zinc-600 font-semibold text-lg h-14 transition-all">
                  Client Dashboard
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center gap-8 pt-8 border-t border-zinc-800/50">
               <div>
                  <div className="text-3xl font-bold text-white">10k+</div>
                  <div className="text-xs text-zinc-500 font-medium tracking-wide uppercase mt-1">Containers Delivered</div>
               </div>
               <div>
                  <div className="text-3xl font-bold text-white">45+</div>
                  <div className="text-xs text-zinc-500 font-medium tracking-wide uppercase mt-1">Countries Served</div>
               </div>
               <div>
                  <div className="text-3xl font-bold text-emerald-400">99.8%</div>
                  <div className="text-xs text-zinc-500 font-medium tracking-wide uppercase mt-1">On-Time Accuracy</div>
               </div>
            </div>
          </div>
          
          {/* Hero Visual: Mock Calculator/Dashboard Preview */}
          <div className="relative animate-in fade-in slide-in-from-right-12 duration-1000 delay-200 lg:block hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-2xl transform rotate-3 scale-105 blur-lg -z-10" />
            <Card className="bg-zinc-900/80 border-zinc-800 backdrop-blur-xl shadow-2xl overflow-hidden relative group transition-all duration-500 hover:border-zinc-700">
               <div className="h-10 bg-zinc-950 border-b border-zinc-800 flex items-center px-4 gap-2">
                 <div className="flex gap-1.5">
                   <div className="w-3 h-3 rounded-full bg-red-500/80" />
                   <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                   <div className="w-3 h-3 rounded-full bg-green-500/80" />
                 </div>
                 <div className="mx-auto text-xs text-zinc-600 font-mono">etj-exim-portal.app</div>
               </div>
               <CardContent className="p-8 space-y-6">
                 <div>
                   <div className="text-xs font-semibold uppercase tracking-wider text-blue-500 mb-1">Live Freight Intelligence</div>
                   <h3 className="text-2xl font-bold text-white">Cost Breakdown Preview</h3>
                 </div>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center bg-zinc-800/50 p-3 rounded-lg border border-zinc-800">
                       <span className="text-zinc-400 text-sm">Target Product Value</span>
                       <span className="text-white font-mono font-medium">$50,000.00</span>
                    </div>
                    <div className="flex justify-between items-center bg-zinc-800/50 p-3 rounded-lg border border-zinc-800">
                       <span className="text-zinc-400 text-sm flex items-center gap-2"><Globe className="w-4 h-4" /> Ocean Freight (Shanghai → LA)</span>
                       <span className="text-white font-mono font-medium">$4,250.00</span>
                    </div>
                    <div className="flex justify-between items-center bg-zinc-800/50 p-3 rounded-lg border border-zinc-800">
                       <span className="text-zinc-400 text-sm">Estimated Import Duties (5%)</span>
                       <span className="text-red-400 font-mono font-medium">+$2,500.00</span>
                    </div>
                 </div>
                 <div className="pt-4 border-t border-zinc-800 flex justify-between items-center group-hover:bg-blue-600/10 p-4 rounded-lg transition-colors">
                    <span className="text-white font-bold">Total Landed Cost</span>
                    <span className="text-3xl font-extrabold text-white tracking-tight">$56,750<span className="text-blue-500">.00</span></span>
                 </div>
               </CardContent>
            </Card>
            
            {/* Floating Element */}
            <div className="absolute -bottom-6 -left-10 bg-white p-4 rounded-xl shadow-2xl border border-zinc-100 flex items-center gap-4 animate-bounce hover:scale-105 transition-transform duration-300">
               <div className="bg-emerald-100 p-2 rounded-full"><PackageCheck className="w-6 h-6 text-emerald-600" /></div>
               <div>
                 <div className="text-xs text-zinc-500 font-medium">Shipment ID: #aa0d3f</div>
                 <div className="text-sm font-bold text-zinc-900">Cleared Customs</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-24 bg-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">The Unified EXIM Workflow</h2>
            <p className="mt-4 text-lg text-zinc-500">A digital-first methodology transforming complex international trade into exactly four predictable stages.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: "Smart RFQ", desc: "Submit your requirements. Our system instantly structures target costs.", icon: Box },
              { title: "Expert Sourcing", desc: "We tap into our global network to negotiate factory-direct bulk pricing.", icon: Globe },
              { title: "Freight & Customs", desc: "We handle the BOLs, insurance, freight booking, and customs bonds.", icon: Anchor },
              { title: "Final Delivery", desc: "Your goods arrive at your warehouse threshold, perfectly on schedule.", icon: CheckCircle }
            ].map((step, idx) => (
              <div key={idx} className="group relative p-8 bg-zinc-50 rounded-2xl border border-zinc-100 hover:bg-white hover:shadow-xl hover:border-blue-100 transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-14 w-14 bg-white text-zinc-900 border shadow-sm rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-3">{idx + 1}. {step.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
                
                {/* Visual Connector for Desktop */}
                {idx < 3 && (
                   <div className="hidden md:block absolute top-[60px] -right-4 w-8 border-t-2 border-dashed border-zinc-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 text-center px-4 bg-zinc-50 border-t border-zinc-100">
        <div className="max-w-3xl mx-auto space-y-8">
           <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900">Ready to scale your supply chain?</h2>
           <p className="text-xl text-zinc-600 font-light">Submit a quick RFQ and let our algorithms instantly calculate your landed costs, absolutely free.</p>
           <Link href="/rfq" className="inline-block mt-8">
              <Button size="lg" className="rounded-full px-12 shadow-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-lg h-16 transition-transform hover:scale-105">
                 Start Sourcing Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
           </Link>
        </div>
      </section>
    </div>
  );
}

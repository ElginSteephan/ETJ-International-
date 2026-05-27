import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const title = id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return {
    title: `${title} | Export Specifications | ETJ International`,
    description: `Detailed export specifications, minimum order quantities (MOQ), and packaging details for ${title} sourced from India.`,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const title = id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  const categoryImages: Record<string, string> = {
    "agricultural-products": "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=600",
    "premium-spices": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600",
    "coconut-derivatives": "https://images.unsplash.com/photo-1550254478-ead40cc54513?q=80&w=600",
    "industrial-materials": "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600",
    "construction-materials": "/images/construction_materials_1779866887858.png",
    "consumer-goods": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=600",
  };
  
  const imageUrl = categoryImages[id] || "/images/export_operation_1_1779866957608.png";

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <Link href="/products" className="inline-flex items-center text-sm font-semibold text-zinc-500 hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Catalog
        </Link>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-secondary rounded-2xl overflow-hidden relative border border-zinc-100 min-h-[400px]">
            <Image src={imageUrl} alt={title} fill className="object-cover" />
          </div>
          
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider mb-4">Export Ready</div>
            <h1 className="text-4xl font-heading font-bold text-primary mb-6">{title}</h1>
            
            <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
              We supply premium grade {title.toLowerCase()} sourced from certified facilities across India, ensuring absolute compliance with international import standards.
            </p>
            
            <div className="space-y-6 mb-10">
              <div>
                <h3 className="font-bold text-zinc-900 border-b border-zinc-200 pb-2 mb-3">Export Specifications</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-zinc-600 text-sm"><CheckCircle2 className="w-4 h-4 text-accent" /> Origin: India</li>
                  <li className="flex items-center gap-2 text-zinc-600 text-sm"><CheckCircle2 className="w-4 h-4 text-accent" /> Grade: Premium / Export Grade A</li>
                  <li className="flex items-center gap-2 text-zinc-600 text-sm"><CheckCircle2 className="w-4 h-4 text-accent" /> Certification: Phytosanitary / SGS Inspected</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-bold text-zinc-900 border-b border-zinc-200 pb-2 mb-3">Trade Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-50 p-3 rounded-lg border border-zinc-100">
                    <span className="block text-xs text-zinc-500">Minimum Order (MOQ)</span>
                    <span className="font-bold text-primary">1x 20ft FCL</span>
                  </div>
                  <div className="bg-zinc-50 p-3 rounded-lg border border-zinc-100">
                    <span className="block text-xs text-zinc-500">Packaging</span>
                    <span className="font-bold text-primary">Bulk / Custom</span>
                  </div>
                </div>
              </div>
            </div>
            
            <Link href="/rfq">
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-14">Request Quotation (RFQ)</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

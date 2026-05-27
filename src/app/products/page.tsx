import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Export Product Catalog | ETJ International",
  description: "Browse our extensive catalog of export-ready products from India, including agriculture, spices, industrial materials, and consumer goods.",
  keywords: "India export products, Indian spices export, agriculture export India, buy bulk from India",
};

export default function ProductsPage() {
  const categories = [
    { title: "Agricultural Products", img: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=600", desc: "Premium grade rice, wheat, pulses, and oilseeds sourced directly from farming cooperatives." },
    { title: "Premium Spices", img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600", desc: "Authentic Indian spices including cardamom, black pepper, turmeric, and cumin with high volatile oil content." },
    { title: "Coconut Derivatives", img: "https://images.unsplash.com/photo-1550254478-ead40cc54513?q=80&w=600", desc: "High-quality coir, shell charcoal, desiccated coconut, and virgin coconut oil." },
    { title: "Industrial Materials", img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600", desc: "Processed metals, minerals, and industrial chemicals for global manufacturing supply chains." },
    { title: "Construction Materials", img: "/images/construction_materials_1779866887858.png", desc: "Granite slabs, ceramic tiles, and specialized cement products meeting international standards." },
    { title: "Consumer Goods", img: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=600", desc: "Textiles, apparel, and authentic Indian handicrafts ready for retail distribution." },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary">
      <div className="container mx-auto px-4 max-w-7xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4 text-center">Global Product Catalog</h1>
        <p className="text-lg text-zinc-600 text-center max-w-2xl mx-auto mb-16">
          Explore our diverse range of high-quality products sourced from India's finest manufacturers and producers.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-100 hover:shadow-xl transition-all">
              <div className="h-56 relative overflow-hidden">
                <Image src={cat.img} alt={cat.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-bold text-primary mb-3">{cat.title}</h2>
                <p className="text-zinc-600 mb-6">{cat.desc}</p>
                <Link href={`/products/${cat.title.toLowerCase().replace(/ /g, '-')}`} className="inline-flex items-center text-accent font-semibold hover:underline">
                  View Specifications <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

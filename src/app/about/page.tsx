import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About ETJ International | India's Premier Export House",
  description: "Learn about ETJ International, a trusted Indian export company specializing in seamless global sourcing, quality control, and international logistics.",
  keywords: "about ETJ international, Indian export company, global sourcing partner, export logistics India",
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">About ETJ International</h1>
        <div className="w-20 h-1 bg-accent mb-10"></div>
        
        <div className="prose prose-lg text-zinc-600 max-w-none">
          <p className="text-xl leading-relaxed mb-8">
            ETJ International is a distinguished export house headquartered in India, dedicated to bridging the gap between high-quality Indian manufacturing and global market demands. With decades of collective experience in international trade, we have established ourselves as a trusted sourcing partner for buyers across the world.
          </p>
          
          <h2 className="text-2xl font-heading font-bold text-primary mt-12 mb-4">Our Mission</h2>
          <p className="mb-8">
            Our mission is to simplify global trade by providing a transparent, reliable, and highly efficient export pipeline. We aim to empower international buyers with direct access to India's vast manufacturing capabilities while ensuring stringent quality compliance and seamless logistics.
          </p>
          
          <h2 className="text-2xl font-heading font-bold text-primary mt-12 mb-4">Why Choose Us?</h2>
          <ul className="space-y-4 mb-8 list-none pl-0">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-1">✓</div>
              <span><strong>Verified Network:</strong> We partner exclusively with ISO-certified manufacturers and trusted agricultural producers across India.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-1">✓</div>
              <span><strong>Quality Assurance:</strong> Rigorous pre-shipment inspections guarantee that every consignment meets international standards.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-1">✓</div>
              <span><strong>End-to-End Logistics:</strong> From factory floor to your destination port, we manage all documentation, freight, and customs clearance.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

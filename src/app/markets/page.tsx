import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Global Export Markets | ETJ International",
  description: "ETJ International serves clients across North America, Europe, the Middle East, and Southeast Asia. Explore our global export footprint.",
  keywords: "export markets India, global trade routes, Indian export network, worldwide shipping India",
};

export default function MarketsPage() {
  const regions = [
    { name: "Middle East", details: "UAE, Saudi Arabia, Qatar, Oman" },
    { name: "Europe", details: "UK, Germany, France, Netherlands" },
    { name: "North America", details: "USA, Canada, Mexico" },
    { name: "Southeast Asia", details: "Singapore, Malaysia, Vietnam, Indonesia" },
    { name: "Africa", details: "South Africa, Kenya, Nigeria" },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">Global Export Network</h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            Our established logistics network ensures safe and timely delivery of Indian products to major international ports worldwide.
          </p>
        </div>

        <div className="bg-secondary rounded-3xl p-8 md:p-12 border border-zinc-100">
          <h2 className="text-2xl font-heading font-bold text-primary mb-8 border-b border-zinc-200 pb-4">Key Regions Served</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {regions.map((region, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-sm border border-zinc-100">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-accent font-bold text-lg">🌍</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-1">{region.name}</h3>
                  <p className="text-zinc-500 text-sm">{region.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

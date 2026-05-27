import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Export Operations Gallery | ETJ International",
  description: "Visual tour of ETJ International's export operations, including packaging, warehousing, inspections, and shipping logistics.",
  keywords: "export warehouse India, cargo shipping India, export packaging process, Indian export operations",
};

export default function GalleryPage() {
  const images = [
    "/images/export_operation_1_1779866957608.png",
    "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600",
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600",
    "https://images.unsplash.com/photo-1550254478-ead40cc54513?q=80&w=600",
    "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=600",
    "/images/export_operation_6_1779867001563.png",
    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600",
    "/images/construction_materials_1779866887858.png",
    "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=600",
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">Operational Gallery</h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            A transparent look into our daily operations—from supplier inspections to final container loading.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, idx) => (
            <div key={idx} className="break-inside-avoid rounded-2xl overflow-hidden group relative h-64 md:h-80 w-full mb-6">
              <Image src={img} alt={`Export Operation ${idx + 1}`} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transform group-hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

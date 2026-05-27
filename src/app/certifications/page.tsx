import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Export Certifications & Compliance | ETJ International",
  description: "View ETJ International's ISO certifications, Import Export Code (IEC), GST registrations, and global trade compliance documents.",
  keywords: "export certifications India, IEC code India, ISO 9001 export, export compliance documents",
};

export default function CertificationsPage() {
  const certs = [
    { title: "Import Export Code (IEC)", issuer: "DGFT, Govt. of India", desc: "Primary license authorizing international trade operations." },
    { title: "ISO 9001:2015", issuer: "International Organization for Standardization", desc: "Certified Quality Management System." },
    { title: "GST Registration", issuer: "Govt. of India", desc: "Compliant with all national tax regulations." },
    { title: "FIEO Membership", issuer: "Federation of Indian Export Organisations", desc: "Recognized export house status." },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">Licenses & Certifications</h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            We adhere to the highest international standards for quality, safety, and operational compliance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {certs.map((cert, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-zinc-200 flex items-start gap-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-primary/5 rounded-xl flex items-center justify-center shrink-0 border border-primary/10">
                <span className="text-2xl">📜</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-1">{cert.title}</h3>
                <p className="text-sm font-semibold text-accent mb-3">{cert.issuer}</p>
                <p className="text-zinc-500 text-sm">{cert.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

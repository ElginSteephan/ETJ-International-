export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl pt-32">
      <h1 className="text-4xl font-heading font-bold text-primary mb-8">Privacy Policy</h1>
      <div className="prose prose-zinc max-w-none text-zinc-600 space-y-6">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <p>At ETJ International, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information when you use our services.</p>
        <h2 className="text-2xl font-bold text-primary mt-8">Information Collection</h2>
        <p>We collect information that you provide directly to us, such as when you submit a Request for Quotation (RFQ), contact our sales team, or sign up for our newsletter.</p>
        <h2 className="text-2xl font-bold text-primary mt-8">Use of Information</h2>
        <p>The information we collect is used to fulfill your requests, process transactions, communicate with you, and improve our services. We do not sell your personal information to third parties.</p>
        <h2 className="text-2xl font-bold text-primary mt-8">Data Security</h2>
        <p>We implement appropriate technical and organizational security measures to protect your personal information from unauthorized access, disclosure, or destruction.</p>
        <h2 className="text-2xl font-bold text-primary mt-8">Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at privacy@etjinternational.com.</p>
      </div>
    </div>
  );
}

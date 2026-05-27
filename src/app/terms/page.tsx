export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl pt-32">
      <h1 className="text-4xl font-heading font-bold text-primary mb-8">Terms of Trade</h1>
      <div className="prose prose-zinc max-w-none text-zinc-600 space-y-6">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <p>These Terms of Trade govern the sale and delivery of goods and services by ETJ International. By placing an order or accepting a quotation, you agree to be bound by these terms.</p>
        <h2 className="text-2xl font-bold text-primary mt-8">Quotations and Orders</h2>
        <p>All quotations are valid for the period specified therein. We reserve the right to revise or withdraw quotations prior to acceptance. An order is binding only upon written confirmation from ETJ International.</p>
        <h2 className="text-2xl font-bold text-primary mt-8">Pricing and Payment</h2>
        <p>Prices are as stated in the confirmed order. Unless otherwise agreed, payment must be made in accordance with the terms specified in the invoice. We reserve the right to charge interest on overdue amounts.</p>
        <h2 className="text-2xl font-bold text-primary mt-8">Delivery and Risk</h2>
        <p>Delivery dates are estimates. Risk of loss or damage to goods passes to the buyer upon delivery in accordance with the agreed Incoterms (e.g., FOB, CIF).</p>
        <h2 className="text-2xl font-bold text-primary mt-8">Governing Law</h2>
        <p>These Terms of Trade shall be governed by and construed in accordance with the laws of India. Any disputes arising shall be subject to the exclusive jurisdiction of the courts in Mumbai, India.</p>
      </div>
    </div>
  );
}

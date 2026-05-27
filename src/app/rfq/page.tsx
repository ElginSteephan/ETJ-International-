"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function RFQPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-32 pb-24 bg-white flex items-center justify-center">
        <div className="max-w-md w-full text-center p-8 bg-secondary rounded-3xl border border-zinc-100 shadow-sm">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-primary mb-4">Inquiry Received</h2>
          <p className="text-zinc-600 mb-8">
            Thank you for your RFQ. Our export desk has received your requirements and will generate a comprehensive landed-cost quotation within 24 hours.
          </p>
          <Link href="/">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">Return to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-secondary">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">Request Quotation (RFQ)</h1>
          <p className="text-lg text-zinc-600">
            Submit your product sourcing requirements below. We provide transparent pricing including product cost, freight, and estimated duties.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-zinc-100">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Section 1: Product Details */}
            <div>
              <h3 className="text-xl font-bold text-primary mb-4 border-b border-zinc-100 pb-2">1. Product Requirements</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Target Product / Commodity</label>
                  <input required type="text" placeholder="e.g., Premium Basmati Rice" className="w-full p-4 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-accent outline-none bg-zinc-50 focus:bg-white transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Quantity Required</label>
                  <input required type="text" placeholder="e.g., 20 MT or 1x 20ft FCL" className="w-full p-4 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-accent outline-none bg-zinc-50 focus:bg-white transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Required Certification (Optional)</label>
                  <input type="text" placeholder="e.g., ISO, Phytosanitary" className="w-full p-4 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-accent outline-none bg-zinc-50 focus:bg-white transition-colors" />
                </div>
              </div>
            </div>

            {/* Section 2: Logistics */}
            <div>
              <h3 className="text-xl font-bold text-primary mb-4 border-b border-zinc-100 pb-2">2. Logistics & Delivery</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Destination Port / Country</label>
                  <input required type="text" placeholder="e.g., Port of Jebel Ali, UAE" className="w-full p-4 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-accent outline-none bg-zinc-50 focus:bg-white transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Expected Timeline</label>
                  <select className="w-full p-4 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-accent outline-none bg-zinc-50 focus:bg-white transition-colors">
                    <option>Immediate / Urgent</option>
                    <option>Within 30 Days</option>
                    <option>Next Quarter</option>
                    <option>Just Pricing Research</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3: Company Info */}
            <div>
              <h3 className="text-xl font-bold text-primary mb-4 border-b border-zinc-100 pb-2">3. Buyer Information</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Company Name</label>
                  <input required type="text" placeholder="Your Business Name" className="w-full p-4 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-accent outline-none bg-zinc-50 focus:bg-white transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Business Email</label>
                  <input required type="email" placeholder="work@company.com" className="w-full p-4 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-accent outline-none bg-zinc-50 focus:bg-white transition-colors" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Additional Instructions / Specs</label>
                  <textarea rows={4} placeholder="Any specific quality parameters, packaging requirements, or target pricing?" className="w-full p-4 border border-zinc-300 rounded-xl focus:ring-2 focus:ring-accent outline-none bg-zinc-50 focus:bg-white transition-colors"></textarea>
                </div>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full h-16 text-xl bg-accent hover:bg-accent/90 text-white font-bold shadow-xl shadow-accent/20 transition-transform hover:scale-[1.02] rounded-xl">
              Submit Request for Quotation
            </Button>
            <p className="text-center text-xs text-zinc-500 mt-4">
              By submitting this form, you agree to our privacy policy. Your data is handled securely.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

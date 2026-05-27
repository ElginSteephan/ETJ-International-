import { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact Us | ETJ International Export Support",
  description: "Get in touch with ETJ International for global sourcing inquiries, export compliance support, and international logistics partnerships.",
  keywords: "contact ETJ international, export inquiry India, bulk sourcing contact, export logistics support",
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-secondary">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-12 text-center">Contact Our Export Team</h1>
        
        <div className="grid md:grid-cols-2 gap-12 bg-white rounded-3xl p-8 md:p-12 border border-zinc-100 shadow-xl">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">Global Headquarters</h2>
            <div className="space-y-6 text-zinc-600">
              <p>
                <strong>Address:</strong><br/>
                123 Export Trade Zone, Industrial Park Phase II,<br/>
                Mumbai, Maharashtra, India 400001
              </p>
              <p>
                <strong>Phone:</strong><br/>
                +91 (800) 123-4567
              </p>
              <p>
                <strong>Email:</strong><br/>
                exports@etjinternational.com
              </p>
              <p>
                <strong>Operating Hours:</strong><br/>
                Monday - Saturday: 9:00 AM to 6:00 PM (IST)
              </p>
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">Send a Message</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Full Name</label>
                <input type="text" className="w-full p-3 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-accent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Business Email</label>
                <input type="email" className="w-full p-3 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-accent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Message</label>
                <textarea rows={4} className="w-full p-3 border border-zinc-300 rounded-lg focus:ring-2 focus:ring-accent outline-none"></textarea>
              </div>
              <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-semibold">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

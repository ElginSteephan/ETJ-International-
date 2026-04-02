"use client";
import React, { useState } from 'react';
import { calculateLandedCost } from '@/lib/costCalculator';
import { CostBreakdownCard } from '@/components/CostBreakdownCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { useAuth } from '@/app/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function RFQSmartForm() {
  const { user } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [productName, setProductName] = useState('');
  const [hsCode, setHsCode] = useState('');
  const [quantity, setQuantity] = useState(100);
  const [price, setPrice] = useState(0);
  const [shippingMode, setShippingMode] = useState('SEA');

  const [costs, setCosts] = useState<any>(null);

  // MOCK INTELLIGENCE: HS Code auto-suggestion array
  const mockHsCodes = ['8517.12 (Smartphones)', '9503.00 (Toys)', '6109.10 (T-Shirts)'];

  const handleNext = () => {
    if (step === 2) {
      // Transitioning to Step 3 - compute estimates
      const estimate = calculateLandedCost(price, hsCode.split(' ')[0] || '0000', quantity, shippingMode);
      setCosts(estimate);
    }
    setStep(step + 1);
  };

  const submitRfq = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/rfqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productName, hsCode, quantity, price, shippingMode })
      });
      if (res.ok) {
         if (user?.role?.toUpperCase() === 'ADMIN') {
            router.push('/admin');
         } else {
            router.push('/dashboard');
         }
      } else {
         alert('Failed to submit RFQ');
      }
    } catch (e) {
      alert('Network issue submitting RFQ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container max-w-2xl py-12 mx-auto px-4">
      <div className="mb-8 flex items-center justify-between">
         <h1 className="text-3xl font-bold tracking-tight">Request For Quotation</h1>
         <div className="text-sm font-medium text-muted-foreground">Step {step} of 3</div>
      </div>
      
      <Card className="shadow-lg border-zinc-200">
        {step === 1 && (
           <>
             <CardHeader>
               <CardTitle>1. Product Details</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               <div>
                 <label className="text-sm font-medium">Product Name</label>
                 <Input value={productName} onChange={e=>setProductName(e.target.value)} placeholder="e.g. Wireless Headphones" className="mt-1" />
               </div>
               <div className="relative">
                 <label className="text-sm font-medium">HS Code / Category <span className="text-blue-600 text-xs ml-2 font-bold">Auto-suggest powered</span></label>
                 <Input value={hsCode} onChange={e=>setHsCode(e.target.value)} placeholder="Type to search codes..." className="mt-1" />
                 {/* Mock Suggestion box */}
                 {hsCode.length > 0 && hsCode.length < 4 && (
                    <div className="absolute top-full w-full bg-white border shadow-sm z-50 rounded-md mt-1">
                      {mockHsCodes.map(code => (
                        <div key={code} onClick={() => setHsCode(code)} className="p-2 hover:bg-zinc-100 cursor-pointer text-sm">
                          {code}
                        </div>
                      ))}
                    </div>
                 )}
               </div>
                <div className="p-4 bg-blue-50 text-blue-800 border border-blue-200 rounded-md text-sm mt-4">
                  💡 <strong>Intelligence:</strong> Based on historical data, Vietnam and India are the most cost-effective sourcing regions for this category.
               </div>
             </CardContent>
             <CardFooter className="justify-end">
               <Button onClick={handleNext} disabled={!productName} className="bg-blue-600 hover:bg-blue-700 text-white">Next Step</Button>
             </CardFooter>
           </>
        )}

        {step === 2 && (
           <>
             <CardHeader>
               <CardTitle>2. Quantity & Pricing Preference</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               <div>
                 <label className="text-sm font-medium">Target Quantity (Units)</label>
                 <Input type="number" value={quantity} onChange={e=>setQuantity(Number(e.target.value))} className="mt-1" />
               </div>
               <div>
                 <label className="text-sm font-medium">Target Price via Supplier (Per Unit in USD)</label>
                 <Input type="number" value={price} onChange={e=>setPrice(Number(e.target.value))} className="mt-1" />
               </div>
               <div>
                 <label className="text-sm font-medium">Preferred Shipping Mode</label>
                 <div className="flex gap-2 mt-2">
                   {['SEA', 'AIR', 'ROAD'].map(mode => (
                     <Button key={mode} type="button" variant={shippingMode === mode ? 'default' : 'outline'} onClick={() => setShippingMode(mode)}>
                       {mode} Freight
                     </Button>
                   ))}
                 </div>
               </div>
             </CardContent>
             <CardFooter className="justify-between">
               <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
               <Button onClick={handleNext} disabled={price <= 0} className="bg-blue-600 hover:bg-blue-700 text-white">Calculate Costs & Review</Button>
             </CardFooter>
           </>
        )}

        {step === 3 && (
           <>
             <CardHeader>
               <CardTitle>3. Final Review & Submit</CardTitle>
             </CardHeader>
             <CardContent className="space-y-6">
                <div className="bg-zinc-50 p-4 rounded-md border text-sm text-zinc-800 grid grid-cols-2 gap-y-3 gap-x-2">
                  <span className="text-muted-foreground w-full">Product:</span>
                  <span className="font-semibold text-right">{productName}</span>
                  <span className="text-muted-foreground">Quantity:</span>
                  <span className="font-semibold text-right">{quantity} units</span>
                  <span className="text-muted-foreground">Mode:</span>
                  <span className="font-semibold text-right">{shippingMode}</span>
                </div>
                
                {costs && <CostBreakdownCard costs={costs} />}
             </CardContent>
             <CardFooter className="justify-between">
               <Button variant="ghost" onClick={() => setStep(2)}>Edit</Button>
               <Button onClick={submitRfq} size="lg" disabled={loading} className="bg-green-600 hover:bg-green-700 w-[60%] text-white">
                 {loading ? 'Submitting...' : 'Confirm & Submit RFQ'}
               </Button>
             </CardFooter>
           </>
        )}
      </Card>
    </div>
  );
}

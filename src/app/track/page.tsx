"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { Search, Package, MapPin, Clock } from "lucide-react";

export default function PublicTrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`/api/track/${trackingNumber.trim()}`);
      if (!res.ok) throw new Error("Shipment not found or tracking unavailable");
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] bg-zinc-50 py-16 px-4">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold text-zinc-900 tracking-tight">Track Your Shipment</h1>
          <p className="text-lg text-zinc-500">Enter your ETJ Airway Bill or Ocean Bill tracking number below.</p>
        </div>

        <Card className="shadow-lg border-blue-100">
          <CardContent className="pt-6">
            <form onSubmit={handleSearch} className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
                <Input
                  className="pl-10 py-6 text-lg tracking-wide uppercase"
                  placeholder="e.g. ETJ-7842"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
                />
              </div>
              <Button type="submit" disabled={loading} className="py-6 px-8 bg-blue-600 hover:bg-blue-700 text-lg">
                {loading ? "Locating..." : "Track"}
              </Button>
            </form>
            {error && <p className="text-red-500 text-center mt-4 font-medium">{error}</p>}
          </CardContent>
        </Card>

        {result && (
          <Card className="shadow-xl bg-white border-zinc-200">
             <CardHeader className="bg-zinc-900 text-white rounded-t-xl pb-6">
               <div className="flex justify-between items-start">
                  <div>
                    <p className="text-zinc-400 text-sm mb-1">Waybill Number</p>
                    <CardTitle className="text-3xl font-mono">{result.shipment.tracking_number}</CardTitle>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                     <span className="bg-blue-500/20 text-blue-300 font-semibold px-3 py-1 rounded border border-blue-500/30 text-sm flex items-center gap-2 tracking-wider">
                        <Package className="w-4 h-4" /> {result.shipment.mode} FREIGHT
                     </span>
                     <StatusBadge status={result.shipment.status} />
                  </div>
               </div>
             </CardHeader>
             <CardContent className="pt-6 space-y-8">
               <div className="grid grid-cols-2 gap-4 border-b pb-6 text-sm">
                  <div>
                    <h4 className="font-semibold text-zinc-900">Cargo Description</h4>
                    <p className="text-zinc-500">{result.shipment.product_name}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-900">Total Quantity</h4>
                    <p className="text-zinc-500">{result.shipment.quantity} units</p>
                  </div>
               </div>

               <div>
                 <h3 className="font-bold text-lg mb-4 text-zinc-900 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600"/> Transit Logs
                 </h3>
                 <div className="space-y-4">
                    {result.activities.length === 0 && (
                       <div className="p-4 bg-zinc-50 rounded text-center text-zinc-500 border border-zinc-100">
                          Awaiting departure. Tracking logs will appear once shipment is dispatched.
                       </div>
                    )}
                    {result.activities.map((activity: any, idx: number) => (
                      <div key={idx} className="flex gap-4 p-4 rounded-lg bg-zinc-50 hover:bg-zinc-100 transition-colors border border-zinc-200">
                         <div className="flex-shrink-0 mt-1">
                            <Clock className="w-5 h-5 text-blue-500" />
                         </div>
                         <div>
                            <p className="font-semibold text-zinc-900">{activity.title}</p>
                            <p className="text-sm text-zinc-600 mt-1">{activity.description}</p>
                            <p className="text-xs text-zinc-400 mt-2 font-medium">
                               {new Date(activity.created_at).toLocaleString()} | {activity.status}
                            </p>
                         </div>
                      </div>
                    ))}
                 </div>
               </div>
             </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

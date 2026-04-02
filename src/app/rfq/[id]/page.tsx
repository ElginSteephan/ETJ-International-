"use client";
import React, { useEffect, useState, use } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { ShipmentTimeline, TimelineEvent } from '@/components/ShipmentTimeline';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Upload, File as FileIcon } from 'lucide-react';

export default function RFQDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const { user } = useAuth();
  
  const [data, setData] = useState<{ rfq: any, shipment: any, activities: TimelineEvent[], documents: any[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetch(`/api/rfqs/${id}`)
      .then(res => res.json())
      .then(res => {
         if (res.rfq) setData(res);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleDocumentUpload = async (e: React.ChangeEvent<HTMLInputElement>, doctype: string) => {
     if (!e.target.files?.[0]) return;
     setUploading(true);
     const formData = new FormData();
     formData.append('file', e.target.files[0]);
     formData.append('documentType', doctype);
     formData.append('entityType', data?.shipment ? 'SHIPMENT' : 'RFQ');
     formData.append('entityId', data?.shipment ? data.shipment.id : data?.rfq.id);

     try {
        const up = await fetch('/api/documents/upload', { method: 'POST', body: formData });
        if (up.ok) window.location.reload();
        else alert("Failed to upload document");
     } finally {
        setUploading(false);
     }
  };

  if (loading) return <div className="p-8 text-center text-zinc-500">Loading Order Tracking Sheet...</div>;
  if (!data) return <div className="p-8 text-center text-red-500 font-bold">Unrecognized Logistics ID</div>;

  const isAdminOrOps = user?.role?.toUpperCase() === 'ADMIN' || user?.role?.toUpperCase() === 'OPS_MANAGER';

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl space-y-6">
       <div className="flex justify-between items-center bg-zinc-900 text-white p-6 rounded-lg shadow">
          <div>
             <h1 className="text-2xl font-bold flex items-center gap-3">
               Logistics Profile
               <StatusBadge status={data.shipment ? data.shipment.status : data.rfq.status} />
             </h1>
             <p className="text-zinc-400 text-sm mt-1">Ref: {data.rfq.id}</p>
          </div>
       </div>

       <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
             <Card className="shadow-sm">
                <CardHeader>
                   <CardTitle>Shipment Pipeline</CardTitle>
                </CardHeader>
                <CardContent className="pt-2">
                   {data.shipment ? (
                      <ShipmentTimeline activities={data.activities} />
                   ) : (
                      <div className="text-sm text-zinc-500 bg-zinc-50 p-6 rounded-md border text-center">
                         Awaiting administration approval to spawn physical shipment pipeline.
                         <br/><span className="text-xs mt-2 block">Current status: {data.rfq.status}</span>
                      </div>
                   )}
                </CardContent>
             </Card>
          </div>

          <div className="space-y-6">
             <Card className="shadow-sm border-blue-200">
                <CardHeader className="bg-blue-50/50 border-b pb-4">
                   <CardTitle className="text-lg">Legal & Documents</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 pt-6">
                   {data.documents.length === 0 && <p className="text-xs text-muted-foreground text-center">No structural documents attached.</p>}
                   {data.documents.map((doc: any) => (
                      <div key={doc.id} className="flex justify-between items-center p-3 border rounded-md bg-white hover:border-blue-300">
                         <div className="flex items-center gap-2">
                            <FileIcon className="h-4 w-4 text-blue-600" />
                            <span className="text-sm font-semibold">{doc.document_type.replace(/_/g, ' ')}</span>
                         </div>
                         <Button variant="ghost" size="icon" onClick={() => window.open(`/api/documents/${doc.id}/download`, '_blank')}>
                            <Download className="h-4 w-4" />
                         </Button>
                      </div>
                   ))}

                   {isAdminOrOps && (
                      <div className="pt-6 mt-4 border-t border-dashed border-blue-200 space-y-2">
                         <span className="text-xs font-semibold text-blue-800">Admin Controls: Upload Docs</span>
                         <div className="flex flex-col gap-2">
                            {['INVOICE', 'BILL_OF_LADING', 'PACKING_LIST'].map(type => (
                               <label key={type} className="flex items-center justify-center p-2 border rounded border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-medium cursor-pointer transition">
                                  <Upload className="h-3 w-3 mr-2" /> Upload {type.replace(/_/g[0], ' ')}
                                  <input type="file" className="hidden" disabled={uploading} onChange={(e) => handleDocumentUpload(e, type)} />
                               </label>
                            ))}
                         </div>
                      </div>
                   )}
                </CardContent>
             </Card>

             <Card className="shadow-sm">
                <CardHeader>
                   <CardTitle className="text-lg">Product Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-zinc-700">
                   <div className="flex justify-between border-b pb-2">
                      <span className="text-zinc-500">Name</span>
                      <span className="font-semibold text-right">{data.rfq.product_name}</span>
                   </div>
                   <div className="flex justify-between border-b pb-2">
                      <span className="text-zinc-500">HS Code</span>
                      <span className="font-semibold text-right">{data.rfq.hs_code}</span>
                   </div>
                   <div className="flex justify-between pb-2">
                      <span className="text-zinc-500">Quantity</span>
                      <span className="font-semibold text-right">{data.rfq.quantity} units</span>
                   </div>
                </CardContent>
             </Card>
          </div>
       </div>
    </div>
  );
}

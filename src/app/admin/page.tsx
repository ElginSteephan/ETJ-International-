"use client";
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/StatusBadge';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [rfqs, setRfqs] = useState<any[]>([]);
  const [shipments, setShipments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const fetchData = () => {
    Promise.all([
      fetch('/api/admin/rfqs').then(res => res.json()),
      fetch('/api/shipments').then(res => res.json())
    ]).then(([rfqData, shipmentData]) => {
       if (rfqData.rfqs) setRfqs(rfqData.rfqs);
       if (shipmentData.shipments) setShipments(shipmentData.shipments);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    if (user?.role?.toUpperCase() === 'ADMIN' || user?.role?.toUpperCase() === 'OPS_MANAGER') {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleRfqAction = async (id: string, status: 'ACCEPTED' | 'REJECTED') => {
    try {
      const res = await fetch(`/api/admin/rfqs/${id}/quote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) fetchData();
      else alert('Failed to execute RFQ transition');
    } catch (e) {
      alert('Network error');
    }
  };

  const handleShipmentStage = async (id: string, currentStatus: string) => {
     // Advance logic
     const stages = ['RFQ_APPROVED', 'SUPPLIER_FINALIZED', 'PRODUCTION', 'QUALITY_CHECK', 'SHIPPING', 'CUSTOMS_CLEARANCE', 'DELIVERED'];
     const idx = stages.indexOf(currentStatus);
     if (idx < 0 || idx === stages.length - 1) return;
     const nextStage = stages[idx + 1];

     try {
       const res = await fetch(`/api/admin/shipments/${id}/stage`, {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ status: nextStage, notes: 'System Admin advanced stage manually' })
       });
       if (res.ok) fetchData();
       else alert('Failed to advance shipment');
     } catch (e) {
       alert('Network error');
     }
  };

  if (loading) return <div className="p-8 text-center text-zinc-500">Loading Operations Panel...</div>;

  if (!user || (user.role?.toUpperCase() !== 'ADMIN' && user.role?.toUpperCase() !== 'OPS_MANAGER')) {
    return <div className="p-8 text-center text-red-500 font-medium">Access Denied. Internal Operations Clearance Required.</div>;
  }

  const filteredRfqs = rfqs.filter(r => r.id.includes(search) || r.product_name.includes(search) || r.company_name?.includes(search));
  const filteredShipments = shipments.filter(s => s.id.includes(search) || s.tracking_number?.includes(search));

  return (
    <div className="container mx-auto py-8 px-4 space-y-6 max-w-6xl">
       <div className="flex justify-between items-center bg-zinc-900 text-white p-6 rounded-lg shadow-sm">
         <div>
            <h1 className="text-2xl font-bold">ETJ Inter-Ops Control Center</h1>
            <p className="text-zinc-400 text-sm">Internal access panel only. Handle securely.</p>
         </div>
         <Button variant="secondary" onClick={logout} className="bg-white text-zinc-900 hover:bg-zinc-200">System Logout</Button>
       </div>

       <div className="flex max-w-md items-center space-x-2">
         <Search className="w-5 h-5 text-zinc-400" />
         <Input 
            placeholder="Search Global Data (ID, Client, Name)..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
         />
       </div>

       <div className="grid lg:grid-cols-2 gap-6">
         <Card className="border-blue-200 shadow-md">
            <CardHeader className="bg-blue-50 border-b border-blue-100 rounded-t-lg">
               <CardTitle>Global Incoming RFQs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-6">
               {filteredRfqs.length === 0 ? (
                 <div className="text-center text-muted-foreground py-4 text-sm">Queue is empty.</div>
               ) : filteredRfqs.map(rfq => (
                 <div key={rfq.id} className="p-4 border rounded-md flex flex-col gap-3 hover:border-blue-300 transition-colors bg-white shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-blue-900 whitespace-nowrap overflow-hidden text-ellipsis max-w-[200px]">{rfq.id.substring(0, 15)}</div>
                        <div className="text-sm font-medium">{rfq.product_name} - {rfq.company_name || 'Individual'}</div>
                        <div className="text-xs text-muted-foreground mt-1 text-blue-600">{rfq.quantity} units</div>
                      </div>
                      <StatusBadge status={rfq.status} />
                    </div>
                    {rfq.status === 'SUBMITTED' && (
                      <div className="flex items-center gap-2 mt-2 pt-3 border-t">
                        <Button size="sm" onClick={() => handleRfqAction(rfq.id, 'ACCEPTED')} className="bg-green-600 hover:bg-green-700 text-white flex-1">Quote & Approve</Button>
                        <Button size="sm" variant="destructive" onClick={() => handleRfqAction(rfq.id, 'REJECTED')} className="flex-1">Reject</Button>
                      </div>
                    )}
                 </div>
               ))}
            </CardContent>
         </Card>
         
         <Card className="shadow-md">
            <CardHeader className="border-b">
               <CardTitle>Active Fleet & Shipments</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
               {filteredShipments.length === 0 ? (
                 <div className="text-center text-muted-foreground py-12 text-sm">No active shipments matching criteria.</div>
               ) : filteredShipments.map(shipment => (
                 <div key={shipment.id} className="p-4 border rounded-md flex flex-col gap-3 bg-zinc-50 border-zinc-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-zinc-900">{shipment.tracking_number}</div>
                        <div className="text-sm font-medium text-zinc-600">{shipment.product_name} | {shipment.mode}</div>
                      </div>
                      <StatusBadge status={shipment.status} />
                    </div>
                    
                    <div className="flex items-center gap-2 mt-2 pt-3 border-t border-zinc-200">
                      <Button size="sm" variant="default" onClick={() => handleShipmentStage(shipment.id, shipment.status)} className="w-full text-xs">Advance Pipeline Stage</Button>
                      <Link href={`/rfq/${shipment.rfq_id}`}>
                         <Button size="sm" variant="outline" className="text-xs">Manage Logs & Docs</Button>
                      </Link>
                    </div>
                 </div>
               ))}
            </CardContent>
         </Card>
       </div>
    </div>
  );
}

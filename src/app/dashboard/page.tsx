"use client";
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [rfqs, setRfqs] = useState<any[]>([]);
  const [shipments, setShipments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (user?.role?.toUpperCase() === 'CUSTOMER') {
      Promise.all([
        fetch('/api/rfqs').then(res => res.json()),
        fetch('/api/shipments').then(res => res.json())
      ]).then(([rfqData, shipmentData]) => {
        if (rfqData.rfqs) setRfqs(rfqData.rfqs);
        if (shipmentData.shipments) setShipments(shipmentData.shipments);
      }).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user]);

  if (loading) return <div className="p-8 text-center text-zinc-500">Loading dashboard...</div>;

  if (!user || user.role?.toUpperCase() !== 'CUSTOMER') {
    return <div className="p-8 text-center text-red-500 font-medium">Access Denied. Customer Role Required.</div>;
  }

  const filteredRfqs = rfqs.filter(r => r.id.toLowerCase().includes(search.toLowerCase()) || r.product_name.toLowerCase().includes(search.toLowerCase()));
  const filteredShipments = shipments.filter(s => s.id.toLowerCase().includes(search.toLowerCase()) || s.product_name?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container mx-auto py-8 px-4 space-y-8 max-w-6xl">
      <div className="flex justify-between items-center bg-zinc-900 text-white p-6 rounded-lg shadow">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Client Hub</h1>
          <p className="text-zinc-400 text-sm mt-1">Logged in as: {user.email}</p>
        </div>
        <div className="flex gap-4">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow" onClick={() => window.location.href='/rfq'}>+ New RFQ</Button>
          <Button variant="outline" className="text-black bg-white hover:bg-zinc-200" onClick={logout}>Logout</Button>
        </div>
      </div>

      <div className="flex max-w-md items-center space-x-2">
         <Search className="w-5 h-5 text-zinc-400" />
         <Input 
            placeholder="Search by ID or Product Name..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
         />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="shadow-sm border-blue-100">
          <CardHeader className="bg-blue-50/50 pb-4">
            <CardTitle>Active Shipments</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
             {filteredShipments.length === 0 ? (
               <div className="text-center text-muted-foreground py-8 text-sm">No active shipments match.</div>
             ) : filteredShipments.map(shipment => (
               <div key={shipment.id} className="border border-blue-100 rounded-md p-4 bg-white hover:border-blue-300 transition-colors flex justify-between items-center">
                 <div>
                    <h3 className="font-semibold text-sm text-blue-900">{shipment.product_name || 'N/A'} - {shipment.mode}</h3>
                    <p className="text-xs text-muted-foreground">ID: {shipment.id.substring(0, 15)}...</p>
                 </div>
                 <div className="flex flex-col items-end gap-2">
                    <StatusBadge status={shipment.status} />
                    <Link href={`/rfq/${shipment.rfq_id}`}>
                       <Button size="sm" variant="outline" className="text-xs h-7">Track Live</Button>
                    </Link>
                 </div>
               </div>
             ))}
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle>Your RFQs</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3">
            {filteredRfqs.length === 0 ? (
               <div className="text-center text-muted-foreground py-8 text-sm">No RFQs match.</div>
            ) : filteredRfqs.map((rfq) => (
              <div key={rfq.id} className="flex items-center justify-between p-3 border rounded-md hover:bg-zinc-50 transition-colors">
                <div>
                   <div className="font-semibold text-sm text-zinc-800">{rfq.product_name}</div>
                   <div className="text-xs text-muted-foreground mt-1">Ref: {rfq.id.substring(0, 10)}... | {rfq.quantity} units</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                   <StatusBadge status={rfq.status} />
                   <Link href={`/rfq/${rfq.id}`}>
                      <Button size="sm" variant="ghost" className="text-xs h-7 text-blue-600">View Thread</Button>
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

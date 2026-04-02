import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';

interface CostBreakdownProps {
  baseValue: number;
  duty: number;
  gst: number;
  freight: number;
  total_cost: number;
}

export function CostBreakdownCard({ costs }: { costs: CostBreakdownProps }) {
  if (!costs) return null;

  return (
    <Card className="bg-zinc-50 border-zinc-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Estimated Landed Cost</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Product Value</span>
          <span className="font-medium">${costs.baseValue.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Estimated Freight</span>
          <span className="font-medium">${costs.freight.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Import Duty</span>
          <span className="font-medium">${costs.duty.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">GST / Taxes</span>
          <span className="font-medium">${costs.gst.toLocaleString()}</span>
        </div>
        <div className="border-t pt-2 flex justify-between font-bold text-lg mt-2">
          <span>Net Total</span>
          <span className="text-primary">${costs.total_cost.toLocaleString()}</span>
        </div>
      </CardContent>
    </Card>
  );
}

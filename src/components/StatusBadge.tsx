import React from 'react';
import { Badge } from '@/components/ui/badge';

type StatusType = 'DRAFT' | 'SUBMITTED' | 'REVIEWING' | 'QUOTED' | 'ACCEPTED' | 'REJECTED' | 'PENDING' | 'BOOKED' | 'IN_TRANSIT' | 'CUSTOMS' | 'DELIVERED' | 'CANCELLED';

export function StatusBadge({ status }: { status: StatusType }) {
  let colorClass = '';
  switch (status) {
    case 'DELIVERED':
    case 'ACCEPTED':
      colorClass = 'bg-green-100 text-green-800 border-green-200';
      break;
    case 'IN_TRANSIT':
    case 'CUSTOMS':
    case 'REVIEWING':
    case 'QUOTED':
    case 'BOOKED':
      colorClass = 'bg-blue-100 text-blue-800 border-blue-200';
      break;
    case 'REJECTED':
    case 'CANCELLED':
      colorClass = 'bg-red-100 text-red-800 border-red-200';
      break;
    default:
      colorClass = 'bg-gray-100 text-gray-800 border-gray-200';
  }

  return (
    <Badge variant="outline" className={`${colorClass} whitespace-nowrap`}>
      {status}
    </Badge>
  );
}

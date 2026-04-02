import React from 'react';

export type TimelineEvent = {
  status: string;
  activity_date: string;
  location?: string;
  description?: string;
};

const STAGES = [
  "RFQ_APPROVED",
  "SUPPLIER_FINALIZED",
  "PRODUCTION",
  "QUALITY_CHECK",
  "SHIPPING",
  "CUSTOMS_CLEARANCE",
  "DELIVERED"
];

function formatLabel(tag: string) {
   return tag.replace(/_/g, ' ');
}

export function ShipmentTimeline({ activities }: { activities: TimelineEvent[] }) {
  // Map actions by status to easily extract timestamps
  const activityMap = new Map<string, TimelineEvent>();
  activities.forEach(a => activityMap.set(a.status, a));
  
  let currentStageIndex = -1;
  STAGES.forEach((s, i) => {
     if (activityMap.has(s)) currentStageIndex = i;
  });

  return (
    <div className="relative pl-6 space-y-6 before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-blue-200 before:to-transparent">
      {STAGES.map((stage, idx) => {
        const isCompleted = idx < currentStageIndex;
        const isCurrent = idx === currentStageIndex;
        const activity = activityMap.get(stage);
        
        return (
          <div key={stage} className="relative flex items-center md:justify-between md:odd:flex-row-reverse group is-active">
            <div className={`flex items-center justify-center w-6 h-6 rounded-full border-2 bg-white md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shrink-0 ${isCompleted ? 'border-green-500 bg-green-500' : isCurrent ? 'border-blue-500 bg-blue-100' : 'border-zinc-300'}`}>
               {isCompleted && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
               )}
               {isCurrent && (
                  <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
               )}
            </div>
            
            <div className={`w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-lg border shadow-sm transition-all ${isCurrent ? 'bg-blue-50/50 border-blue-200' : 'bg-white'}`}>
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className={`font-semibold text-sm capitalize ${isCurrent ? 'text-blue-700' : isCompleted ? 'text-zinc-800' : 'text-zinc-400'}`}>
                   {formatLabel(stage)}
                </div>
                {activity?.activity_date && (
                   <time className="text-xs text-zinc-500 font-mono">
                      {new Date(activity.activity_date).toLocaleDateString()} {new Date(activity.activity_date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                   </time>
                )}
              </div>
              <div className="text-zinc-500 text-xs">
                {activity?.description ? activity.description : (isCompleted ? 'Stage finalized.' : isCurrent ? 'In progress...' : 'Awaiting start')}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

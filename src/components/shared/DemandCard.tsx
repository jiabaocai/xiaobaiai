import React from 'react';
import { Demand } from '../../types';
import { Clock, DollarSign, Tag } from 'lucide-react';
import { cn } from '../../lib/utils';

interface DemandCardProps {
  demand: Demand;
  locked?: boolean;
}

const DemandCard: React.FC<DemandCardProps> = ({ demand, locked }) => {
  const statusColors = {
    pending: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    ongoing: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    completed: 'bg-green-500/20 text-green-400 border-green-500/30',
    cancelled: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  };

  const statusLabels = {
    pending: '待接单',
    ongoing: '进行中',
    completed: '已完成',
    cancelled: '已取消',
  };

  return (
    <div className="glass rounded-2xl p-4 mb-4 relative overflow-hidden transition-all active:scale-95">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-base flex-1 pr-2 line-clamp-1">{demand.title}</h3>
        <span className={cn("text-[10px] px-2 py-0.5 rounded-full border", statusColors[demand.status])}>
          {statusLabels[demand.status]}
        </span>
      </div>
      
      <p className="text-muted-foreground text-xs mb-3 line-clamp-2">{demand.description}</p>
      
      <div className="flex flex-wrap gap-1 mb-4">
        {demand.tags.map(tag => (
          <span key={tag} className="flex items-center bg-white/5 text-[10px] px-2 py-0.5 rounded-md border border-white/5 text-muted-foreground">
            <Tag className="w-2 h-2 mr-1" />
            {tag}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center text-xs">
        <div className="flex items-center text-primary font-bold">
          <DollarSign className="w-3 h-3 mr-0.5" />
          {demand.budget}
        </div>
        <div className="flex items-center text-muted-foreground">
          <Clock className="w-3 h-3 mr-1" />
          {demand.time}
        </div>
      </div>

      {locked && (
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center p-4 text-center">
          <div className="bg-primary/90 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg">
            登录后查看更多
          </div>
        </div>
      )}
    </div>
  );
};

export default DemandCard;

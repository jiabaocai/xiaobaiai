import React from 'react';
import { Expert } from '../../types';
import { Star, Briefcase } from 'lucide-react';

interface ExpertCardProps {
  expert: Expert;
  locked?: boolean;
}

const ExpertCard: React.FC<ExpertCardProps> = ({ expert, locked }) => {
  return (
    <div className="glass rounded-2xl p-4 mb-4 relative overflow-hidden transition-all active:scale-95">
      <div className="flex items-start space-x-4">
        <img src={expert.avatar} alt={expert.name} className="w-14 h-14 rounded-full border-2 border-primary/20" />
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-lg">{expert.name}</h3>
            <div className="flex items-center text-yellow-500 text-xs">
              <Star className="w-3 h-3 fill-current mr-1" />
              {expert.rating}
            </div>
          </div>
          <p className="text-primary text-sm font-medium mb-1">{expert.title}</p>
          <div className="flex flex-wrap gap-1 mb-2">
            {expert.skills.slice(0, 3).map(skill => (
              <span key={skill} className="bg-white/5 text-[10px] px-2 py-0.5 rounded-full border border-white/10">
                {skill}
              </span>
            ))}
          </div>
          <p className="text-muted-foreground text-xs line-clamp-2">{expert.intro}</p>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-muted-foreground uppercase tracking-wider">
        <div className="flex items-center">
          <Briefcase className="w-3 h-3 mr-1" />
          成交 {expert.cases}+
        </div>
        <div className="text-primary font-bold">查看详情 →</div>
      </div>

      {locked && (
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center p-4 text-center">
          <div className="bg-primary/90 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg">
            登录后查看详情
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpertCard;

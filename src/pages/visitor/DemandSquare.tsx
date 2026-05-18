import React, { useState } from 'react';
import { mockDemands } from '../../lib/mockData';
import { useAuth } from '../../contexts/AuthContext';
import { Search, Lock } from 'lucide-react';
import { cn } from '../../lib/utils';

const DemandSquare: React.FC = () => {
  const { login } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const visibleDemands = mockDemands.slice(0, 3);
  const lockedDemands = mockDemands.slice(3, 5);

  const statusMap: Record<string, { label: string; color: string }> = {
    pending: { label: '待接单', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' },
    ongoing: { label: '进行中', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
    completed: { label: '已完成', color: 'text-green-400 bg-green-500/10 border-green-500/20' },
    cancelled: { label: '已取消', color: 'text-muted-foreground bg-white/5 border-white/10' },
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-black">需求广场</h1>
          <div className="text-xs text-muted-foreground">登录后查看全部</div>
        </div>

        {/* Disabled search hint */}
        <div className="relative mb-4 opacity-50 pointer-events-none">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <div className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-sm text-muted-foreground">
            登录后可搜索需求...
          </div>
        </div>
      </div>

      {/* Visible demands */}
      <div className="px-5 space-y-3">
        {visibleDemands.map((demand) => {
          const st = statusMap[demand.status] || statusMap.pending;
          return (
            <div key={demand.id} className="glass rounded-2xl p-4 active:scale-[0.98] transition-all cursor-pointer" onClick={() => setShowLoginModal(true)}>
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-sm flex-1 mr-2">{demand.title}</h3>
                <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0", st.color)}>
                  {st.label}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{demand.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {demand.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[9px] bg-white/5 border border-white/10 text-muted-foreground px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
                <span className="text-sm font-black text-primary">{demand.budget}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Blurred locked demands */}
      <div className="relative px-5 mt-3">
        <div className="space-y-3 blur-sm pointer-events-none select-none">
          {lockedDemands.map((demand) => (
            <div key={demand.id} className="glass rounded-2xl p-4 opacity-50">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-sm">{demand.title}</h3>
                <span className="text-[10px] bg-white/5 border border-white/10 text-muted-foreground px-2 py-0.5 rounded-full">待接单</span>
              </div>
              <p className="text-xs text-muted-foreground">{demand.description}</p>
            </div>
          ))}
        </div>

        {/* Lock overlay */}
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer"
          onClick={() => setShowLoginModal(true)}
        >
          <div className="glass border border-primary/30 rounded-2xl px-6 py-5 text-center shadow-2xl mx-8">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Lock className="w-5 h-5 text-primary" />
            </div>
            <p className="text-sm font-bold mb-1">还有更多需求等你来抢</p>
            <p className="text-xs text-muted-foreground mb-4">登录后查看全部最新需求</p>
            <button 
              onClick={(e) => { e.stopPropagation(); login('13800000000'); }}
              className="w-full bg-primary text-white py-2.5 rounded-xl font-bold text-sm active:scale-95 transition-all"
            >
              立即登录
            </button>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-32" />

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowLoginModal(false)} />
          <div className="relative w-full bg-card border-t border-white/10 rounded-t-[2rem] p-6 animate-in slide-in-from-bottom duration-300 max-w-md mx-auto">
            <div className="w-10 h-1 bg-white/15 rounded-full mx-auto mb-6" />
            <div className="text-center mb-6">
              <div className="text-2xl mb-2">🔍</div>
              <h3 className="text-lg font-bold mb-1">登录后查看更多需求</h3>
              <p className="text-sm text-muted-foreground">注册即可查看全部需求，开始接单</p>
            </div>
            <button 
              onClick={() => login('13800000000')}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all"
            >
              微信一键登录
            </button>
            <button onClick={() => setShowLoginModal(false)} className="w-full py-3 text-muted-foreground text-sm mt-2">
              暂不登录
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemandSquare;

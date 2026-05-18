import React, { useState } from 'react';
import { mockDemands } from '../../lib/mockData';
import { cn } from '../../lib/utils';
import { ChevronRight, Clock, MessageSquare, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MyOrders: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();

  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'ongoing', label: '进行中' },
    { id: 'completed', label: '已完成' },
    { id: 'cancelled', label: '已拒绝' },
  ];

  const statusConfig: Record<string, { label: string; color: string }> = {
    pending: { label: '待接受', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' },
    ongoing: { label: '进行中', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
    completed: { label: '已完成', color: 'text-green-400 bg-green-500/10 border-green-500/20' },
    cancelled: { label: '已拒绝', color: 'text-muted-foreground bg-white/5 border-white/10' },
  };

  const myOrders = mockDemands.filter(d => d.status !== 'pending');
  const filtered = activeTab === 'all' ? myOrders : myOrders.filter(d => d.status === activeTab);

  // Fake progress data
  const progressMap: Record<string, number> = {
    'd2': 40,
    'd3': 100,
    'd5': 0,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-black">我的接单</h1>
          {/* Summary */}
          <div className="flex items-center space-x-1 text-xs text-muted-foreground glass px-3 py-1.5 rounded-full">
            <TrendingUp className="w-3.5 h-3.5 text-primary" />
            <span>累计 <span className="font-bold text-primary">¥24.5k</span></span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border",
                activeTab === tab.id
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                  : "bg-white/5 text-muted-foreground border-white/10"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders list */}
      <div className="px-5 pb-8 space-y-3">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <div className="text-4xl mb-3">📦</div>
            <p className="text-muted-foreground text-sm">暂无相关订单</p>
          </div>
        ) : (
          filtered.map((order) => {
            const st = statusConfig[order.status] || statusConfig.ongoing;
            const progress = progressMap[order.id];
            return (
              <div key={order.id} className="glass rounded-2xl overflow-hidden active:scale-[0.98] transition-all cursor-pointer" onClick={() => navigate(`/technician/order/${order.id}`)}>
                <div className="px-4 py-4">
                  {/* Top */}
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-sm flex-1 mr-2 leading-tight">{order.title}</h3>
                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0", st.color)}>
                      {st.label}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{order.description}</p>

                  {/* Meta */}
                  <div className="flex items-center space-x-3 mb-3 text-[10px] text-muted-foreground">
                    <span className="flex items-center space-x-1"><Clock className="w-3 h-3" /><span>接单于 {order.time}</span></span>
                    <span className="text-primary font-bold">{order.budget}</span>
                  </div>

                  {/* Progress bar (for ongoing) */}
                  {order.status === 'ongoing' && progress !== undefined && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] text-muted-foreground">项目进度</span>
                        <span className="text-[10px] text-primary font-bold">{progress}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {order.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[9px] bg-white/5 border border-white/10 text-muted-foreground px-2 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>

                {/* Action row */}
                {order.status === 'ongoing' && (
                  <div className="flex border-t border-white/5">
                    <button className="flex-1 py-2.5 text-[11px] font-medium text-muted-foreground active:bg-white/5 transition-colors border-r border-white/5 flex items-center justify-center space-x-1">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>去沟通</span>
                    </button>
                    <button className="flex-1 py-2.5 text-[11px] font-bold text-primary active:bg-primary/5 transition-colors flex items-center justify-center space-x-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>更新进度</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MyOrders;

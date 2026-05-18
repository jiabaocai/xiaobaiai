import React, { useState } from 'react';
import { mockDemands } from '../../lib/mockData';
import { cn } from '../../lib/utils';
import { Search, Plus, ChevronRight, Clock, Users, Zap, Globe, AlertCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MyDemands: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [expandedTip, setExpandedTip] = useState<string | null>(null);
  const [showApplicantModal, setShowApplicantModal] = useState(false);
  const [showTechnicianModal, setShowTechnicianModal] = useState(false);
  const [currentDemandId, setCurrentDemandId] = useState<string | null>(null);
  const navigate = useNavigate();

  // 跳转到详情页
  const goToDetail = (demandId: string) => {
    navigate(`/requester/demand/${demandId}`);
  };

  const now = new Date('2026-05-14T14:38:00');

  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'pending', label: '待接单' },
    { id: 'ongoing', label: '进行中' },
    { id: 'completed', label: '已完成' },
    { id: 'cancelled', label: '已取消' },
  ];

  const statusConfig: Record<string, { label: string; color: string }> = {
    pending: { label: '待接单', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' },
    ongoing: { label: '进行中', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
    completed: { label: '已完成', color: 'text-green-400 bg-green-500/10 border-green-500/20' },
    cancelled: { label: '已取消', color: 'text-muted-foreground bg-white/5 border-white/10' },
  };

  // 公开广场 + 待接单 + 超过24小时 → 超时提示
  const isLongPending = (demand: typeof mockDemands[0]) => {
    if (demand.status !== 'pending') return false;
    const hoursDiff = (now.getTime() - demand.createdAt.getTime()) / (1000 * 60 * 60);
    return hoursDiff >= 24;
  };

  // 公开广场超时 + 无人申请 → 需要改为系统派单
  const needsSwitchToSystem = (demand: typeof mockDemands[0]) => {
    if (demand.dispatchType !== 'public') return false;
    if (demand.status !== 'pending') return false;
    const hoursDiff = (now.getTime() - demand.createdAt.getTime()) / (1000 * 60 * 60);
    const hasNoApplicants = (demand.applicants ?? 0) === 0;
    return hoursDiff >= 24 && hasNoApplicants;
  };

  const getHoursAgo = (createdAt: Date) => {
    const hours = Math.floor((now.getTime() - createdAt.getTime()) / (1000 * 60 * 60));
    if (hours >= 24) return `${Math.floor(hours / 24)}天`;
    return `${hours}小时`;
  };

  const filteredDemands = activeTab === 'all'
    ? mockDemands
    : mockDemands.filter(d => d.status === activeTab);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-black">我的需求</h1>
          <button 
            onClick={() => navigate('/requester/ai-post')}
            className="flex items-center space-x-1.5 bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-full text-xs font-semibold active:scale-95 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>发布新需求</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary/40 transition-colors placeholder:text-muted-foreground"
            placeholder="搜索我的需求..."
          />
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

      {/* Demand list */}
      <div className="px-5 pb-8 space-y-3">
        {filteredDemands.length === 0 ? (
          <div className="py-20 text-center">
            <div className="text-4xl mb-3">📋</div>
            <p className="text-muted-foreground text-sm mb-4">暂无相关需求</p>
            <button 
              onClick={() => navigate('/requester/ai-post')}
              className="bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-xl text-sm font-medium active:scale-95 transition-all"
            >
              去发布需求
            </button>
          </div>
        ) : (
          filteredDemands.map((demand) => {
            const st = statusConfig[demand.status] || statusConfig.pending;
            const longPending = isLongPending(demand);
            const needsSwitch = needsSwitchToSystem(demand);
            const showTip = expandedTip === demand.id;
            const applicants = demand.applicants ?? 0;

            return (
              <div key={demand.id} className="glass rounded-2xl overflow-hidden">
                {/* 点击卡片主体跳转详情页 */}
                <div 
                  className="px-4 py-4 cursor-pointer active:bg-white/5 transition-all"
                  onClick={() => goToDetail(demand.id)}
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-sm flex-1 mr-2 leading-tight">{demand.title}</h3>
                    <div className="flex items-center space-x-1.5 flex-shrink-0">
                      {/* 系统派单超时气泡 — 公开广场改为系统派单不用气泡 */}
                      {longPending && demand.dispatchType === 'system' && (
                        <button
                          onClick={(e) => { e.stopPropagation(); setExpandedTip(showTip ? null : demand.id); }}
                          className="flex items-center space-x-1 bg-orange-500/10 border border-orange-500/20 text-orange-400 px-2 py-0.5 rounded-full text-[9px] font-bold"
                        >
                          <AlertCircle className="w-3 h-3" />
                          <span>未接单</span>
                        </button>
                      )}
                      {/* 派单类型标签 */}
                      <span className={cn(
                        "text-[9px] font-bold px-2 py-0.5 rounded-full border flex items-center space-x-0.5",
                        demand.dispatchType === 'system'
                          ? 'text-primary bg-primary/10 border-primary/20'
                          : 'text-muted-foreground/70 bg-white/5 border-white/10'
                      )}>
                        {demand.dispatchType === 'system' ? (
                          <><Zap className="w-2.5 h-2.5" /><span>系统派单</span></>
                        ) : (
                          <><Globe className="w-2.5 h-2.5" /><span>公开广场</span></>
                        )}
                      </span>
                      {/* 状态标签 */}
                      <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border", st.color)}>
                        {st.label}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{demand.description}</p>

                  {/* Meta */}
                  <div className="flex items-center space-x-3 mb-3 text-[10px] text-muted-foreground">
                    <span className="flex items-center space-x-1"><Clock className="w-3 h-3" /><span>{demand.time}</span></span>
                    {/* 公开广场 + 待接单 → 显示申请人数 */}
                    {demand.dispatchType === 'public' && demand.status === 'pending' && (
                      <span className={cn(
                        "flex items-center space-x-1",
                        applicants > 0 ? 'text-primary' : 'text-orange-400'
                      )}>
                        <Users className="w-3 h-3" />
                        <span>{applicants > 0 ? `${applicants}人已申请` : '暂无申请'}</span>
                      </span>
                    )}
                    {/* 系统派单 + 待接单 → 显示派单状态 */}
                    {demand.dispatchType === 'system' && demand.status === 'pending' && (
                      <span className="flex items-center space-x-1 text-primary">
                        <Zap className="w-3 h-3" />
                        <span>已派单 {getHoursAgo(demand.createdAt)}</span>
                      </span>
                    )}
                  </div>

                  {/* Bottom row */}
                  <div className="flex items-end justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {demand.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[9px] bg-white/5 border border-white/10 text-muted-foreground px-2 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>

                    {/* 操作按钮区 - 阻止冒泡，点击跳详情 */}
                    {demand.status === 'pending' && (
                      <div className="flex flex-col items-end space-y-1.5 ml-2">
                        <span className="text-sm font-black text-primary">{demand.budget}</span>
                        {needsSwitch ? (
                          // 公开广场超时无人申请 → 直接显示改为系统派单
                          <button
                            onClick={(e) => { e.stopPropagation(); setExpandedTip(showTip ? null : demand.id); }}
                            className="flex items-center space-x-1 bg-orange-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl active:scale-95 transition-all"
                          >
                            <span>改为系统派单</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        ) : demand.dispatchType === 'system' ? (
                          // 系统派单 → 查看平台匹配的技术方
                          <button
                            onClick={(e) => { e.stopPropagation(); goToDetail(demand.id); }}
                            className="flex items-center space-x-1 bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold px-3 py-1.5 rounded-xl active:scale-95 transition-all"
                          >
                            <Zap className="w-3 h-3" />
                            <span>查看匹配技术方</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        ) : (
                          // 公开广场有申请人 → 查看申请人
                          <button
                            onClick={(e) => { e.stopPropagation(); goToDetail(demand.id); }}
                            className="flex items-center space-x-1 bg-white/5 border border-white/10 text-muted-foreground text-[10px] font-bold px-3 py-1.5 rounded-xl active:scale-95 transition-all"
                          >
                            <Users className="w-3 h-3" />
                            <span>查看申请人</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    )}
                    {demand.status !== 'pending' && (
                      <div className="flex items-center space-x-2 ml-2">
                        <span className="text-sm font-black text-primary">{demand.budget}</span>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                </div>

                {/* 超时展开详情面板 */}
                {showTip && longPending && (
                  <div className="mx-4 mb-3 bg-orange-500/10 border border-orange-500/20 rounded-2xl p-3.5">
                    <div className="flex items-start space-x-2.5">
                      <AlertCircle className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        {demand.dispatchType === 'system' ? (
                          // 系统派单超时
                          <>
                            <p className="text-xs font-semibold text-orange-300 mb-0.5">
                              已派单 {getHoursAgo(demand.createdAt)}，技术方暂未确认接单
                            </p>
                            <p className="text-[10px] text-orange-400/60 mb-2.5">
                              可联系平台催促或更换匹配的技术专家
                            </p>
                            <button
                              onClick={(e) => { e.stopPropagation(); setExpandedTip(null); }}
                              className="w-full flex items-center justify-center space-x-1.5 bg-primary text-white text-[10px] font-bold py-2 px-3 rounded-xl active:scale-95 transition-all"
                            >
                              <Zap className="w-3 h-3" />
                              <span>查看匹配技术方</span>
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          </>
                        ) : needsSwitch ? (
                          // 公开广场超时无人申请
                          <>
                            <p className="text-xs font-semibold text-orange-300 mb-0.5">
                              已在公开广场发布 {getHoursAgo(demand.createdAt)}，暂无技术方申请
                            </p>
                            <p className="text-[10px] text-orange-400/60 mb-2.5">
                              改为系统派单后，平台将为你主动推送并匹配合适的技术专家
                            </p>
                            <button
                              onClick={(e) => { e.stopPropagation(); setExpandedTip(null); }}
                              className="w-full flex items-center justify-center space-x-1.5 bg-orange-500 text-white text-[10px] font-bold py-2 px-3 rounded-xl active:scale-95 transition-all"
                            >
                              <span>确认改为系统派单</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </>
                        ) : (
                          // 公开广场超时但有申请人
                          <>
                            <p className="text-xs font-semibold text-orange-300 mb-0.5">
                              已发布 {getHoursAgo(demand.createdAt)}，{applicants}人已申请，暂未确认接单
                            </p>
                            <p className="text-[10px] text-orange-400/60 mb-2.5">
                              可点击下方按钮查看申请人，或联系平台催促
                            </p>
                            <button
                              onClick={(e) => { e.stopPropagation(); setExpandedTip(null); }}
                              className="w-full flex items-center justify-center space-x-1.5 bg-primary text-white text-[10px] font-bold py-2 px-3 rounded-xl active:scale-95 transition-all"
                            >
                              <Users className="w-3 h-3" />
                              <span>查看申请人</span>
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* 非待接单状态：底部按钮行 */}
                {demand.status === 'ongoing' && (
                  <div className="flex border-t border-white/5">
                    <button 
                      onClick={(e) => { e.stopPropagation(); goToDetail(demand.id); }}
                      className="flex-1 py-2.5 text-[11px] font-bold text-primary active:bg-primary/5 transition-colors"
                    >
                      去沟通
                    </button>
                  </div>
                )}
                {demand.status === 'completed' && (
                  <div className="flex border-t border-white/5">
                    <button 
                      onClick={(e) => { e.stopPropagation(); goToDetail(demand.id); }}
                      className="flex-1 py-2.5 text-[11px] font-bold text-primary active:bg-primary/5 transition-colors"
                    >
                      评价
                    </button>
                  </div>
                )}
                {demand.status === 'cancelled' && (
                  <div className="flex border-t border-white/5">
                    <button className="flex-1 py-2.5 text-[11px] font-medium text-muted-foreground active:bg-white/5 transition-colors">
                      删除需求
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); goToDetail(demand.id); }}
                      className="flex-1 py-2.5 text-[11px] font-bold text-primary active:bg-primary/5 transition-colors border-l border-white/5"
                    >
                      重新发布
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

export default MyDemands;

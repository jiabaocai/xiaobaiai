import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Clock, Zap, Mail, Globe, ChevronRight, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';
import { mockDemands } from '../../lib/mockData';

type DemandSource = 'invite' | 'push' | 'public';
type FilterTab = 'all' | 'invite' | 'push' | 'public';

interface EnrichedDemand {
  id: string;
  title: string;
  description: string;
  budget: string;
  tags: string[];
  source: DemandSource;
  countdown?: string; // e.g. "13:42"
  industry?: string;
  deliveryTime?: string;
  requester?: string;
}

const enrichedDemands: EnrichedDemand[] = [
  {
    id: 'd1',
    title: '电商平台AI客服系统',
    description: '需要接入大模型实现7×24小时自动应答，支持多轮对话与意图识别。',
    budget: '¥5,000-10,000',
    tags: ['NLP', '大模型', '电商'],
    source: 'invite',
    countdown: '12:48',
    industry: '电商',
    deliveryTime: '2-4周',
    requester: '李总',
  },
  {
    id: 'd2',
    title: '金融风控数据分析模型',
    description: '针对贷款申请数据进行风险评估，输出信用得分与风险等级。',
    budget: '¥15,000-30,000',
    tags: ['数据分析', '金融', '机器学习'],
    source: 'push',
    countdown: '08:21',
    industry: '金融',
    deliveryTime: '1-3月',
    requester: '张经理',
  },
  {
    id: 'd3',
    title: '智能图像识别小程序',
    description: '通过拍照识别植物种类并给出养护建议，需要支持离线识别。',
    budget: '¥3,000-5,000',
    tags: ['计算机视觉', '移动端', '植物识别'],
    source: 'public',
    industry: '农业/生活',
    deliveryTime: '1-2周',
    requester: '王女士',
  },
  {
    id: 'd4',
    title: '企业知识库AI助手',
    description: '基于企业内部文档构建问答系统，支持PDF、Word等多种格式。',
    budget: '¥8,000-12,000',
    tags: ['RAG', '知识库', '企业应用'],
    source: 'public',
    industry: '企业服务',
    deliveryTime: '2-4周',
    requester: '陈老板',
  },
  {
    id: 'd5',
    title: '社区团购小程序',
    description: '需要拼团和分销功能，目标是社区团购场景，需要AI辅助选品推荐。',
    budget: '¥20,000-50,000',
    tags: ['小程序', '电商', 'AI推荐'],
    source: 'push',
    countdown: '14:05',
    industry: '社区电商',
    deliveryTime: '2-4周',
    requester: '赵总',
  },
  {
    id: 'd6',
    title: '智能排课系统',
    description: '利用遗传算法解决学校排课冲突问题，支持多种约束条件。',
    budget: '¥10,000-15,000',
    tags: ['算法优化', '教育', '排课'],
    source: 'public',
    industry: '教育',
    deliveryTime: '1-3月',
    requester: '刘校长',
  },
];

const sourceConfig = {
  invite: { label: '合作邀请', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20', icon: Mail, badgeIcon: '💌' },
  push: { label: '平台推送', color: 'text-primary bg-primary/10 border-primary/20', icon: Zap, badgeIcon: '⏰' },
  public: { label: '公开广场', color: 'text-muted-foreground bg-white/5 border-white/10', icon: Globe, badgeIcon: '🌐' },
};

const DemandSquare: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  const filterTabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: '全部', count: enrichedDemands.length },
    { id: 'invite', label: '邀请我的', count: enrichedDemands.filter(d => d.source === 'invite').length },
    { id: 'push', label: '平台推送', count: enrichedDemands.filter(d => d.source === 'push').length },
    { id: 'public', label: '公开广场', count: enrichedDemands.filter(d => d.source === 'public').length },
  ];

  const filtered = enrichedDemands.filter(d => {
    const matchSource = activeFilter === 'all' || d.source === activeFilter;
    const matchSearch = !searchText || d.title.includes(searchText) || d.tags.some(t => t.includes(searchText));
    return matchSource && matchSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-black">需求广场</h1>
          <button className="glass p-2.5 rounded-xl flex items-center space-x-1.5 text-xs font-medium text-muted-foreground active:scale-95 transition-all">
            <Filter className="w-4 h-4" />
            <span>筛选</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="搜索需求..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary/40 transition-colors placeholder:text-muted-foreground"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-hide">
          {filterTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={cn(
                "flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border",
                activeFilter === tab.id
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                  : "bg-white/5 text-muted-foreground border-white/10 hover:text-foreground"
              )}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className={cn(
                  "ml-1.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold",
                  activeFilter === tab.id ? "bg-white/20" : "bg-white/10"
                )}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* AI Member Banner (for non-members) */}
      <div className="px-5 mb-3">
        <div className="bg-gradient-to-r from-primary/15 to-purple-500/15 border border-primary/20 rounded-2xl p-3.5 flex items-center space-x-3">
          <div className="w-9 h-9 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-bold mb-0.5">开通会员，解锁高级搜索 + AI智能匹配</div>
            <div className="text-[10px] text-muted-foreground">普通技术方可见全部需求，会员额外获得优先匹配推送</div>
          </div>
          <ChevronRight className="w-4 h-4 text-primary flex-shrink-0" />
        </div>
      </div>

      {/* Demands List */}
      <div className="px-5 pb-8 space-y-3">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-muted-foreground text-sm">暂无符合条件的需求</p>
          </div>
        ) : (
          filtered.map((demand) => {
            const cfg = sourceConfig[demand.source];
            return (
              <div key={demand.id} className="glass rounded-2xl overflow-hidden active:scale-[0.98] transition-all cursor-pointer" onClick={() => navigate(`/technician/demand/${demand.id}`)}>
                {/* Top badge bar */}
                <div className={cn("flex items-center justify-between px-4 py-2 border-b border-white/5", 
                  demand.source === 'invite' ? 'bg-yellow-500/5' :
                  demand.source === 'push' ? 'bg-primary/5' : 'bg-transparent'
                )}>
                  <div className={cn("flex items-center space-x-1.5 text-[10px] font-bold border px-2 py-0.5 rounded-full", cfg.color)}>
                    <span>{cfg.badgeIcon}</span>
                    <span>{cfg.label}</span>
                  </div>
                  {demand.countdown && (
                    <div className="flex items-center space-x-1 text-[10px] text-orange-400 font-bold">
                      <Clock className="w-3 h-3" />
                      <span>{demand.countdown} 后失效</span>
                    </div>
                  )}
                </div>

                {/* Card body */}
                <div className="px-4 py-3.5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-sm leading-tight flex-1 mr-2">{demand.title}</h3>
                    <div className="text-sm font-black text-primary whitespace-nowrap">{demand.budget}</div>
                  </div>
                  
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                    {demand.description}
                  </p>

                  {/* Meta info */}
                  <div className="flex items-center space-x-3 mb-3 text-[10px] text-muted-foreground">
                    {demand.industry && (
                      <span className="flex items-center space-x-1">
                        <span>📂</span><span>{demand.industry}</span>
                      </span>
                    )}
                    {demand.deliveryTime && (
                      <span className="flex items-center space-x-1">
                        <span>⏰</span><span>{demand.deliveryTime}</span>
                      </span>
                    )}
                    {demand.requester && (
                      <span className="flex items-center space-x-1">
                        <span>👤</span><span>{demand.requester}</span>
                      </span>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="flex items-center space-x-2">
                    <div className="flex flex-wrap gap-1.5 flex-1">
                      {demand.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[9px] bg-white/5 text-muted-foreground border border-white/10 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {/* Action Button */}
                    {demand.source === 'invite' && (
                      <button className="bg-yellow-500 text-black text-[10px] font-bold px-3 py-1.5 rounded-full active:scale-95 transition-all flex-shrink-0">
                        立即接单
                      </button>
                    )}
                    {demand.source === 'push' && (
                      <button className="bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-full active:scale-95 transition-all flex-shrink-0">
                        抢先接单
                      </button>
                    )}
                    {demand.source === 'public' && (
                      <button className="glass border border-white/10 text-[10px] font-medium px-3 py-1.5 rounded-full active:scale-95 transition-all flex-shrink-0 text-muted-foreground">
                        申请接单
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default DemandSquare;

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, 
  ArrowRight,
  Clock,
  ChevronRight,
  Crown,
  Megaphone,
  Star,
  Target,
  CheckCircle,
  XCircle,
  Briefcase,
  Users,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';

// ==============================
// 数据模型
// ==============================

// Banner 置顶数据
const BANNER_DEMANDS = [
  {
    id: 1,
    title: '连锁品牌小程序开发',
    subtitle: '某知名美业连锁品牌 · 预算充足',
    budget: '¥30k-80k',
    deadline: '急招',
    tags: ['小程序', '会员体系', 'SaaS'],
    badge: '置顶',
    gradient: 'from-orange-500 via-primary to-purple-500',
  },
  {
    id: 2,
    title: 'AI智能客服系统搭建',
    subtitle: '电商客户 · 长期合作',
    budget: '¥15k-40k',
    deadline: '本周内',
    tags: ['AI大模型', '客服', 'API对接'],
    badge: '加急',
    gradient: 'from-blue-500 via-cyan-500 to-teal-400',
  },
  {
    id: 3,
    title: '社区团购小程序开发',
    subtitle: '本地生活平台 · 快速上线',
    budget: '¥8k-20k',
    deadline: '本周内',
    tags: ['小程序', '拼团', '分销'],
    badge: '置顶',
    gradient: 'from-green-500 via-emerald-500 to-teal-400',
  },
];

// 邀请接单 — 需求方主动邀请
const INVITED_DEMANDS = [
  { 
    id: 1,
    title: '品牌官网+小程序商城', 
    budget: '¥25k-50k', 
    countdown: '23:05', 
    deadline: '本周内',
    client: '某美业连锁品牌',
    tags: ['官网', '小程序', '商城'],
  },
  { 
    id: 2,
    title: '企业内部CRM系统', 
    budget: '¥15k-30k', 
    countdown: '18:30', 
    deadline: '2周内',
    client: '某科技公司',
    tags: ['CRM', 'SaaS'],
  },
];

// 平台推送 — 系统智能匹配推送
const PUSHED_DEMANDS = [
  { 
    id: 3,
    title: 'AI数字人直播系统', 
    budget: '¥50k-100k', 
    countdown: '10:15', 
    deadline: '急招',
    client: '某MCN机构',
    tags: ['AI数字人', '直播', '大模型'],
  },
  { 
    id: 4,
    title: '微信小程序分销系统', 
    budget: '¥8k-15k', 
    countdown: '08:45', 
    deadline: '本周内',
    client: '某电商平台',
    tags: ['小程序', '分销', '商城'],
  },
];

// 进行中的订单
const ONGOING_ORDERS = [
  { 
    id: 1,
    title: '社区团购小程序开发',
    client: '某社区电商',
    progress: 65,
    deadline: '还剩3天',
    status: '进行中' as const,
    step: 'UI设计阶段',
  },
  { 
    id: 2,
    title: '品牌官网定制开发',
    client: '某美业品牌',
    progress: 30,
    deadline: '还剩7天',
    status: '进行中' as const,
    step: '需求确认中',
  },
];

// 最新公开需求 — 可主动申请
const PUBLIC_DEMANDS = [
  { 
    id: 1,
    title: '企业内部知识库系统', 
    budget: '¥10k-25k', 
    deadline: '本月内',
    client: '某中型企业',
    tags: ['知识库', 'AI'],
    applicants: 2,
  },
  { 
    id: 2,
    title: '生鲜配送小程序', 
    budget: '¥5k-12k', 
    deadline: '本月内',
    client: '某生鲜电商',
    tags: ['小程序', '配送'],
    applicants: 5,
  },
  { 
    id: 3,
    title: 'AI智能工单系统', 
    budget: '¥12k-30k', 
    deadline: '2周内',
    client: '某SaaS公司',
    tags: ['AI', '工单', 'B端'],
    applicants: 1,
  },
];

// ==============================
// 主组件
// ==============================
const Home: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentBanner, setCurrentBanner] = useState(0);

  // 自动轮播
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % BANNER_DEMANDS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const activeBanner = BANNER_DEMANDS[currentBanner];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 pt-10 pb-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-muted-foreground mb-0.5">
            {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })}
          </div>
          <h1 className="text-xl font-black">
            你好，{user?.name || '技术专家'} 👋
          </h1>
        </div>
        <button className="relative w-10 h-10 glass rounded-full flex items-center justify-center">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border border-background" />
        </button>
      </div>

      {/* ==============================
          BANNER 广告位（需求方付费置顶）
      ============================== */}
      <section className="px-5 mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-1.5 h-4 bg-primary rounded-full" />
          <h2 className="font-bold text-base">精选需求</h2>
          <span className="text-[10px] bg-primary/10 text-primary border border-primary/20 px-1.5 py-0.5 rounded-full font-semibold">
            付费置顶
          </span>
        </div>

        {/* Banner Card */}
        <div 
          className="relative rounded-2xl overflow-hidden cursor-pointer active:scale-[0.99] transition-transform"
          onClick={() => setCurrentBanner(prev => (prev + 1) % BANNER_DEMANDS.length)}
        >
          <div className={cn("absolute inset-0 bg-gradient-to-br opacity-90", activeBanner.gradient)} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <div className="relative px-5 py-5 flex flex-col justify-between" style={{ minHeight: '160px' }}>
            {/* 标签行 */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-1 bg-black/30 backdrop-blur-md border border-white/20 rounded-full px-2.5 py-1">
                <Crown className="w-3 h-3 text-yellow-300" />
                <span className="text-[10px] font-bold text-white">{activeBanner.badge}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                {BANNER_DEMANDS.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setCurrentBanner(i); }}
                    className={cn("h-1.5 rounded-full transition-all", i === currentBanner ? "w-4 bg-white" : "w-1.5 bg-white/40")}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-white font-black text-lg leading-tight mb-1">{activeBanner.title}</h3>
              <p className="text-white/70 text-xs mb-3">{activeBanner.subtitle}</p>
              <div className="flex flex-wrap gap-1.5">
                {activeBanner.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] font-medium text-white/80 bg-white/15 border border-white/20 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
            </div>

            <div className="flex items-end justify-between mt-3">
              <div className="flex items-center space-x-3">
                <div>
                  <div className="text-[10px] text-white/60">预算</div>
                  <div className="text-white font-black text-base">{activeBanner.budget}</div>
                </div>
                <div className="w-px h-8 bg-white/20" />
                <div>
                  <div className="text-[10px] text-white/60">截止</div>
                  <div className="text-white/90 font-bold text-sm">{activeBanner.deadline}</div>
                </div>
              </div>
              <div className="bg-white text-primary font-bold text-xs px-4 py-2 rounded-xl shadow-lg cursor-pointer" onClick={(e) => { e.stopPropagation(); navigate(`/technician/demand/${activeBanner.id}`); }}>查看详情</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center space-x-1 mt-2">
          <Megaphone className="w-3 h-3 text-muted-foreground/40" />
          <span className="text-[10px] text-muted-foreground/40">需求方可付费将此位置展示置顶需求，5秒后自动切换</span>
        </div>
      </section>

      {/* ==============================
          邀请接单（需求方主动邀请）
          按钮：接单 + 婉拒
      ============================== */}
      <section className="px-5 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-4 bg-yellow-400 rounded-full" />
            <h2 className="font-bold text-base">💌 邀请接单</h2>
            <span className="bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {INVITED_DEMANDS.length}条
            </span>
          </div>
          <span className="text-[10px] text-muted-foreground/50">已被邀请，等待你响应</span>
        </div>

        <div className="space-y-3">
          {INVITED_DEMANDS.map((d) => (
            <div key={d.id} className="rounded-2xl border border-yellow-500/30 bg-yellow-500/5 overflow-hidden cursor-pointer" onClick={() => navigate(`/technician/demand/${d.id}`)}>
              <div className="px-4 py-3">
                {/* 标签行 */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-[9px] font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 px-1.5 py-0.5 rounded-full">💌 邀请接单</span>
                    <div className="flex items-center space-x-1 text-[9px] text-[#7F77DD] font-bold">
                      <Clock className="w-3 h-3" />
                      <span>{d.countdown} 后失效</span>
                    </div>
                  </div>
                  <span className="text-[9px] text-muted-foreground/60">截止 {d.deadline}</span>
                </div>
                {/* 标题 + 客户 */}
                <div className="font-semibold text-sm mb-0.5">{d.title}</div>
                <div className="flex items-center space-x-1 text-[10px] text-muted-foreground mb-2">
                  <Users className="w-3 h-3" />
                  <span>{d.client}</span>
                </div>
                {/* 标签 */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {d.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] text-muted-foreground/70 bg-white/5 px-1.5 py-0.5 rounded">{tag}</span>
                  ))}
                </div>
                {/* 预算 + 按钮行 */}
                <div className="flex items-center justify-between">
                  <span className="text-primary font-bold text-sm">{d.budget}</span>
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center space-x-1 text-[10px] font-bold px-3 py-1.5 rounded-xl border border-white/10 text-muted-foreground hover:border-red-500/30 hover:text-red-400 transition-colors">
                      <XCircle className="w-3 h-3" />
                      <span>婉拒</span>
                    </button>
                    <button className="flex items-center space-x-1 text-[10px] font-bold px-4 py-1.5 rounded-xl bg-yellow-500 text-black">
                      <CheckCircle className="w-3 h-3" />
                      <span>接单</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==============================
          平台推送（系统派单）
          按钮：接单 + 婉拒
      ============================== */}
      <section className="px-5 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-4 bg-primary rounded-full" />
            <h2 className="font-bold text-base">⏰ 平台推送</h2>
            <span className="bg-primary/10 text-primary border border-primary/20 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {PUSHED_DEMANDS.length}条
            </span>
          </div>
          <span className="text-[10px] text-muted-foreground/50">系统智能匹配推送</span>
        </div>

        <div className="space-y-3">
          {PUSHED_DEMANDS.map((d) => (
            <div key={d.id} className="rounded-2xl border border-primary/20 bg-primary/5 overflow-hidden cursor-pointer" onClick={() => navigate(`/technician/demand/${d.id}`)}>
              <div className="px-4 py-3">
                {/* 标签行 */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-[9px] font-bold text-primary bg-primary/10 border border-primary/20 px-1.5 py-0.5 rounded-full">⏰ 平台推送</span>
                    <div className="flex items-center space-x-1 text-[9px] text-[#7F77DD] font-bold">
                      <Clock className="w-3 h-3" />
                      <span>{d.countdown} 后失效</span>
                    </div>
                  </div>
                  <span className="text-[9px] text-muted-foreground/60">截止 {d.deadline}</span>
                </div>
                {/* 标题 + 客户 */}
                <div className="font-semibold text-sm mb-0.5">{d.title}</div>
                <div className="flex items-center space-x-1 text-[10px] text-muted-foreground mb-2">
                  <Users className="w-3 h-3" />
                  <span>{d.client}</span>
                </div>
                {/* 标签 */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {d.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] text-muted-foreground/70 bg-white/5 px-1.5 py-0.5 rounded">{tag}</span>
                  ))}
                </div>
                {/* 预算 + 按钮行 */}
                <div className="flex items-center justify-between">
                  <span className="text-primary font-bold text-sm">{d.budget}</span>
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center space-x-1 text-[10px] font-bold px-3 py-1.5 rounded-xl border border-white/10 text-muted-foreground hover:border-red-500/30 hover:text-red-400 transition-colors">
                      <XCircle className="w-3 h-3" />
                      <span>婉拒</span>
                    </button>
                    <button className="flex items-center space-x-1 text-[10px] font-bold px-4 py-1.5 rounded-xl bg-primary text-white">
                      <CheckCircle className="w-3 h-3" />
                      <span>接单</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==============================
          进行中的订单
      ============================== */}
      <section className="px-5 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-4 bg-green-400 rounded-full" />
            <h2 className="font-bold text-base">🔧 进行中的订单</h2>
            <span className="bg-green-500/10 text-green-400 border border-green-500/20 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {ONGOING_ORDERS.length}个
            </span>
          </div>
          <button className="text-primary text-xs font-semibold flex items-center">
            全部订单 <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-3">
          {ONGOING_ORDERS.map((order) => (
            <div key={order.id} className="glass rounded-2xl p-4 cursor-pointer active:scale-[0.98] transition-all" onClick={() => navigate(`/technician/order/${order.id}`)}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-sm mb-0.5">{order.title}</h3>
                  <div className="flex items-center space-x-2 text-[10px] text-muted-foreground">
                    <span>{order.client}</span>
                    <span>·</span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span className="text-[#BA7517] font-medium">{order.deadline}</span>
                    </div>
                  </div>
                  {/* 当前阶段 */}
                  <div className="mt-1.5 flex items-center space-x-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span className="text-[10px] text-green-400 font-medium">{order.step}</span>
                  </div>
                </div>
                <span className="text-[9px] bg-green-500/10 text-green-400 border border-green-500/20 px-1.5 py-0.5 rounded-full font-bold ml-2 flex-shrink-0">
                  {order.status}
                </span>
              </div>
              {/* 进度条 */}
              <div className="flex items-center space-x-3">
                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all"
                    style={{ width: `${order.progress}%` }}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground font-medium w-8 text-right">{order.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==============================
          最新公开需求（可主动申请）
      ============================== */}
      <section className="px-5 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-4 bg-muted-foreground/50 rounded-full" />
            <h2 className="font-bold text-base">🌐 最新公开需求</h2>
            <span className="bg-white/5 text-muted-foreground border border-white/10 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {PUBLIC_DEMANDS.length}条
            </span>
          </div>
          <button className="text-primary text-xs font-semibold flex items-center">
            需求广场 <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-3">
          {PUBLIC_DEMANDS.map((d) => (
            <div key={d.id} className="glass rounded-2xl p-4 cursor-pointer active:scale-[0.98] transition-all" onClick={() => navigate(`/technician/demand/${d.id}`)}>
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  {/* 标签行 */}
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-[9px] font-bold text-muted-foreground bg-white/5 border border-white/10 px-1.5 py-0.5 rounded-full">🌐 公开</span>
                    <span className="text-[9px] text-muted-foreground/60">截止 {d.deadline}</span>
                    <div className="flex items-center space-x-1 text-[9px] text-muted-foreground/40">
                      <Users className="w-3 h-3" />
                      <span>{d.applicants}人已申请</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-sm mb-0.5">{d.title}</h3>
                  <div className="flex items-center space-x-1 text-[10px] text-muted-foreground/60 mb-2">
                    <span>{d.client}</span>
                  </div>
                  {/* 标签 */}
                  <div className="flex flex-wrap gap-1">
                    {d.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] text-muted-foreground/70 bg-white/5 px-1.5 py-0.5 rounded">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between ml-3 h-full">
                  <span className="text-primary font-bold text-xs whitespace-nowrap">{d.budget}</span>
                  <button className="mt-2 flex items-center space-x-1 text-[10px] font-bold px-3 py-1.5 rounded-xl bg-primary text-white active:scale-95 transition-all">
                    <Briefcase className="w-3 h-3" />
                    <span>申请接单</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==============================
          平台赋能建议（完善资料）
      ============================== */}
      <section className="px-5 mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-1.5 h-4 bg-purple-400 rounded-full" />
          <h2 className="font-bold text-base">提升接单率</h2>
        </div>
        <div className="bg-gradient-to-br from-primary/15 to-purple-500/15 border border-white/10 rounded-2xl p-5">
          <div className="flex items-start space-x-4 mb-4">
            <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm mb-1">完善个人档案，提升 3 倍曝光</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                补充技术栈标签、上传案例作品，系统将为你优先匹配高优需求，获得更多接单机会。
              </p>
            </div>
          </div>
          <button className="w-full py-3 text-xs font-bold text-primary border border-primary/30 rounded-xl active:bg-primary/5 transition-colors flex items-center justify-center space-x-2">
            <Star className="w-3.5 h-3.5" />
            <span>立即优化个人档案</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      <div className="h-10" />
    </div>
  );
};

export default Home;

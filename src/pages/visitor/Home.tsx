import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { mockCases, mockExperts } from '../../lib/mockData';
import { 
  ArrowRight, Bot, Package, Building2, Star, 
  ChevronRight, Zap, Shield, TrendingUp, CheckCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';

const Home: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { icon: Bot, label: '智能体专家', value: '326+', accent: '#7F77DD' },
    { icon: Package, label: 'AI智能体交付', value: '1,258+', accent: '#D4537E' },
    { icon: Building2, label: '企业客户', value: '200+', accent: '#1D9E75' },
  ];

  const userTestimonials = [
    {
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li',
      name: '李总',
      role: '跨境电商老板',
      content: '"1个AI提示词，帮我省了20万设计费，效果比外包还好"',
      industry: '跨境电商',
    },
    {
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang',
      name: '张总',
      role: '连锁餐饮创业者',
      content: '"AI客服上线3天，客诉率下降60%，客户满意度直接提升"',
      industry: '餐饮连锁',
    },
  ];

  const aiCases = [
    { icon: '🤖', title: '智能客服系统', desc: '某电商平台 · 7×24h自动应答 · 节省人工成本50%' },
    { icon: '📊', title: '数据分析助手', desc: '某金融机构 · 实时风控预警 · 准确率98%' },
    { icon: '✍️', title: 'AI文案生成器', desc: '某MCN机构 · 内容生产提速10倍 · 爆款率+40%' },
    { icon: '🎨', title: 'AI设计工具', desc: '某设计公司 · 交付周期缩短70% · 客户续签率翻倍' },
  ];

  const features = [
    { icon: Zap, title: '零门槛发需求', desc: '说大白话就能发布，AI帮你翻译成专业语言' },
    { icon: Shield, title: '技术方真实认证', desc: '平台严格审核，拒绝水货，只有靠谱专家' },
    { icon: TrendingUp, title: '智能精准匹配', desc: 'AI分析需求画像，自动匹配最合适的技术方' },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-3 py-3 sticky top-0 z-10 border-b border-gray-100" style={{ backgroundColor: '#FAFAFE', backdropFilter: 'blur(12px)' }}>
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7F77DD] to-[#D4537E] flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight" style={{ color: '#26215C' }}>小白<span style={{ color: '#7F77DD' }}>AI</span></span>
        </div>
        <button 
          onClick={() => login('13800000000')}
          className="bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white px-3 py-1.5 rounded-full text-sm font-semibold transition-all active:scale-95 shadow-lg shadow-[#7F77DD]/20"
        >
          登录 / 注册
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative px-3 pt-10 pb-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#7F77DD]/5 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-[#D4537E]/5 rounded-full blur-[60px] -ml-20 pointer-events-none" />
        
        <div className="relative">
          <div className="inline-flex items-center space-x-1.5 bg-[#EEEDFE] border border-[#7F77DD]/20 px-3 py-1 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7F77DD] animate-pulse" />
            <span className="text-[#7F77DD] text-xs font-semibold">全国1000+创业者正在使用</span>
          </div>
          
          <h1 className="text-[22px] font-bold leading-[1.3] mb-3" style={{ color: '#26215C' }}>
            像点外卖一样，<br />
            <span className="bg-gradient-to-r from-[#7F77DD] to-[#D4537E] bg-clip-text text-transparent">找到靠谱AI方案</span>
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            不懂技术？没关系。说出你的想法，AI帮你搞定一切。<br />
            连接需求方与技术专家，快速实现AI赋能。
          </p>

          <div className="flex space-x-3">
            <button 
              onClick={() => login('13800000000')}
              className="flex-1 bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white py-3.5 rounded-xl font-bold text-sm shadow-xl shadow-[#7F77DD]/30 active:scale-95 transition-all flex items-center justify-center space-x-2"
            >
              <span>免费发布需求</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => navigate('/visitor/tech-market')}
              className="flex-1 bg-white border border-gray-100 px-5 py-3.5 rounded-xl font-bold text-sm active:scale-95 transition-all" style={{ color: '#26215C' }}
            >
              找专家
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-3 pb-8">
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white border border-gray-100 p-3.5 rounded-xl flex flex-col items-center text-center">
              <stat.icon className="w-5 h-5 mb-2" style={{ color: stat.accent }} />
              <div className="text-lg font-bold" style={{ color: '#26215C' }}>{stat.value}</div>
              <div className="text-[10px] text-gray-400 leading-tight mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why choose */}
      <section className="px-3 pb-8">
        <h2 className="text-lg font-bold mb-4" style={{ color: '#26215C' }}>为什么选小白AI</h2>
        <div className="space-y-3">
          {features.map((f, i) => (
            <div key={i} className="bg-white border border-gray-100 p-4 rounded-xl flex items-start space-x-4">
              <div className="w-10 h-10 bg-[#EEEDFE] rounded-xl flex items-center justify-center flex-shrink-0">
                <f.icon className="w-5 h-5 text-[#7F77DD]" />
              </div>
              <div>
                <div className="font-bold text-sm mb-0.5" style={{ color: '#26215C' }}>{f.title}</div>
                <div className="text-xs text-gray-400 leading-relaxed">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* User Testimonials */}
      <section className="px-3 pb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold" style={{ color: '#26215C' }}>真实用户反馈</h2>
          <span className="text-xs text-gray-400">来自小白AI用户</span>
        </div>
        <div className="space-y-3">
          {userTestimonials.map((item, i) => (
            <div key={i} className="bg-white border border-gray-100 p-4 rounded-xl">
              <div className="flex items-center space-x-3 mb-3">
                <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-full" />
                <div>
                  <div className="font-bold text-sm" style={{ color: '#26215C' }}>{item.name}</div>
                  <div className="text-[10px] text-gray-400">{item.role}</div>
                </div>
                <div className="ml-auto">
                  <div className="flex space-x-0.5">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-[#BA7517] text-[#BA7517]" />)}
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed italic" style={{ color: '#555' }}>{item.content}</p>
              <div className="mt-2 text-[10px] text-[#7F77DD] font-semibold"># {item.industry}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Expert Showcase */}
      <section className="pb-8">
        <div className="flex items-center justify-between mb-4 px-3">
          <h2 className="text-lg font-bold" style={{ color: '#26215C' }}>认证AI技术专家</h2>
          <button 
            onClick={() => navigate('/visitor/tech-market')}
            className="text-[#7F77DD] text-xs font-semibold flex items-center"
          >
            查看全部 <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="flex space-x-3 overflow-x-auto pb-2 px-3 scrollbar-hide">
          {mockExperts.slice(0, 4).map((expert) => (
            <div 
              key={expert.id} 
              onClick={() => login('13800000000')}
              className="bg-white border border-gray-100 p-4 rounded-xl flex-shrink-0 w-44 active:scale-[0.97] transition-all cursor-pointer"
            >
              <img src={expert.avatar} alt={expert.name} className="w-12 h-12 rounded-full mb-3" />
              <div className="font-bold text-sm mb-0.5" style={{ color: '#26215C' }}>{expert.name}</div>
              <div className="text-[10px] text-gray-400 mb-2">{expert.title}</div>
              <div className="flex flex-wrap gap-1">
                {expert.skills.slice(0, 2).map(s => (
                  <span key={s} className="text-[9px] bg-[#EEEDFE] text-[#7F77DD] px-1.5 py-0.5 rounded-full font-medium">{s}</span>
                ))}
              </div>
              <div className="mt-2 text-[10px] text-gray-400 flex items-center">
                <CheckCircle className="w-3 h-3 text-[#1D9E75] mr-1" />
                已交付 {expert.cases} 个项目
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Cases */}
      <section className="px-3 pb-8">
        <h2 className="text-lg font-bold mb-4" style={{ color: '#26215C' }}>已落地AI智能体案例</h2>
        <div className="grid grid-cols-2 gap-3">
          {aiCases.map((item, i) => (
            <div key={i} className="bg-white border border-gray-100 p-4 rounded-xl active:scale-[0.97] transition-all">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="font-bold text-sm mb-1" style={{ color: '#26215C' }}>{item.title}</div>
              <div className="text-[10px] text-gray-400 leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-3 pb-12">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#7F77DD] to-[#D4537E] p-6 text-white">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-8 -mb-8 pointer-events-none" />
          <div className="relative">
            <div className="text-xs font-semibold mb-1 opacity-80">限时优惠</div>
            <h3 className="text-xl font-bold mb-1">首次发布需求<br />完全免费</h3>
            <p className="text-sm opacity-80 mb-5">登录后解锁 · 发布需求 · 找技术方 · 开始接单</p>
            <button 
              onClick={() => login('13800000000')}
              className="w-full bg-white py-3.5 rounded-xl font-bold text-sm shadow-xl active:scale-95 transition-all flex items-center justify-center space-x-2" style={{ color: '#7F77DD' }}
            >
              <span>立即登录，免费体验</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

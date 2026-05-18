import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Star, Shield, Zap, Users, ExternalLink } from 'lucide-react';

const About: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    { icon: Sparkles, title: 'AI智能匹配', desc: '基于需求画像，AI精准匹配技术专家' },
    { icon: Shield, title: '资金安全', desc: '平台托管资金，保障双方权益' },
    { icon: Zap, title: '高效交付', desc: '标准化流程，快速响应' },
    { icon: Users, title: '优质资源', desc: '严选技术专家，品质保证' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full glass flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="font-bold text-base">关于小白AI</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-6">
        {/* Logo and intro */}
        <div className="text-center pt-6">
          <div className="w-20 h-20 brand-gradient rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-primary/30">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-black mb-2">小白AI</h1>
          <p className="text-sm text-muted-foreground mb-1">让AI开发变得简单</p>
          <div className="flex items-center justify-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-bold">4.8</span>
            <span className="text-xs text-muted-foreground">(1.2k 评价)</span>
          </div>
        </div>

        {/* Features */}
        <div>
          <h3 className="text-sm font-bold text-muted-foreground mb-3">核心优势</h3>
          <div className="grid grid-cols-2 gap-3">
            {features.map((feature, i) => (
              <div key={i} className="glass rounded-2xl p-4">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="text-sm font-semibold mb-0.5">{feature.title}</h4>
                <p className="text-[10px] text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="glass rounded-2xl overflow-hidden divide-y divide-white/5">
          <button className="w-full flex items-center justify-between p-4 active:bg-white/5 transition-colors">
            <span className="text-sm font-semibold">隐私政策</span>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="w-full flex items-center justify-between p-4 active:bg-white/5 transition-colors">
            <span className="text-sm font-semibold">用户协议</span>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="w-full flex items-center justify-between p-4 active:bg-white/5 transition-colors">
            <span className="text-sm font-semibold">检查更新</span>
            <span className="text-xs text-muted-foreground">v1.0.0 已是最新</span>
          </button>
        </div>

        {/* Copyright */}
        <div className="text-center pt-4">
          <p className="text-[10px] text-muted-foreground">© 2024-2026 小白AI 版权所有</p>
          <p className="text-[10px] text-muted-foreground">粤ICP备XXXXXXXX号</p>
        </div>
      </div>

      <div className="h-20" />
    </div>
  );
};

export default About;

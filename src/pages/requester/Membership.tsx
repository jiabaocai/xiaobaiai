import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Crown, CheckCircle, Zap, Star, Clock, CreditCard } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { cn } from '../../lib/utils';

const Membership: React.FC = () => {
  const navigate = useNavigate();
  const { isMember, login } = useAuth();

  const benefits = [
    { icon: Zap, title: '无限次发布需求', desc: '不再受次数限制，随时发布' },
    { icon: Crown, title: '优先系统派单', desc: '需求优先推送给优质技术方' },
    { icon: Star, title: 'AI智能匹配', desc: '平台智能匹配合适的技术专家' },
    { icon: Clock, title: '专属客服通道', desc: '7x24小时优先响应' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full glass flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="font-bold text-base">会员中心</span>
        </div>
      </div>

      {/* Current status */}
      <div className="p-5">
        <div className={cn(
          "rounded-3xl p-6 text-center mb-6",
          isMember ? "bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30" : "glass"
        )}>
          {isMember ? (
            <>
              <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Crown className="w-8 h-8 text-yellow-400" />
              </div>
              <h2 className="text-xl font-black text-yellow-400 mb-1">OPC 会员</h2>
              <p className="text-xs text-muted-foreground mb-4">会员有效期至 2026-06-14</p>
              <div className="flex items-center justify-center space-x-1 text-yellow-400 text-xs">
                <CheckCircle className="w-4 h-4" />
                <span>已开通全部会员权益</span>
              </div>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Crown className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-black mb-1">开通 OPC 会员</h2>
              <p className="text-xs text-muted-foreground mb-4">解锁技术市场全部功能</p>
              <div className="text-3xl font-black text-primary mb-1">¥99<span className="text-sm text-muted-foreground">/月</span></div>
            </>
          )}
        </div>

        {/* Benefits */}
        <h3 className="text-sm font-bold text-muted-foreground mb-3">会员权益</h3>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {benefits.map((benefit, i) => (
            <div key={i} className="glass rounded-2xl p-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
                <benefit.icon className="w-5 h-5 text-primary" />
              </div>
              <h4 className="text-sm font-semibold mb-0.5">{benefit.title}</h4>
              <p className="text-[10px] text-muted-foreground">{benefit.desc}</p>
            </div>
          ))}
        </div>

        {/* Current usage (non-member) */}
        {!isMember && (
          <div className="glass rounded-2xl p-4 mb-6">
            <h3 className="text-sm font-bold mb-3">当前使用情况</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">免费发布次数</span>
                <span className="text-sm font-bold text-primary">0 / 1</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '0%' }} />
              </div>
              <p className="text-[10px] text-muted-foreground">首次免费发布已用完，开通会员可无限发布</p>
            </div>
          </div>
        )}

        {/* Action button */}
        {isMember ? (
          <button className="w-full glass border border-white/10 py-3.5 rounded-xl font-semibold text-sm">
            管理订阅
          </button>
        ) : (
          <>
            <button 
              onClick={() => login('13800000001')}
              className="w-full brand-gradient py-4 rounded-2xl font-bold text-sm text-white shadow-lg shadow-primary/20 mb-3"
            >
              立即开通会员
            </button>
            <p className="text-center text-[10px] text-muted-foreground">随时可取消 · 次月生效</p>
          </>
        )}
      </div>

      <div className="h-20" />
    </div>
  );
};

export default Membership;

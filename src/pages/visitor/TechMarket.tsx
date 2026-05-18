import React, { useState } from 'react';
import { mockExperts } from '../../lib/mockData';
import { useAuth } from '../../contexts/AuthContext';
import { Search, Lock, Star, CheckCircle, Crown, MessageCircle, ChevronRight, ExternalLink } from 'lucide-react';
import { cn } from '../../lib/utils';

// 技术详情弹窗
const ExpertDetailModal: React.FC<{
  expert: typeof mockExperts[0];
  onClose: () => void;
}> = ({ expert, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full bg-card border-t border-white/10 rounded-t-[2rem] p-6 animate-in slide-in-from-bottom duration-300 max-w-md mx-auto max-h-[85vh] overflow-y-auto">
        <div className="w-10 h-1 bg-white/15 rounded-full mx-auto mb-6" />
        
        {/* 技术方信息 */}
        <div className="text-center mb-6">
          <img src={expert.avatar} alt={expert.name} className="w-20 h-20 rounded-full mx-auto mb-3" />
          <div className="flex items-center justify-center space-x-2 mb-1">
            <h3 className="text-lg font-bold">{expert.name}</h3>
            <CheckCircle className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-sm text-primary">{expert.title}</p>
          <div className="flex items-center justify-center space-x-4 mt-2 text-xs text-muted-foreground">
            <span>交付 {expert.cases} 个项目</span>
            <div className="flex items-center space-x-1 text-yellow-400">
              <Star className="w-3 h-3 fill-yellow-400" />
              <span className="font-bold">{expert.rating}</span>
            </div>
          </div>
        </div>

        {/* 技能标签 */}
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {expert.skills.map(skill => (
            <span key={skill} className="text-[10px] bg-primary/10 text-primary px-2.5 py-1 rounded-full">
              {skill}
            </span>
          ))}
        </div>

        {/* 个人介绍 */}
        <div className="bg-white/5 rounded-2xl p-4 mb-4">
          <h4 className="text-xs font-bold mb-2 text-muted-foreground">个人介绍</h4>
          <p className="text-sm leading-relaxed">{expert.intro}</p>
        </div>

        {/* 联系方式 */}
        <div className="space-y-3 mb-6">
          <button className="w-full bg-primary text-white py-3.5 rounded-xl font-bold text-sm flex items-center justify-center space-x-2">
            <MessageCircle className="w-4 h-4" />
            <span>立即沟通</span>
          </button>
          <button className="w-full glass border border-white/10 py-3 rounded-xl font-semibold text-sm">
            查看更多案例
          </button>
        </div>

        <button onClick={onClose} className="w-full py-3 text-muted-foreground text-sm">
          关闭
        </button>
      </div>
    </div>
  );
};

const TechMarket: React.FC = () => {
  const { user, isMember, login } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [showExpertModal, setShowExpertModal] = useState(false);
  const [selectedExpert, setSelectedExpert] = useState<typeof mockExperts[0] | null>(null);

  const isLoggedIn = !!user;
  const canSeeAll = isMember; // 只有会员才能看全部

  // 根据状态决定显示数量
  const freeLimit = 3;
  const visibleExperts = canSeeAll ? mockExperts : mockExperts.slice(0, freeLimit);
  const lockedExperts = canSeeAll ? [] : mockExperts.slice(freeLimit);

  return (
    <div className="min-h-screen bg-background">
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-black">技术市场</h1>
          {!isLoggedIn ? (
            <div className="text-xs text-muted-foreground">登录后查看全部</div>
          ) : !isMember ? (
            <div className="flex items-center space-x-1 text-xs text-[#7F77DD]">
              <Crown className="w-3 h-3" />
              <span>非会员</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1 text-xs text-primary">
              <Crown className="w-3 h-3 fill-primary" />
              <span>会员专属</span>
            </div>
          )}
        </div>

        {/* 搜索框 */}
        {canSeeAll ? (
          <div className="relative mb-4">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索技术专家..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary/50"
            />
          </div>
        ) : (
          <div className="relative mb-4 opacity-50 pointer-events-none">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <div className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-sm text-muted-foreground">
              开通会员解锁高级搜索...
            </div>
          </div>
        )}
      </div>

      {/* Visible experts */}
      <div className="px-5 space-y-3">
        {visibleExperts.map((expert) => (
          <div key={expert.id} className="glass rounded-2xl p-4 cursor-pointer active:scale-[0.98] transition-all" onClick={() => {
            if (!isLoggedIn) {
              setShowLoginModal(true);
            } else if (!isMember) {
              // 非会员但已登录，只能看前3条，点击查看详情
              setSelectedExpert(expert);
              setShowExpertModal(true);
            } else {
              // 会员可以看全部，点击查看详情
              setSelectedExpert(expert);
              setShowExpertModal(true);
            }
          }}>
            <div className="flex items-start space-x-3">
              <img src={expert.avatar} alt={expert.name} className="w-12 h-12 rounded-xl flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-0.5">
                  <span className="font-bold text-sm">{expert.name}</span>
                  <div className="flex items-center space-x-0.5">
                    <CheckCircle className="w-3 h-3 text-green-400" />
                    <span className="text-[9px] text-green-400">已认证</span>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground mb-2">{expert.title}</div>
                <div className="flex flex-wrap gap-1 mb-2">
                  {expert.skills.slice(0, 3).map(s => (
                    <span key={s} className="text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-medium">{s}</span>
                  ))}
                </div>
                <div className="flex items-center space-x-3 text-[10px] text-muted-foreground">
                  <span>交付 {expert.cases} 个项目</span>
                  <div className="flex items-center space-x-0.5 text-yellow-400">
                    <Star className="w-3 h-3 fill-yellow-400" />
                    <span className="font-bold">{expert.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Locked experts (未登录 或 非会员) */}
      {lockedExperts.length > 0 && (
        <div className="relative px-5 mt-3">
          <div className="space-y-3 blur-sm pointer-events-none select-none">
            {lockedExperts.map((expert) => (
              <div key={expert.id} className="glass rounded-2xl p-4 opacity-50">
                <div className="flex items-start space-x-3">
                  <img src={expert.avatar} alt={expert.name} className="w-12 h-12 rounded-xl" />
                  <div>
                    <div className="font-bold text-sm">{expert.name}</div>
                    <div className="text-xs text-muted-foreground">{expert.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute inset-0 flex items-center justify-center cursor-pointer" onClick={() => {
            if (!isLoggedIn) {
              setShowLoginModal(true);
            } else {
              setShowMemberModal(true);
            }
          }}>
            <div className="glass border border-primary/30 rounded-2xl px-6 py-5 text-center shadow-2xl mx-8">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                {isLoggedIn ? <Crown className="w-5 h-5 text-primary" /> : <Lock className="w-5 h-5 text-primary" />}
              </div>
              <p className="text-sm font-bold mb-1">
                {isLoggedIn ? '开通会员解锁全部专家' : '登录后查看全部专家'}
              </p>
              <p className="text-xs text-muted-foreground mb-4">
                {isLoggedIn ? '会员可查看全部技术方详情与案例' : '注册即可查看全部技术方详情'}
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isLoggedIn) {
                    login('13800000000'); // 登录为非会员演示
                  } else {
                    setShowMemberModal(true);
                  }
                }}
                className="w-full bg-primary text-white py-2.5 rounded-xl font-bold text-sm active:scale-95 transition-all"
              >
                {isLoggedIn ? '👑 开通会员' : '立即登录'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="h-32" />

      {/* 登录模态框 */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowLoginModal(false)} />
          <div className="relative w-full bg-card border-t border-white/10 rounded-t-[2rem] p-6 animate-in slide-in-from-bottom duration-300 max-w-md mx-auto">
            <div className="w-10 h-1 bg-white/15 rounded-full mx-auto mb-6" />
            <div className="text-center mb-6">
              <div className="text-2xl mb-2">👥</div>
              <h3 className="text-lg font-bold mb-1">登录后查看更多专家</h3>
              <p className="text-sm text-muted-foreground">注册即可查看全部技术方详情</p>
            </div>
            <button
              onClick={() => {
                login('13800000000'); // 非会员登录
                setShowLoginModal(false);
              }}
              className="w-full bg-white/10 border border-white/20 text-white py-4 rounded-2xl font-bold shadow-lg active:scale-95 transition-all mb-3"
            >
              微信一键登录（普通用户）
            </button>
            <button
              onClick={() => {
                login('13800000001'); // 会员登录
                setShowLoginModal(false);
              }}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all mb-3"
            >
              微信一键登录（会员演示）
            </button>
            <button onClick={() => setShowLoginModal(false)} className="w-full py-3 text-muted-foreground text-sm">
              暂不登录
            </button>
          </div>
        </div>
      )}

      {/* 开通会员模态框 */}
      {showMemberModal && (
        <div className="fixed inset-0 z-[100] flex items-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowMemberModal(false)} />
          <div className="relative w-full bg-card border-t border-white/10 rounded-t-[2rem] p-6 animate-in slide-in-from-bottom duration-300 max-w-md mx-auto">
            <div className="w-10 h-1 bg-white/15 rounded-full mx-auto mb-6" />
            <div className="text-center mb-6">
              <div className="text-4xl mb-3">👑</div>
              <h3 className="text-xl font-black mb-2">开通 OPC 会员</h3>
              <p className="text-sm text-muted-foreground">解锁技术市场全部功能</p>
            </div>

            {/* 会员权益 */}
            <div className="bg-white/5 rounded-2xl p-4 mb-4 space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm">查看全部技术专家详情</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm">解锁高级搜索功能</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm">AI智能匹配最优技术方</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm">优先获取优质技术方推荐</span>
              </div>
            </div>

            {/* 价格 */}
            <div className="text-center mb-4">
              <div className="flex items-center justify-center space-x-2">
                <span className="text-3xl font-black text-primary">¥99</span>
                <span className="text-muted-foreground">/月</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">随时可取消 · 次月生效</p>
            </div>

            <button
              onClick={() => {
                // 模拟开通会员 - 通过会员账号登录
                login('13800000001');
                setShowMemberModal(false);
              }}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all"
            >
              立即开通会员
            </button>
            <button onClick={() => setShowMemberModal(false)} className="w-full py-3 text-muted-foreground text-sm mt-2">
              稍后再说
            </button>
          </div>
        </div>
      )}

      {/* 专家详情弹窗 */}
      {showExpertModal && selectedExpert && (
        <ExpertDetailModal 
          expert={selectedExpert} 
          onClose={() => { setShowExpertModal(false); setSelectedExpert(null); }} 
        />
      )}
    </div>
  );
};

export default TechMarket;

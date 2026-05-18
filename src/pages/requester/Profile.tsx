import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronRight, 
  MessageSquare, 
  Heart, 
  CreditCard, 
  Info, 
  LogOut, 
  ArrowLeftRight,
  Bell,
  Star,
  CheckCircle,
  Crown,
  Settings,
  X
} from 'lucide-react';
import { cn } from '../../lib/utils';

type Tab = 'requester' | 'technician';

const Profile: React.FC = () => {
  const { user, role, setRole, logout } = useAuth();
  const navigate = useNavigate();
  const [showSwitch, setShowSwitch] = useState(false);

  if (!user) return null;

  const isRequester = role === 'requester';
  const isTechnician = role === 'technician';

  const handleSwitch = (targetRole: 'requester' | 'technician') => {
    setRole(targetRole);
    setShowSwitch(false);
    if (targetRole === 'requester') {
      navigate('/requester/ai-post');
    } else {
      navigate('/technician/home');
    }
  };

  const menuItems = isRequester ? [
    { icon: Bell, label: '消息中心', sub: '3条未读通知', badge: 3, path: '/requester/messages' },
    { icon: Heart, label: '我的收藏', sub: '已收藏2位技术方', path: '/requester/favorites' },
    { icon: CreditCard, label: '会员中心', sub: '免费次数：剩余1次', highlight: true, path: '/requester/membership' },
    { icon: Settings, label: '账号设置', sub: '', path: '/requester/settings' },
    { icon: Info, label: '关于小白AI', sub: '', path: '/requester/about' },
  ] : [
    { icon: Bell, label: '消息中心', sub: '1条未读通知', badge: 1, path: '/technician/messages' },
    { icon: Heart, label: '我的收藏', sub: '已收藏3个需求', path: '/technician/favorites' },
    { icon: Star, label: '我的主页', sub: '查看/编辑公开档案', path: '/technician/profile-edit' },
    { icon: CreditCard, label: '会员中心', sub: '当前：普通技术方', highlight: true, path: '/technician/membership' },
    { icon: Settings, label: '账号设置', sub: '', path: '/technician/settings' },
    { icon: Info, label: '关于小白AI', sub: '', path: '/technician/about' },
  ];

  const requesterStats = [
    { label: '已发布需求', value: '3' },
    { label: '进行中', value: '1' },
    { label: '已完成', value: '2' },
  ];

  const technicianStats = [
    { label: '累计接单', value: '12' },
    { label: '进行中', value: '3' },
    { label: '累计收入', value: '¥24.5k' },
  ];

  const stats = isRequester ? requesterStats : technicianStats;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      {/* Header area */}
      <div className="relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#7F77DD]/5 rounded-full blur-[60px] -mr-12 -mt-12 pointer-events-none" />
        <div className="px-4 pt-12 pb-6 relative">
          
          {/* User info */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#EEEDFE] to-[#FBEAF0] flex items-center justify-center">
                  <span className="text-2xl font-bold text-[#7F77DD]">
                    {user.name?.charAt(0) || 'U'}
                  </span>
                </div>
                {isTechnician && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#9FE1CB] rounded-full border-2 border-white flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
              <div>
                <h2 className="text-xl font-black" style={{ color: '#26215C' }}>{user.name}</h2>
                <p className="text-xs text-gray-400">{user.phone}</p>
                <div className={cn(
                  "inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold mt-1.5 border",
                  isRequester
                    ? "bg-[#EEEDFE] text-[#7F77DD] border-[#7F77DD]/20"
                    : "bg-[#EEEDFE] text-[#7F77DD] border-[#7F77DD]/20"
                )}>
                  <span>{isRequester ? '📋' : '⚡'}</span>
                  <span>{isRequester ? '需求方' : '技术方 · 已认证'}</span>
                </div>
              </div>
            </div>
            {/* Notifications */}
            <button className="relative w-10 h-10 bg-[#EEEDFE] rounded-full flex items-center justify-center active:scale-90 transition-all">
              <Bell className="w-4 h-4 text-[#7F77DD]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#D4537E] rounded-full border border-white" />
            </button>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3">
            {stats.map((s, i) => (
              <div key={i} className="bg-[#F5F4FC] rounded-2xl p-3 text-center">
                <div className="text-lg font-black text-[#7F77DD]">{s.value}</div>
                <div className="text-[10px] text-gray-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Identity switch card */}
      <div className="px-4 mb-4">
        <button
          onClick={() => setShowSwitch(true)}
          className="w-full bg-[#F5F4FC] border border-gray-100 rounded-2xl p-4 flex items-center justify-between active:scale-[0.98] transition-all group"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#EEEDFE] rounded-xl flex items-center justify-center">
              <ArrowLeftRight className="w-5 h-5 text-[#7F77DD]" />
            </div>
            <div className="text-left">
              <div className="text-[10px] text-gray-400 font-medium">当前身份</div>
              <div className="font-bold text-sm text-[#7F77DD]">{isRequester ? '需求方' : '技术方'}</div>
            </div>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="text-xs text-gray-400">切换身份</span>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
          </div>
        </button>
      </div>

      {/* Member status highlight (for technician) */}
      {isTechnician && (
        <div className="px-4 mb-4">
          <div className="bg-[#FAEEDA] border border-[#C8A45C]/30 rounded-2xl p-4 flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#C8A45C]/20 rounded-xl flex items-center justify-center">
              <Crown className="w-5 h-5 text-[#BA7517]" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold" style={{ color: '#633806' }}>升级 OPC 会员</div>
              <div className="text-[10px] text-gray-500">解锁高级搜索 · 优先推送 · AI智能匹配</div>
            </div>
            <button className="bg-[#BA7517] text-white text-[10px] font-bold px-3 py-1.5 rounded-full active:scale-95 transition-all">
              升级
            </button>
          </div>
        </div>
      )}

      {/* Menu items */}
      <div className="px-4 space-y-2 pb-8">
        {menuItems.map((item, i) => (
          <div
            key={i}
            onClick={() => navigate(item.path)}
            className={cn(
              "flex items-center justify-between p-4 rounded-2xl transition-all cursor-pointer active:scale-[0.98]",
              item.highlight ? "bg-[#7F77DD]/5 border border-[#7F77DD]/15" : "bg-white border border-gray-100"
            )}
          >
            <div className="flex items-center space-x-3">
              <div className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center",
                item.highlight ? "bg-[#7F77DD]/15" : "bg-[#F5F4FC]"
              )}>
                <item.icon className={cn("w-4.5 h-4.5", item.highlight ? "text-[#7F77DD]" : "text-gray-500")} />
              </div>
              <div>
                <div className={cn("text-sm font-semibold", item.highlight ? "text-[#7F77DD]" : "text-[#26215C]")}>{item.label}</div>
                {item.sub && <div className="text-[10px] text-gray-400">{item.sub}</div>}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {item.badge && (
                <div className="w-5 h-5 bg-[#D4537E] rounded-full flex items-center justify-center">
                  <span className="text-[9px] text-white font-bold">{item.badge}</span>
                </div>
              )}
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
          </div>
        ))}

        <button
          onClick={logout}
          className="w-full flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl text-red-400 active:bg-red-50 transition-all mt-4"
        >
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-red-50 rounded-xl flex items-center justify-center">
              <LogOut className="w-4.5 h-4.5 text-red-400" />
            </div>
            <span className="text-sm font-semibold">退出登录</span>
          </div>
        </button>
      </div>

      {/* Identity Switch Bottom Sheet */}
      {showSwitch && (
        <div className="fixed inset-0 z-[100] flex items-end">
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowSwitch(false)}
          />
          <div className="relative w-full bg-white border-t border-gray-100 rounded-t-[2rem] p-6 animate-in slide-in-from-bottom duration-300 max-w-md mx-auto">
            {/* Handle */}
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-6" />
            
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold" style={{ color: '#26215C' }}>切换身份</h3>
              <button onClick={() => setShowSwitch(false)} className="w-8 h-8 bg-[#F5F4FC] rounded-full flex items-center justify-center">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>

            <div className="space-y-3 mb-6">
              {/* Requester option */}
              <button
                onClick={() => handleSwitch('requester')}
                className={cn(
                  "w-full p-4 rounded-2xl flex items-start space-x-4 transition-all text-left active:scale-[0.98] border",
                  isRequester
                    ? "bg-[#EEEDFE] border-[#7F77DD]/30 opacity-60 cursor-default"
                    : "bg-white border-gray-100 hover:border-[#7F77DD]/30"
                )}
                disabled={isRequester}
              >
                <div className="w-12 h-12 bg-[#EEEDFE] rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📋</span>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1" style={{ color: '#26215C' }}>需求方</div>
                  <div className="text-xs text-gray-400 leading-relaxed">发布AI需求，让专家帮你实现想法</div>
                  <div className="text-[10px] text-[#7F77DD] mt-1 font-medium">AI发布 · 智能匹配 · 零门槛</div>
                </div>
                {isRequester && <span className="text-[10px] text-[#7F77DD] font-bold mt-1">当前</span>}
              </button>

              {/* Technician option */}
              <button
                onClick={() => handleSwitch('technician')}
                className={cn(
                  "w-full p-4 rounded-2xl flex items-start space-x-4 transition-all text-left active:scale-[0.98] border",
                  isTechnician
                    ? "bg-[#EEEDFE] border-[#7F77DD]/30 opacity-60 cursor-default"
                    : "bg-white border-gray-100 hover:border-[#7F77DD]/30"
                )}
                disabled={isTechnician}
              >
                <div className="w-12 h-12 bg-[#EEEDFE] rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">⚡</span>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1" style={{ color: '#26215C' }}>技术方</div>
                  <div className="text-xs text-gray-400 leading-relaxed">接单AI项目，技术能力变现收入</div>
                  <div className="text-[10px] text-[#7F77DD] mt-1 font-medium">需求广场 · 智能匹配 · 稳定接单</div>
                </div>
                {isTechnician && <span className="text-[10px] text-[#7F77DD] font-bold mt-1">当前</span>}
              </button>
            </div>

            <button
              onClick={() => setShowSwitch(false)}
              className="w-full py-3.5 text-gray-400 font-medium text-sm"
            >
              暂不切换
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;

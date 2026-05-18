import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, 
  ChevronRight, 
  Heart, 
  Star,
  Crown,
  Settings, 
  Info, 
  LogOut,
  CheckCircle,
  UserCheck,
  Sparkles
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { CertStatus } from '../../contexts/AuthContext';

const certColor = (s: CertStatus) => {
  if (s === 'approved') return 'bg-[#1D9E75]';
  if (s === 'pending') return 'bg-[#BA7517]';
  if (s === 'rejected') return 'bg-red-500';
  return 'bg-gray-300';
};

const My: React.FC = () => {
  const { user, persona, logout } = useAuth();
  const navigate = useNavigate();

  const allApproved = persona.profileStatus === 'approved' && persona.worksStatus === 'approved' && persona.depositStatus === 'paid';
  const hasAnyRejected = persona.profileStatus === 'rejected' || persona.worksStatus === 'rejected';

  if (!user) return null;

  const menuItems = [
    { 
      icon: Bell, 
      label: '消息中心', 
      sub: '1条未读通知', 
      badge: 1, 
      path: '/technician/messages',
    },
    { 
      icon: Heart, 
      label: '我的收藏', 
      sub: '已收藏3个需求', 
      path: '/technician/favorites',
    },
    { 
      icon: UserCheck, 
      label: '认证中心', 
      sub: allApproved ? '全部已通过 ✓' : hasAnyRejected ? '有项目未通过 ✗' : '查看进度', 
      path: '/technician/certification',
      statusBadge: 'cert',
    },
    { 
      icon: Star, 
      label: '我的主页', 
      sub: '查看/编辑公开档案', 
      path: '/technician/profile-edit',
    },
    { 
      icon: Crown, 
      label: '会员中心', 
      sub: persona.memberLevel === 'opc' ? 'OPC会员' : '当前：普通技术方', 
      path: '/technician/membership',
    },
    { 
      icon: Settings, 
      label: '账号设置', 
      sub: '', 
      path: '/technician/settings',
    },
    { 
      icon: Info, 
      label: '关于小白AI', 
      sub: '', 
      path: '/technician/about',
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      {/* User Profile Area */}
      <div className="px-4 pt-12 pb-4" style={{ backgroundColor: '#FAFAFE' }}>
        {/* Title Row */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-lg font-bold" style={{ color: '#26215C' }}>我的</span>
          <button 
            className="relative w-9 h-9 flex items-center justify-center"
            onClick={() => navigate('/technician/messages')}
          >
            <div className="w-9 h-9 bg-[#EEEDFE] rounded-xl flex items-center justify-center">
              <Bell className="w-4.5 h-4.5 text-[#7F77DD]" />
            </div>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#D4537E] rounded-full" />
          </button>
        </div>

        {/* User Card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="flex items-center space-x-3">
            {/* Avatar */}
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#EEEDFE] to-[#FBEAF0] flex items-center justify-center">
                <span className="text-xl font-bold text-[#7F77DD]">
                  {user.name?.charAt(0) || 'T'}
                </span>
              </div>
              <div className={cn(
                "absolute -bottom-0.5 -right-0.5 w-4.5 h-4.5 rounded-full border-2 border-white flex items-center justify-center",
                allApproved ? "bg-[#1D9E75]" : hasAnyRejected ? "bg-red-500" : "bg-[#BA7517]"
              )}>
                {allApproved ? (
                  <CheckCircle className="w-2.5 h-2.5 text-white" />
                ) : (
                  <span className="text-white text-[7px] font-bold">!</span>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-bold" style={{ color: '#26215C' }}>{user.name}</h2>
                {persona.memberLevel === 'opc' && (
                  <span className="text-[9px] bg-gradient-to-r from-[#EEEDFE] to-[#FBEAF0] text-[#7F77DD] px-2 py-0.5 rounded-full font-medium">
                    OPC
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2 mt-1">
                {allApproved ? (
                  <span className="text-[10px] bg-[#E1F5EE] text-[#1D9E75] px-2 py-0.5 rounded-full font-medium">
                    已认证 · 可接单
                  </span>
                ) : hasAnyRejected ? (
                  <span className="text-[10px] bg-red-50 text-red-500 px-2 py-0.5 rounded-full font-medium">
                    审核未通过
                  </span>
                ) : (
                  <span className="text-[10px] bg-[#FAEEDA] text-[#BA7517] px-2 py-0.5 rounded-full font-medium">
                    待完善认证
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col items-end space-y-1.5">
              <button 
                className="text-[11px] text-gray-400"
                onClick={() => navigate('/technician/profile-edit')}
              >
                编辑
              </button>
              {persona.memberLevel !== 'opc' && (
                <button 
                  className="text-[9px] bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white px-2.5 py-0.5 rounded-full font-medium whitespace-nowrap"
                  onClick={() => navigate('/technician/membership')}
                >
                  升级会员
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Menu List */}
      <div className="bg-white mx-4 rounded-2xl border border-gray-100 overflow-hidden">
        {menuItems.map((item, index) => (
          <div
            key={index}
            onClick={() => navigate(item.path)}
            className="flex items-center justify-between px-4 py-3.5 border-b border-gray-50 last:border-0 active:bg-[#F5F4FC] transition-colors cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <item.icon className="w-4.5 h-4.5 text-gray-400" />
              <div>
                <div className="text-sm" style={{ color: '#26215C' }}>{item.label}</div>
                {item.sub && <div className="text-[10px] text-gray-400 mt-0.5">{item.sub}</div>}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {item.statusBadge === 'cert' ? (
                <div className="flex items-center space-x-0.5 mr-1">
                  <span className={cn("w-2 h-2 rounded-full", certColor(persona.profileStatus))} />
                  <span className={cn("w-2 h-2 rounded-full", certColor(persona.worksStatus))} />
                  <span className={cn("w-2 h-2 rounded-full", persona.depositStatus === 'paid' ? 'bg-[#1D9E75]' : persona.depositStatus === 'pending' ? 'bg-[#BA7517]' : 'bg-gray-300')} />
                </div>
              ) : item.badge !== undefined ? (
                <div className="w-5 h-5 bg-[#D4537E] rounded-full flex items-center justify-center">
                  <span className="text-[9px] text-white font-bold">{item.badge}</span>
                </div>
              ) : null}
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
          </div>
        ))}
      </div>

      {/* Logout */}
      <div className="mx-4 mt-4">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center py-3.5 text-red-400 bg-white rounded-2xl border border-gray-100 text-sm"
        >
          <LogOut className="w-4 h-4 mr-2" />
          退出登录
        </button>
      </div>
    </div>
  );
};

export default My;

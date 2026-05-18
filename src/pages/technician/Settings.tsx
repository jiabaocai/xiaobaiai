import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  User,
  Bell,
  Shield,
  Moon,
  Globe,
  LogOut,
  ChevronRight,
  Phone,
  Mail
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface SettingItem {
  id: string;
  icon: React.ElementType;
  label: string;
  type: 'toggle' | 'navigate' | 'value';
  value?: boolean | string;
  path?: string;
  iconBg: string;
  iconCol: string;
}

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    notifications: true,
    sound: true,
    darkMode: true,
  });

  const settingGroups: { title?: string; items: SettingItem[] }[] = [
    {
      title: '账号信息',
      items: [
        { id: 'profile', icon: User, label: '个人资料', type: 'navigate', path: '/technician/profile-edit', iconBg: 'bg-[#EEEDFE]', iconCol: 'text-[#7F77DD]' },
        { id: 'phone', icon: Phone, label: '手机号', type: 'value', value: '138****8888', iconBg: 'bg-[#E1F5EE]', iconCol: 'text-[#1D9E75]' },
        { id: 'email', icon: Mail, label: '邮箱', type: 'value', value: 'z***@example.com', iconBg: 'bg-[#FAEEDA]', iconCol: 'text-[#BA7517]' },
      ],
    },
    {
      title: '通知设置',
      items: [
        { id: 'notifications', icon: Bell, label: '消息推送', type: 'toggle', value: settings.notifications, iconBg: 'bg-[#EEEDFE]', iconCol: 'text-[#7F77DD]' },
        { id: 'sound', icon: Globe, label: '声音提示', type: 'toggle', value: settings.sound, iconBg: 'bg-[#FAEEDA]', iconCol: 'text-[#BA7517]' },
      ],
    },
    {
      title: '偏好设置',
      items: [
        { id: 'darkMode', icon: Moon, label: '深色模式', type: 'toggle', value: settings.darkMode, iconBg: 'bg-gray-100', iconCol: 'text-gray-500' },
      ],
    },
    {
      title: '安全与隐私',
      items: [
        { id: 'privacy', icon: Shield, label: '隐私政策', type: 'navigate', path: '/technician/about', iconBg: 'bg-[#E1F5EE]', iconCol: 'text-[#1D9E75]' },
      ],
    },
  ];

  const handleToggle = (id: string) => {
    setSettings(prev => ({ ...prev, [id]: !prev[id as keyof typeof prev] }));
  };

  const renderItem = (item: SettingItem) => {
    const Icon = item.icon;

    return (
      <div
        key={item.id}
        onClick={() => {
          if (item.type === 'navigate' && item.path) {
            navigate(item.path);
          } else if (item.type === 'toggle') {
            handleToggle(item.id);
          }
        }}
        className="flex items-center justify-between py-3.5 px-4 cursor-pointer hover:bg-[#F5F4FC] transition-colors"
      >
        <div className="flex items-center space-x-3">
          <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", item.iconBg)}>
            <Icon className={cn("w-4 h-4", item.iconCol)} />
          </div>
          <span className="text-sm" style={{ color: '#26215C' }}>{item.label}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          {item.type === 'value' && (
            <span className="text-xs text-gray-400">{item.value as string}</span>
          )}
          {item.type === 'toggle' && (
            <div
              className={cn(
                "w-10 h-6 rounded-full transition-colors relative",
                item.value ? "bg-[#7F77DD]" : "bg-gray-200"
              )}
              onClick={(e) => { e.stopPropagation(); handleToggle(item.id); }}
            >
              <div
                className={cn(
                  "absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm",
                  item.value ? "right-1" : "left-1"
                )}
              />
            </div>
          )}
          {item.type === 'navigate' && (
            <ChevronRight className="w-4 h-4 text-gray-300" />
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      <div className="flex items-center px-4 py-3 border-b border-gray-100 bg-white">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center">
          <ArrowLeft className="w-5 h-5" style={{ color: '#26215C' }} />
        </button>
        <span className="flex-1 text-center font-medium text-sm" style={{ color: '#26215C' }}>账号设置</span>
        <div className="w-10" />
      </div>

      <div className="pb-8">
        {settingGroups.map((group, index) => (
          <div key={index} className="mb-4">
            {group.title && (
              <div className="px-4 py-2 text-xs text-gray-400 bg-white">
                {group.title}
              </div>
            )}
            <div className="bg-white mx-4 rounded-xl border border-gray-100 overflow-hidden">
              {group.items.map(renderItem)}
            </div>
          </div>
        ))}

        <div className="px-4 mt-6">
          <button
            className="w-full flex items-center justify-center py-3 text-red-400 bg-red-50 rounded-xl text-sm font-medium"
          >
            <LogOut className="w-4 h-4 mr-2" />
            退出登录
          </button>
        </div>

        <div className="text-center mt-6">
          <span className="text-xs text-gray-300">小白AI v1.0.0</span>
        </div>
      </div>
    </div>
  );
};

export default Settings;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Bell, Lock, Globe, ChevronRight, CheckCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState({
    demand: true,
    message: true,
    system: false,
  });

  const settingGroups: {
    title: string;
    items: ({
      icon: typeof Bell;
      label: string;
      sub?: string;
      path?: string;
      toggle?: boolean;
      key?: 'demand' | 'message' | 'system';
      value?: boolean;
    })[]
  }[] = [
    {
      title: '账号',
      items: [
        { icon: User, label: '个人信息', sub: '修改昵称、头像等', path: '/requester/profile-edit' },
        { icon: Lock, label: '修改密码', sub: '定期更换更安全' },
        { icon: Globe, label: '微信绑定', sub: '已绑定', value: true },
      ],
    },
    {
      title: '通知',
      items: [
        { 
          icon: Bell, 
          label: '需求通知', 
          sub: '新申请人、系统派单等',
          toggle: true,
          key: 'demand',
        },
        { 
          icon: Bell, 
          label: '消息通知', 
          sub: '技术方回复等',
          toggle: true,
          key: 'message',
        },
        { 
          icon: Bell, 
          label: '系统通知', 
          sub: '平台公告等',
          toggle: true,
          key: 'system',
        },
      ],
    },
    {
      title: '其他',
      items: [
        { icon: Globe, label: '隐私政策' },
        { icon: Globe, label: '用户协议' },
        { icon: Globe, label: '清除缓存', sub: '12.5MB' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full glass flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="font-bold text-base">账号设置</span>
        </div>
      </div>

      {/* Settings list */}
      <div className="p-5 space-y-6">
        {settingGroups.map((group, gi) => (
          <div key={gi}>
            <h3 className="text-xs font-bold text-muted-foreground mb-2 px-1">{group.title}</h3>
            <div className="glass rounded-2xl overflow-hidden divide-y divide-white/5">
              {group.items.map((item, ii) => (
                <div 
                  key={ii}
                  className="flex items-center justify-between p-4 active:bg-white/5 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 bg-white/5 rounded-xl flex items-center justify-center">
                      <item.icon className="w-4.5 h-4.5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{item.label}</div>
                      {item.sub && <div className="text-[10px] text-muted-foreground">{item.sub}</div>}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.value !== undefined && (
                      <span className="text-xs text-green-400">{item.value ? '已设置' : '未设置'}</span>
                    )}
                    {item.toggle ? (
                      <button
                        onClick={() => setNotifications(prev => ({ ...prev, [item.key!]: !prev[item.key!] }))}
                        className={cn(
                          "w-11 h-6 rounded-full relative transition-colors",
                          notifications[item.key!] ? "bg-primary" : "bg-white/10"
                        )}
                      >
                        <div className={cn(
                          "absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm",
                          notifications[item.key!] ? "right-1" : "left-1"
                        )} />
                      </button>
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Version info */}
        <div className="text-center pt-4">
          <p className="text-xs text-muted-foreground">小白AI v1.0.0</p>
        </div>
      </div>

      <div className="h-20" />
    </div>
  );
};

export default Settings;

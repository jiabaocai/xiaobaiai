import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Users, Clock, Zap, CheckCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

const Messages: React.FC = () => {
  const navigate = useNavigate();

  // 模拟消息数据
  const messages = [
    {
      id: 1,
      type: 'applicant',
      title: '张技术 申请加入你的需求',
      content: '电商平台AI客服系统 - 我有丰富的NLP和大模型开发经验，期待合作！',
      time: '10分钟前',
      read: false,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang',
    },
    {
      id: 2,
      type: 'system',
      title: '系统通知：需求已发布成功',
      content: '你的需求「电商平台AI客服系统」已成功发布至需求广场，等待技术方申请中...',
      time: '2小时前',
      read: false,
    },
    {
      id: 3,
      type: 'match',
      title: '系统派单通知',
      content: '「智能排课系统」已匹配技术专家张技术，平台将自动推送需求给他',
      time: '1天前',
      read: true,
    },
    {
      id: 4,
      type: 'reminder',
      title: '超时提醒',
      content: '「企业知识库AI助手」已发布超过24小时，暂无技术方申请，建议改为系统派单模式',
      time: '2天前',
      read: true,
    },
  ];

  const unreadCount = messages.filter(m => !m.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'applicant': return { icon: Users, color: 'text-blue-400 bg-blue-400/10' };
      case 'system': return { icon: CheckCircle, color: 'text-green-400 bg-green-400/10' };
      case 'match': return { icon: Zap, color: 'text-yellow-400 bg-yellow-400/10' };
      case 'reminder': return { icon: Clock, color: 'text-orange-400 bg-orange-400/10' };
      default: return { icon: MessageCircle, color: 'text-muted-foreground bg-white/5' };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full glass flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="font-bold text-base">消息中心</span>
        </div>
        {unreadCount > 0 && (
          <div className="bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
            {unreadCount}条未读
          </div>
        )}
      </div>

      {/* Message list */}
      <div className="p-5 space-y-3">
        {messages.map(msg => {
          const { icon: Icon, color } = getIcon(msg.type);
          return (
            <div 
              key={msg.id}
              className={cn(
                "glass rounded-2xl p-4 cursor-pointer active:scale-[0.98] transition-all",
                !msg.read && "border-l-2 border-l-primary"
              )}
            >
              <div className="flex items-start space-x-3">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", color)}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className={cn("font-semibold text-sm", !msg.read && "text-primary")}>{msg.title}</h4>
                    <span className="text-[10px] text-muted-foreground ml-2 flex-shrink-0">{msg.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{msg.content}</p>
                  {!msg.read && (
                    <div className="flex items-center space-x-1 mt-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span className="text-[10px] text-primary font-medium">新消息</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="h-20" />
    </div>
  );
};

export default Messages;

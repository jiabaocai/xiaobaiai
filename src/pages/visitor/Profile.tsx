import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { ArrowRight, Bot } from 'lucide-react';

const Profile: React.FC = () => {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="px-5 pt-5 pb-3">
        <h1 className="text-xl font-black">我的</h1>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 -mt-16">
        {/* Avatar placeholder */}
        <div className="w-20 h-20 rounded-2xl bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center mb-5">
          <Bot className="w-8 h-8 text-muted-foreground/40" />
        </div>

        <h2 className="text-lg font-bold mb-1">你还没有登录</h2>
        <p className="text-sm text-muted-foreground text-center mb-8 leading-relaxed">
          登录后可以发布需求、接单赚钱、<br />查看消息和管理收藏
        </p>

        <button
          onClick={() => login('13800000000')}
          className="w-full max-w-xs bg-primary text-white py-4 rounded-2xl font-bold text-base shadow-xl shadow-primary/25 active:scale-95 transition-all flex items-center justify-center space-x-2"
        >
          <span>登录 / 注册</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <p className="text-xs text-muted-foreground mt-4 text-center">
          微信一键授权登录，安全便捷
        </p>
      </div>
    </div>
  );
};

export default Profile;

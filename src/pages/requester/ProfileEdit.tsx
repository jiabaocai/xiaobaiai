import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, CheckCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const ProfileEdit: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [nickname, setNickname] = useState(user?.name || '李先生');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // 模拟保存
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      navigate(-1);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full glass flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="font-bold text-base">编辑个人信息</span>
        </div>
        <button 
          onClick={handleSave}
          className="text-sm font-bold text-primary"
        >
          保存
        </button>
      </div>

      {/* Content */}
      <div className="p-5 space-y-6">
        {/* Avatar */}
        <div className="flex flex-col items-center pt-4">
          <div className="relative mb-4">
            <img 
              src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'} 
              alt="avatar" 
              className="w-24 h-24 rounded-2xl border-2 border-primary/30" 
            />
            <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
              <Camera className="w-5 h-5 text-white" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground">点击更换头像</p>
        </div>

        {/* Form */}
        <div className="glass rounded-2xl overflow-hidden divide-y divide-white/5">
          <div className="p-4">
            <label className="text-xs text-muted-foreground mb-2 block">昵称</label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50"
              placeholder="请输入昵称"
            />
          </div>
          <div className="p-4">
            <label className="text-xs text-muted-foreground mb-2 block">手机号</label>
            <div className="flex items-center justify-between">
              <span className="text-sm">{user?.phone || '138****0000'}</span>
              <button className="text-xs text-primary font-medium">更换</button>
            </div>
          </div>
          <div className="p-4">
            <label className="text-xs text-muted-foreground mb-2 block">微信</label>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">未绑定</span>
              <button className="text-xs text-primary font-medium">去绑定</button>
            </div>
          </div>
        </div>

        {/* Role info */}
        <div className="glass rounded-2xl p-4">
          <h3 className="text-sm font-bold mb-3">身份信息</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">当前身份</span>
              <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
                需求方
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">注册时间</span>
              <span className="text-xs">2024-05-01</span>
            </div>
          </div>
        </div>

        {/* Save button */}
        <button
          onClick={handleSave}
          className={`w-full py-4 rounded-2xl font-bold text-sm transition-all ${
            saved 
              ? 'bg-green-500 text-white' 
              : 'brand-gradient text-white shadow-lg shadow-primary/20'
          }`}
        >
          {saved ? (
            <span className="flex items-center justify-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>保存成功</span>
            </span>
          ) : (
            '保存修改'
          )}
        </button>
      </div>

      <div className="h-20" />
    </div>
  );
};

export default ProfileEdit;

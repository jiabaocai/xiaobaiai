import React, { useState, useEffect, useRef } from 'react';
import { useAuth, PersonaId } from '../contexts/AuthContext';
import { cn } from '../lib/utils';

const PersonaSwitcher: React.FC = () => {
  const { persona, personas, switchPersona } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const groupedPersonas: { label: string; items: typeof personas }[] = [
    { label: '未登录', items: personas.filter(p => p.id === 'unlogin') },
    { label: '需求方', items: personas.filter(p => p.role === 'requester') },
    { label: '技术方', items: personas.filter(p => p.role === 'technician') },
  ];

  return (
    <div 
      ref={dropdownRef}
      className={cn(
        "fixed z-[9999] transition-all duration-300",
        isCollapsed ? "left-2 top-2" : "left-3 top-2"
      )}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-0 w-5 h-5 bg-[#26215C] text-white rounded-full flex items-center justify-center text-[10px] hover:bg-[#7F77DD] transition-colors z-10"
        title={isCollapsed ? '展开' : '折叠'}
      >
        {isCollapsed ? '▶' : '◀'}
      </button>

      {!isCollapsed && (
        <div className="bg-white rounded-xl shadow-lg shadow-[#7F77DD]/10 border border-gray-100 w-56 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2 bg-[#26215C]">
            <span className="text-xs font-medium text-white">🎭 角色切换</span>
            <span className="text-[9px] text-white/60 px-1.5 py-0.5 bg-white/10 rounded-full">
              {persona.label}
            </span>
          </div>

          {/* Current indicator */}
          <div className="px-3 py-2 border-b border-gray-100 bg-[#F5F4FC]">
            <div className="text-[10px] text-gray-400">当前角色</div>
            <div className="text-sm font-bold text-[#26215C] flex items-center flex-wrap gap-1">
              <span>{persona.label}</span>
              {persona.isMember && (
                <span className="text-[9px] bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white px-1.5 py-0.5 rounded-full">
                  VIP
                </span>
              )}
              {persona.profileStatus === 'approved' && persona.worksStatus === 'approved' && persona.depositStatus === 'paid' && (
                <span className="text-[9px] bg-[#1D9E75] text-white px-1.5 py-0.5 rounded-full">
                  已认证
                </span>
              )}
            </div>
            {persona.id !== 'unlogin' && (
              <div className="text-[9px] text-gray-400 mt-0.5">
                {persona.role === 'requester' 
                  ? `${persona.isMember ? '会员·无限发布' : `剩余${persona.freePublishCount}次免费`}`
                  : `${persona.completedOrders}单完成 · ¥${persona.earnings}`
                }
              </div>
            )}
          </div>

          {/* Persona list */}
          <div className="max-h-64 overflow-y-auto">
            {groupedPersonas.map((group) => (
              group.items.length > 0 && (
                <div key={group.label}>
                  <div className="px-3 py-1.5 text-[9px] text-gray-400 bg-gray-50 uppercase tracking-wider">
                    {group.label}
                  </div>
                  {group.items.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        switchPersona(p.id);
                        setIsOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2.5 text-left transition-colors text-xs border-b border-gray-50 last:border-0",
                        persona.id === p.id 
                          ? "bg-[#EEEDFE] text-[#7F77DD] font-medium" 
                          : "hover:bg-[#F5F4FC] text-[#26215C]"
                      )}
                    >
                      <div className="flex items-center space-x-2">
                        <div className={cn(
                          "w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold",
                          persona.id === p.id ? "bg-[#7F77DD] text-white" : "bg-gray-100 text-gray-500"
                        )}>
                          {p.role === 'requester' ? '需' : p.role === 'technician' ? '技' : '客'}
                        </div>
                        <span>{p.label}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {p.isMember && <span className="w-1.5 h-1.5 rounded-full bg-[#D4537E]" title="VIP会员" />}
                        {p.profileStatus === 'approved' && p.worksStatus === 'approved' && p.depositStatus === 'paid' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75]" title="已认证" />
                        )}
                        {p.profileStatus === 'rejected' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E24B4A]" title="审核失败" />
                        )}
                        {p.profileStatus === 'pending' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#BA7517]" title="待审核" />
                        )}
                        {persona.id === p.id && <span className="w-1.5 h-1.5 rounded-full bg-[#7F77DD]" />}
                      </div>
                    </button>
                  ))}
                </div>
              )
            ))}
          </div>

          {/* Footer hint */}
          <div className="px-3 py-1.5 bg-gray-50 text-[8px] text-gray-400 text-center border-t border-gray-100">
            切换后刷新页面全局状态
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonaSwitcher;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  ArrowLeft,
  Crown,
  Check,
  Search,
  Eye,
  MessageSquare,
  Zap
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface Duration {
  id: string;
  label: string;
  days: number;
  price: number;
  originalPrice?: number;
  tag?: string;
}

const DURATIONS: Duration[] = [
  { id: '7d', label: '7天', days: 7, price: 29, originalPrice: 49 },
  { id: '30d', label: '30天', days: 30, price: 99, originalPrice: 199, tag: '畅销' },
  { id: '90d', label: '90天', days: 90, price: 199, originalPrice: 399 },
  { id: '1y', label: '一年', days: 365, price: 399, originalPrice: 799, tag: '最划算' },
];

const BENEFITS = [
  { icon: Search, label: '无限搜索', desc: '不限次数搜索需求' },
  { icon: Eye, label: '无限查看', desc: '查看全部技术方详情' },
  { icon: Zap, label: '优先推送', desc: '最新需求优先推送' },
  { icon: MessageSquare, label: '专属客服', desc: '7x24小时在线支持' },
];

const Membership: React.FC = () => {
  const navigate = useNavigate();
  const { persona } = useAuth();
  const [selectedId, setSelectedId] = useState<string>('30d');
  const isMember = persona.memberLevel === 'opc';

  const selected = DURATIONS.find(d => d.id === selectedId) || DURATIONS[1];
  const discount = selected.originalPrice 
    ? Math.round((1 - selected.price / selected.originalPrice) * 100) 
    : 0;

  const handleBuy = () => {
    alert(`已开通 OPC会员（${selected.label}），支付 ¥${selected.price}`);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      {/* Header */}
      <div className="flex items-center px-4 py-3 border-b border-gray-100 bg-white">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center -ml-2">
          <ArrowLeft className="w-5 h-5" style={{ color: '#26215C' }} />
        </button>
        <span className="flex-1 text-center font-medium text-sm" style={{ color: '#26215C' }}>会员中心</span>
        <div className="w-6" />
      </div>

      {/* Membership Hero */}
      <div className="mx-4 mt-4 mb-3">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#7F77DD] to-[#D4537E] p-5">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-8 -mt-8" />
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full -ml-6 -mb-6" />
          
          <div className="relative">
            <div className="flex items-center space-x-2 mb-2">
              <Crown className="w-5 h-5 text-yellow-300" />
              <span className="text-white font-bold text-sm">OPC 会员</span>
            </div>
            <div className="text-white/80 text-xs leading-relaxed mb-3">
              无限搜索 · 无限查看 · 优先推送
            </div>
            
            {/* Current status */}
            {isMember ? (
              <div className="bg-white/20 rounded-xl px-4 py-2.5 inline-block">
                <div className="text-white text-xs">当前状态</div>
                <div className="text-white font-bold text-sm">会员有效期内</div>
                <div className="text-white/60 text-[10px] mt-0.5">到期时间：2026-12-31</div>
              </div>
            ) : (
              <div className="flex items-baseline space-x-1">
                <span className="text-white text-3xl font-black">¥{selected.price}</span>
                {selected.originalPrice && (
                  <span className="text-white/50 text-xs line-through">¥{selected.originalPrice}</span>
                )}
                {discount > 0 && (
                  <span className="text-yellow-300 text-[10px] font-bold bg-yellow-300/20 px-1.5 py-0.5 rounded">
                    省{discount}%
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="px-4 mb-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="grid grid-cols-4 gap-2">
            {BENEFITS.map((b, i) => (
              <div key={i} className="text-center">
                <div className="w-9 h-9 bg-[#EEEDFE] rounded-xl flex items-center justify-center mx-auto mb-1.5">
                  <b.icon className="w-4.5 h-4.5 text-[#7F77DD]" />
                </div>
                <div className="text-[11px] font-medium" style={{ color: '#26215C' }}>{b.label}</div>
                <div className="text-[9px] text-gray-400">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Duration Selection */}
      <div className="px-4 mb-4">
        <div className="text-xs text-gray-400 mb-2.5">选择时长</div>
        <div className="grid grid-cols-4 gap-2">
          {DURATIONS.map((d) => (
            <button
              key={d.id}
              onClick={() => setSelectedId(d.id)}
              className={cn(
                "relative rounded-xl py-3 border transition-all text-center",
                selectedId === d.id
                  ? "border-[#7F77DD] bg-[#EEEDFE]"
                  : "border-gray-100 bg-white hover:border-[#7F77DD]/30"
              )}
            >
              {d.tag && (
                <span className={cn(
                  "absolute -top-1.5 left-1/2 -translate-x-1/2 text-[8px] font-bold px-1.5 py-0.5 rounded-full whitespace-nowrap",
                  d.tag === '最划算' 
                    ? "bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white" 
                    : "bg-[#FAEEDA] text-[#BA7517]"
                )}>
                  {d.tag}
                </span>
              )}
              <div className={cn(
                "text-sm font-bold",
                selectedId === d.id ? "text-[#7F77DD]" : "text-[#26215C]"
              )}>
                {d.label}
              </div>
              <div className={cn(
                "text-[11px] mt-0.5",
                selectedId === d.id ? "text-[#7F77DD]" : "text-gray-400"
              )}>
                ¥{d.price}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Benefits Detail */}
      <div className="px-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="text-xs font-medium mb-3" style={{ color: '#26215C' }}>全部会员权益</div>
          <div className="space-y-2.5">
            {[
              '不限次数搜索技术市场',
              '无限查看技术方详细档案',
              '新需求上线优先推送通知',
              '7x24小时专属客服支持',
              '需求广场高级筛选功能',
              '收藏需求数量无上限',
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-2.5">
                <div className="w-5 h-5 bg-[#E1F5EE] rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-[#1D9E75]" />
                </div>
                <span className="text-xs text-gray-600">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Buy Button */}
      <div className="px-4 pb-8">
        {isMember ? (
          <button className="w-full py-3.5 bg-gray-100 text-gray-400 rounded-2xl text-sm font-medium cursor-default">
            已是会员
          </button>
        ) : (
          <button
            onClick={handleBuy}
            className="w-full py-3.5 bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white rounded-2xl text-sm font-bold shadow-lg shadow-[#7F77DD]/20 active:scale-[0.98] transition-all"
          >
            立即开通 · ¥{selected.price}/{selected.label}
          </button>
        )}
        <p className="text-center text-[10px] text-gray-300 mt-2">支付成功后即时生效</p>
      </div>
    </div>
  );
};

export default Membership;

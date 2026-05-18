import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell,
  MessageSquare,
  Briefcase,
  ArrowLeft,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';

type MsgType = 'system' | 'order' | 'invite';
type Tab = 'all' | 'system' | 'order';

interface Message {
  id: string;
  type: MsgType;
  title: string;
  content: string;
  time: string;
  read: boolean;
}

const MOCK: Message[] = [
  { id: '1', type: 'invite', title: '新订单邀请', content: '某美业连锁品牌邀请你承接"品牌官网+小程序商城"项目，预算¥25k-50k', time: '10分钟前', read: false },
  { id: '2', type: 'order', title: '订单进度更新', content: '社区团购小程序项目已进入UI设计阶段', time: '2小时前', read: false },
  { id: '3', type: 'system', title: '系统通知', content: '恭喜！你已完成3个订单，获得"高效达人"称号', time: '昨天', read: true },
  { id: '4', type: 'order', title: '款项到账提醒', content: '项目"企业官网开发"尾款¥5,000已到账', time: '3天前', read: true },
];

const STYLES: Record<MsgType, { icon: React.ElementType; bg: string; col: string }> = {
  invite: { icon: Briefcase, bg: 'bg-[#FAEEDA]', col: 'text-[#BA7517]' },
  order: { icon: MessageSquare, bg: 'bg-[#EEEDFE]', col: 'text-[#7F77DD]' },
  system: { icon: Bell, bg: 'bg-gray-100', col: 'text-gray-500' },
};

const Messages: React.FC = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('all');
  const [msgs] = useState(MOCK);

  const filtered = msgs.filter(m => tab === 'all' || (tab === 'system' ? m.type === 'system' : m.type !== 'system'));

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      <div className="flex items-center px-4 py-3 bg-white border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center -ml-1">
          <ArrowLeft className="w-5 h-5" style={{ color: '#26215C' }} />
        </button>
        <span className="flex-1 text-center text-sm font-medium" style={{ color: '#26215C' }}>消息中心</span>
        <div className="w-5" />
      </div>

      {/* Tabs */}
      <div className="flex px-4 py-2 bg-white border-b border-gray-100">
        {(['all', 'system', 'order'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={cn(
              "text-sm font-medium py-2 px-4 -mb-2 border-b-2 transition-colors",
              tab === t ? "text-[#7F77DD] border-[#7F77DD]" : "text-gray-400 border-transparent"
            )}
          >
            {t === 'all' ? '全部' : t === 'system' ? '系统' : '订单'}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="px-4 pt-3 pb-8 space-y-3">
        {filtered.map(msg => {
          const s = STYLES[msg.type];
          const Icon = s.icon;
          return (
            <div key={msg.id} className={cn("bg-white rounded-2xl border overflow-hidden", msg.read ? "border-gray-100" : "border-[#7F77DD]/20")}>
              <div className="p-4">
                <div className="flex items-start space-x-3">
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", s.bg)}>
                    <Icon className={cn("w-4.5 h-4.5", s.col)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium" style={{ color: '#26215C' }}>{msg.title}</span>
                        {!msg.read && <span className="w-2 h-2 rounded-full bg-[#D4537E]" />}
                      </div>
                      <span className="text-[10px] text-gray-400 flex-shrink-0">{msg.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{msg.content}</p>
                    {msg.type === 'invite' && (
                      <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-gray-50">
                        <button className="flex-1 py-2 text-xs bg-gray-100 text-gray-500 rounded-xl font-medium">
                          婉拒
                        </button>
                        <button className="flex-1 py-2 text-xs bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white rounded-xl font-medium">
                          立即接单
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Messages;

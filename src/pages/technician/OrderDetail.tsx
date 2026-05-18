import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, DollarSign, MessageCircle, CheckCircle, Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface OrderData {
  id: string; title: string; description: string; budget: string; deadline: string;
  status: 'matched' | 'completed';
  matchedAt: Date;
  client: { name: string; avatar: string; company: string; phone: string };
  messages: number;
}

const mockOrders: Record<string, OrderData> = {
  'o1': {
    id: 'o1', title: '电商平台AI客服系统',
    description: '需要接入大模型实现7x24小时自动应答，支持多轮对话与意图识别。能够理解用户咨询意图，给出准确的回答，同时支持人工客服转接。',
    budget: '￥5000-10000', deadline: '2024-06-10',
    status: 'matched',
    matchedAt: new Date('2026-05-13'),
    client: { name: '李经理', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li', company: '某某电商公司', phone: '138****0000' },
    messages: 3,
  },
  'o2': {
    id: 'o2', title: '智能图像识别小程序',
    description: '通过拍照识别植物种类并给出养护建议，需要支持离线识别。系统需要能够识别上千种植物，并提供详细的养护信息。',
    budget: '￥3000-5000', deadline: '2024-05-28',
    status: 'completed',
    matchedAt: new Date('2026-05-08'),
    client: { name: '张女士', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang', company: '个人开发者', phone: '139****8888' },
    messages: 8,
  },
};

const OrderDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const order = mockOrders[id || 'o1'] || mockOrders['o1'];

  const statusConfig = {
    matched: { label: '已对接', bg: 'bg-[#7F77DD]/15 text-[#7F77DD]' },
    completed: { label: '已完成', bg: 'bg-[#1D9E75]/15 text-[#1D9E75]' },
  };
  const status = statusConfig[order.status];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" style={{ color: '#26215C' }} />
          </button>
          <span className="font-medium text-sm ml-2" style={{ color: '#26215C' }}>接单详情</span>
        </div>
        <span className={cn("text-xs px-2 py-1 rounded-full font-medium", status.bg)}>{status.label}</span>
      </div>

      {/* Content */}
      <div className="px-4 py-4 pb-28">
        {/* 撮合成功提示 */}
        <div className="mb-4 p-3 bg-[#E1F5EE] rounded-xl flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-[#1D9E75]" />
          <span className="text-xs text-[#1D9E75] font-medium">
            {order.status === 'matched'
              ? `需求方于 ${order.matchedAt.toLocaleDateString()} 确认与你对接`
              : `对接完成，合作愉快！`}
          </span>
        </div>

        {/* 标题 */}
        <h1 className="text-lg font-bold mb-3" style={{ color: '#26215C' }}>{order.title}</h1>

        {/* 元信息 */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-4">
          <span className="flex items-center"><DollarSign className="w-3.5 h-3.5 mr-1" />{order.budget}</span>
          <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1" />截止 {order.deadline}</span>
          {order.status === 'matched' && (
            <span className="flex items-center"><MessageCircle className="w-3.5 h-3.5 mr-1" />{order.messages}条消息</span>
          )}
        </div>

        {/* 需求描述 */}
        <div className="mb-5">
          <div className="text-xs font-medium text-gray-400 mb-2">需求描述</div>
          <p className="text-sm text-gray-500 leading-relaxed">{order.description}</p>
        </div>

        {/* 需求方信息 */}
        <div className="bg-white border border-gray-100 rounded-2xl p-4">
          <div className="text-xs font-medium text-gray-400 mb-3">需求方信息</div>
          <div className="flex items-center">
            <img src={order.client.avatar} alt={order.client.name} className="w-12 h-12 rounded-full" />
            <div className="ml-3 flex-1">
              <div className="font-medium text-sm" style={{ color: '#26215C' }}>{order.client.name}</div>
              <div className="text-xs text-gray-400">{order.client.company}</div>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-50">
            <div className="text-xs text-gray-400">联系电话：{order.client.phone}</div>
            <div className="text-xs text-gray-400 mt-1">可通过平台消息与需求方沟通</div>
          </div>
        </div>
      </div>

      {/* 底部操作 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3">
        <div className="flex gap-2">
          {order.status === 'matched' ? (
            <button className="flex-1 bg-[#7F77DD] text-white py-3 rounded-2xl font-medium text-sm flex items-center justify-center space-x-1.5 shadow-lg shadow-[#7F77DD]/20">
              <MessageCircle className="w-4 h-4" />
              <span>联系需求方</span>
            </button>
          ) : (
            <div className="flex-1 text-center py-3 rounded-2xl bg-[#E1F5EE] text-[#1D9E75] font-medium text-sm flex items-center justify-center space-x-1.5">
              <Star className="w-4 h-4" />
              <span>对接完成</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;

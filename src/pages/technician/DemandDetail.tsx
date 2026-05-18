import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, DollarSign, Users, Zap, CheckCircle, MapPin, Send, MessageCircle } from 'lucide-react';
import { cn } from '../../lib/utils';

type DemandStatus = 'open' | 'applied' | 'matched';
type DispatchType = 'invite' | 'push' | 'public';

interface DemandData {
  id: string; title: string; description: string; budget: string; deadline: string;
  tags: string[]; dispatchType: DispatchType; status: DemandStatus;
  applicants: number;
  publisher: { name: string; avatar: string; company: string; credit: string };
  distance?: string; matchScore?: number;
}

const mockDemands: Record<string, DemandData> = {
  'd1': {
    id: 'd1', title: '电商平台AI客服系统',
    description: '需要接入大模型实现7x24小时自动应答，支持多轮对话与意图识别。能够理解用户咨询意图，给出准确的回答，同时支持人工客服转接。系统需要具备学习能力，能够不断优化回答质量。',
    budget: '￥5000-10000', deadline: '2024-06-10',
    tags: ['NLP', '大模型', '电商', '智能客服'],
    dispatchType: 'invite', status: 'open', applicants: 0,
    distance: '2.5km',
    publisher: { name: '李经理', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li', company: '某某电商公司', credit: '已认证企业' },
  },
  'd2': {
    id: 'd2', title: '金融风控数据分析模型',
    description: '针对贷款申请数据进行风险评估，输出信用得分与风险等级。系统需要能够处理海量数据，并提供实时风控预警功能。',
    budget: '￥15000-30000', deadline: '2024-06-20',
    tags: ['数据分析', '金融', '机器学习'],
    dispatchType: 'push', status: 'open', applicants: 2, matchScore: 92,
    publisher: { name: '陈总监', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chen', company: '某金融公司', credit: '已认证企业' },
  },
  'd3': {
    id: 'd3', title: '智能图像识别小程序',
    description: '通过拍照识别植物种类并给出养护建议，需要支持离线识别。系统需要能够识别上千种植物，并提供详细的养护信息。',
    budget: '￥3000-5000', deadline: '2024-05-28',
    tags: ['计算机视觉', '移动端', '植物识别'],
    dispatchType: 'public', status: 'open', applicants: 3,
    publisher: { name: '张女士', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang', company: '个人开发者', credit: '已认证个人' },
  },
  'd4': {
    id: 'd4', title: '智能排课系统',
    description: '利用遗传算法解决学校排课冲突问题，支持多种约束条件。包括教师偏好、教室容量、课时限制等。系统需要能够自动生成最优课表，并支持手动调整。',
    budget: '￥10000-15000', deadline: '2024-06-15',
    tags: ['算法优化', '教育', '排课'],
    dispatchType: 'public', status: 'applied', applicants: 5,
    publisher: { name: '王校长', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wang', company: '阳光教育集团', credit: '已认证企业' },
  },
  'd5': {
    id: 'd5', title: 'AI语音外呼系统开发',
    description: '开发一套基于AI的语音外呼系统，支持批量外呼、智能对话、自动记录等功能。需支持与现有CRM系统对接。',
    budget: '￥20000-35000', deadline: '2024-07-01',
    tags: ['语音识别', '外呼系统', 'CRM对接'],
    dispatchType: 'push', status: 'matched', applicants: 1, matchScore: 88,
    publisher: { name: '赵总', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhao', company: '某科技公司', credit: '已认证企业' },
  },
};

const DemandDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [applied, setApplied] = useState(false);

  const demand = mockDemands[id || 'd1'] || mockDemands['d1'];
  const finalStatus: DemandStatus = applied ? 'applied' : demand.status;

  const dispatchConfig = {
    invite: { label: '邀约', bg: 'bg-yellow-100 text-yellow-700', icon: Zap },
    push: { label: '推送', bg: 'bg-orange-100 text-orange-700', icon: Send },
    public: { label: '公开', bg: 'bg-blue-100 text-blue-600', icon: Users },
  };
  const dispatch = dispatchConfig[demand.dispatchType];

  const handleApply = () => setApplied(true);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" style={{ color: '#26215C' }} />
          </button>
          <span className="font-medium text-sm ml-2" style={{ color: '#26215C' }}>需求详情</span>
        </div>
        <span className={cn("text-xs px-2 py-1 rounded-full font-medium flex items-center space-x-1", dispatch.bg)}>
          <dispatch.icon className="w-3 h-3" />
          <span>{dispatch.label}</span>
        </span>
      </div>

      {/* Content */}
      <div className="px-4 py-4 pb-28">
        {/* 已匹配状态提示 */}
        {finalStatus === 'matched' && (
          <div className="mb-3 px-3 py-2 bg-[#E1F5EE] rounded-xl flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-[#1D9E75]" />
            <span className="text-xs text-[#1D9E75] font-medium">需求方已确认接单，撮合完成</span>
          </div>
        )}

        {/* 匹配度 / 距离（仅推送/邀约显示）*/}
        {(demand.matchScore || demand.distance) && finalStatus !== 'matched' && (
          <div className="mb-3 flex items-center space-x-2">
            {demand.matchScore && (
              <span className="text-[10px] bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white px-2 py-0.5 rounded-full font-bold">
                AI匹配度 {demand.matchScore}%
              </span>
            )}
            {demand.distance && (
              <span className="text-[10px] text-gray-400 flex items-center">
                <MapPin className="w-2.5 h-2.5 mr-0.5" />{demand.distance}
              </span>
            )}
          </div>
        )}

        {/* 标题 */}
        <h1 className="text-lg font-bold mb-3" style={{ color: '#26215C' }}>{demand.title}</h1>

        {/* 元信息 */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-4">
          <span className="flex items-center"><DollarSign className="w-3.5 h-3.5 mr-1" />{demand.budget}</span>
          <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1" />截止 {demand.deadline}</span>
          <span className="flex items-center"><Users className="w-3.5 h-3.5 mr-1" />{demand.applicants}人申请</span>
        </div>

        {/* 标签 */}
        <div className="flex flex-wrap gap-2 mb-5">
          {demand.tags.map(tag => (
            <span key={tag} className="text-[10px] bg-[#F5F4FC] text-gray-500 px-2 py-1 rounded-full">{tag}</span>
          ))}
        </div>

        {/* 发布人 */}
        <div className="flex items-center py-3 border-y border-gray-100 mb-4">
          <img src={demand.publisher.avatar} alt={demand.publisher.name} className="w-10 h-10 rounded-full" />
          <div className="ml-3 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm" style={{ color: '#26215C' }}>{demand.publisher.name}</span>
              <span className="text-[9px] text-[#1D9E75] bg-[#E1F5EE] px-1.5 py-0.5 rounded">{demand.publisher.credit}</span>
            </div>
            <div className="text-xs text-gray-400">{demand.publisher.company}</div>
          </div>
        </div>

        {/* 需求描述 */}
        <div>
          <div className="text-xs font-medium text-gray-400 mb-2">需求描述</div>
          <p className="text-sm text-gray-500 leading-relaxed">{demand.description}</p>
        </div>
      </div>

      {/* 底部操作（仅撮合动作） */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3">
        <div className="flex gap-2">
          {finalStatus === 'matched' ? (
            <div className="flex-1 text-center py-3 rounded-2xl bg-[#E1F5EE] text-[#1D9E75] font-medium text-sm flex items-center justify-center space-x-1.5">
              <CheckCircle className="w-4 h-4" />
              <span>已确认接单</span>
            </div>
          ) : finalStatus === 'applied' ? (
            <div className="flex-1 flex items-center justify-center py-3 rounded-2xl bg-[#EEEDFE] text-[#7F77DD] font-medium text-sm">
              <CheckCircle className="w-4 h-4 mr-1.5" />
              已申请，等待需求方确认
            </div>
          ) : (
            <>
              <button onClick={handleApply}
                className="flex-1 bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white py-3 rounded-2xl font-medium text-sm shadow-lg shadow-[#7F77DD]/20">
                立即申请接单
              </button>
              <button onClick={() => navigate(-1)}
                className="px-5 bg-[#F5F4FC] py-3 rounded-2xl font-medium text-sm" style={{ color: '#26215C' }}>
                再看看
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DemandDetail;

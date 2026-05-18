import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, DollarSign, Users, Zap, MessageCircle, Star, CheckCircle, XCircle, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

// 模拟需求数据
const mockDemandDetail = {
  id: 'd1',
  title: '电商平台AI客服系统',
  description: '需要接入大模型实现7x24小时自动应答，支持多轮对话与意图识别。能够理解用户咨询意图，给出准确的回答，同时支持人工客服转接。系统需要具备学习能力，能够不断优化回答质量。',
  budget: '￥5000-10000',
  time: '2024-05-10',
  deadline: '2024-06-10',
  status: 'pending' as const,
  tags: ['NLP', '大模型', '电商', '智能客服'],
  dispatchType: 'public' as const,
  createdAt: new Date('2026-05-12T10:00:00'),
  applicants: 2,
  publisher: {
    id: 'u1',
    name: '李经理',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li',
    company: '某某电商公司',
    credit: '已认证企业',
    completedProjects: 5,
    totalSpent: '￥120,000',
  },
  matchedTechnician: null,
};

const mockSystemDemandDetail = {
  id: 'd6',
  title: '智能排课系统',
  description: '利用遗传算法解决学校排课冲突问题，支持多种约束条件。包括教师偏好、教室容量、课时限制等。系统需要能够自动生成最优课表，并支持手动调整。',
  budget: '￥10000-15000',
  time: '2024-05-13',
  deadline: '2024-06-15',
  status: 'pending' as const,
  tags: ['算法优化', '教育', '排课'],
  dispatchType: 'system' as const,
  createdAt: new Date('2026-05-14T12:00:00'),
  applicants: 0,
  publisher: {
    id: 'u2',
    name: '王校长',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wang',
    company: '阳光教育培训学校',
    credit: '已认证企业',
    completedProjects: 12,
    totalSpent: '￥350,000',
  },
  matchedTechnician: {
    id: 'e1',
    name: '张技术',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang',
    title: '全栈AI开发专家',
  },
};

const mockOngoingDemand = {
  id: 'd2',
  title: '金融风控数据分析模型',
  description: '针对贷款申请数据进行风险评估，输出信用得分与风险等级。系统需要能够处理海量数据，并提供实时风控预警功能。',
  budget: '￥15000-30000',
  time: '2024-05-12',
  deadline: '2024-06-20',
  status: 'ongoing' as const,
  tags: ['数据分析', '金融', '机器学习'],
  dispatchType: 'system' as const,
  createdAt: new Date('2026-05-09T10:00:00'),
  startedAt: new Date('2026-05-10T14:00:00'),
  applicants: 0,
  publisher: {
    id: 'u3',
    name: '陈总监',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chen',
    company: '某互联网金融公司',
    credit: '已认证企业',
    completedProjects: 8,
    totalSpent: '￥280,000',
  },
  matchedTechnician: {
    id: 'e2',
    name: '王工',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wang',
    title: '数据分析专家',
  },
};

const mockCompletedDemand = {
  id: 'd3',
  title: '智能图像识别小程序',
  description: '通过拍照识别植物种类并给出养护建议，需要支持离线识别。系统需要能够识别上千种植物，并提供详细的养护信息。',
  budget: '￥3000-5000',
  time: '2024-05-08',
  deadline: '2024-05-28',
  status: 'completed' as const,
  tags: ['计算机视觉', '移动端', '植物识别'],
  dispatchType: 'public' as const,
  createdAt: new Date('2026-05-04T10:00:00'),
  completedAt: new Date('2026-05-10T18:00:00'),
  rating: 5,
  applicants: 3,
  publisher: {
    id: 'u4',
    name: '张女士',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang',
    company: '个人开发者',
    credit: '已认证个人',
    completedProjects: 3,
    totalSpent: '￥25,000',
  },
  matchedTechnician: {
    id: 'e3',
    name: '陈老师',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chen',
    title: '视觉算法工程师',
  },
};

// 申请人列表弹窗
const ApplicantsModal: React.FC<{
  applicants: { id: string; name: string; avatar: string; title: string }[];
  onClose: () => void;
  onViewDetail: (expertId: string) => void;
}> = ({ applicants, onClose, onViewDetail }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-2xl p-4 max-w-md mx-auto max-h-[70vh] overflow-y-auto">
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
        
        <h3 className="text-base font-bold mb-1 text-center" style={{ color: '#26215C' }}>已报名的技术方</h3>
        <p className="text-xs text-gray-400 text-center mb-4">共 {applicants.length} 人</p>

        <div className="space-y-2 mb-4">
          {applicants.map(applicant => (
            <div key={applicant.id} className="flex items-center p-3 rounded-xl active:bg-[#F5F4FC] cursor-pointer" onClick={() => onViewDetail(applicant.id)}>
              <img src={applicant.avatar} alt={applicant.name} className="w-10 h-10 rounded-full" />
              <div className="ml-3 flex-1">
                <div className="font-medium text-sm" style={{ color: '#26215C' }}>{applicant.name}</div>
                <div className="text-xs text-gray-400">{applicant.title}</div>
              </div>
              <CheckCircle className="w-5 h-5 text-[#9FE1CB]" />
            </div>
          ))}
        </div>

        <button onClick={onClose} className="w-full py-3 text-gray-400 text-sm">
          关闭
        </button>
      </div>
    </div>
  );
};

// 评价弹窗
const RatingModal: React.FC<{
  onClose: () => void;
  onSubmit: (rating: number, comment: string) => void;
}> = ({ onClose, onSubmit }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full bg-white rounded-t-2xl p-4 max-w-md mx-auto">
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
        
        <h3 className="text-base font-bold mb-4 text-center" style={{ color: '#26215C' }}>评价技术方</h3>

        <div className="flex justify-center space-x-2 mb-4">
          {[1, 2, 3, 4, 5].map(star => (
            <button key={star} onClick={() => setRating(star)}>
              <Star className={cn("w-8 h-8", star <= rating ? "fill-[#BA7517] text-[#BA7517]" : "text-gray-200")} />
            </button>
          ))}
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="分享合作体验..."
          className="w-full bg-[#F5F4FC] rounded-xl p-3 text-sm resize-none h-20 focus:outline-none"
          style={{ color: '#26215C' }}
        />

        <button
          onClick={() => { onSubmit(rating, comment); onClose(); }}
          className="w-full bg-[#7F77DD] text-white py-3 rounded-xl font-medium text-sm mt-3"
        >
          提交评价
        </button>
        <button onClick={onClose} className="w-full py-3 text-gray-400 text-sm">
          稍后评价
        </button>
      </div>
    </div>
  );
};

const DemandDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showApplicantsModal, setShowApplicantsModal] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);

  const getDemandData = () => {
    if (id === 'd6' || id === 'system') return mockSystemDemandDetail;
    if (id === 'd2' || id === 'ongoing') return mockOngoingDemand;
    if (id === 'd3' || id === 'completed') return mockCompletedDemand;
    return mockDemandDetail;
  };

  const demand = getDemandData();
  const now = new Date('2026-05-14T15:00:00');
  const hoursDiff = Math.floor((now.getTime() - demand.createdAt.getTime()) / (1000 * 60 * 60));
  const isLongPending = demand.status === 'pending' && hoursDiff >= 24;
  const needsSwitch = demand.dispatchType === 'public' && demand.status === 'pending' && isLongPending && (demand.applicants ?? 0) === 0;

  const mockApplicants = [
    { id: 'e1', name: '张技术', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang', title: '全栈AI开发专家' },
    { id: 'e4', name: '刘经理', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Liu', title: 'AI产品经理' },
  ];

  const statusConfig = {
    pending: { label: '待接单', bg: 'bg-[#7F77DD]/15 text-[#7F77DD]' },
    ongoing: { label: '进行中', bg: 'bg-[#378ADD]/15 text-[#378ADD]' },
    completed: { label: '已完成', bg: 'bg-[#1D9E75]/15 text-[#1D9E75]' },
    cancelled: { label: '已取消', bg: 'bg-gray-100 text-gray-400' },
  };

  const status = statusConfig[demand.status];

  const goToExpertDetail = (expertId: string) => {
    navigate(`/requester/expert/${expertId}`);
  };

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
        <span className={cn("text-xs px-2 py-1 rounded-full font-medium", status.bg)}>{status.label}</span>
      </div>

      {/* Content */}
      <div className="px-4 py-4 pb-24">
        {/* 标题 */}
        <h1 className="text-lg font-bold mb-3" style={{ color: '#26215C' }}>{demand.title}</h1>

        {/* 元信息 */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-4">
          <span className="flex items-center"><DollarSign className="w-3.5 h-3.5 mr-1" />{demand.budget}</span>
          <span className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1" />{hoursDiff >= 24 ? `${Math.floor(hoursDiff / 24)}天前` : `${hoursDiff}小时前`}</span>
          <span className={cn("flex items-center", demand.dispatchType === 'system' ? 'text-yellow-400' : 'text-blue-400')}>
            {demand.dispatchType === 'system' ? <Zap className="w-3.5 h-3.5 mr-1" /> : <Users className="w-3.5 h-3.5 mr-1" />}
            {demand.dispatchType === 'system' ? '系统派单' : '公开广场'}
          </span>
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
        <p className="text-sm text-gray-500 leading-relaxed">{demand.description}</p>

        {/* 已匹配的技术方 */}
        {demand.matchedTechnician && (
          <div className="mt-4 p-3 bg-[#F5F4FC] rounded-xl cursor-pointer" onClick={() => goToExpertDetail(demand.matchedTechnician!.id)}>
            <div className="flex items-center">
              <img src={demand.matchedTechnician.avatar} alt={demand.matchedTechnician.name} className="w-10 h-10 rounded-full" />
              <div className="ml-3 flex-1">
                <div className="font-medium text-sm" style={{ color: '#26215C' }}>{demand.matchedTechnician.name}</div>
                <div className="text-xs text-gray-400">{demand.matchedTechnician.title}</div>
              </div>
              <span className="text-xs text-[#7F77DD]">查看详情 →</span>
            </div>
          </div>
        )}

        {/* 申请人 */}
        {demand.dispatchType === 'public' && demand.status === 'pending' && (demand.applicants ?? 0) > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">申请人</span>
              <button onClick={() => setShowApplicantsModal(true)} className="text-xs text-[#7F77DD]">
                查看全部 {demand.applicants} 人 →
              </button>
            </div>
            <div className="flex -space-x-2">
              {mockApplicants.map((applicant, i) => (
                <img 
                  key={applicant.id} 
                  src={applicant.avatar} 
                  alt={applicant.name} 
                  className="w-9 h-9 rounded-full border-2 border-white cursor-pointer"
                  style={{ zIndex: 10 - i }}
                  onClick={() => goToExpertDetail(applicant.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* 已完成评分 */}
        {demand.status === 'completed' && (
          <div className="mt-4 flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(star => (
                <Star key={star} className={cn("w-4 h-4", star <= (demand.rating || 5) ? "fill-[#BA7517] text-[#BA7517]" : "text-gray-200")} />
              ))}
            </div>
            <span className="text-xs text-gray-400">已评价</span>
          </div>
        )}
      </div>

      {/* 底部操作 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3">
        <div className="flex gap-2">
          {needsSwitch && (
            <button className="flex-1 bg-[#7F77DD] text-white py-2.5 rounded-xl font-medium text-sm">
              改为系统派单
            </button>
          )}

          {demand.status === 'pending' && !needsSwitch && (
            <>
              {demand.dispatchType === 'system' && demand.matchedTechnician && (
                <button onClick={() => goToExpertDetail(demand.matchedTechnician!.id)} className="flex-1 bg-[#7F77DD] text-white py-2.5 rounded-xl font-medium text-sm">
                  查看匹配技术方
                </button>
              )}
              {demand.dispatchType === 'public' && (demand.applicants ?? 0) > 0 && (
                <button onClick={() => setShowApplicantsModal(true)} className="flex-1 bg-[#F5F4FC] py-2.5 rounded-xl font-medium text-sm" style={{ color: '#26215C' }}>
                  查看申请人 ({demand.applicants})
                </button>
              )}
              {demand.dispatchType === 'public' && (demand.applicants ?? 0) === 0 && !isLongPending && (
                <div className="flex-1 text-center py-2.5 text-sm text-gray-400">等待技术方申请中...</div>
              )}
            </>
          )}

          {demand.status === 'ongoing' && demand.matchedTechnician && (
            <>
              <button onClick={() => goToExpertDetail(demand.matchedTechnician!.id)} className="flex-1 bg-[#7F77DD] text-white py-2.5 rounded-xl font-medium text-sm">
                联系技术方
              </button>
              <button className="px-4 bg-[#F5F4FC] text-red-400 py-2.5 rounded-xl font-medium text-sm">取消</button>
            </>
          )}

          {demand.status === 'completed' && (
            <button onClick={() => setShowRatingModal(true)} className="flex-1 bg-[#BA7517] text-white py-2.5 rounded-xl font-medium text-sm">
              {demand.rating ? '查看评价' : '立即评价'}
            </button>
          )}
        </div>
      </div>

      {showApplicantsModal && (
        <ApplicantsModal applicants={mockApplicants} onClose={() => setShowApplicantsModal(false)} onViewDetail={goToExpertDetail} />
      )}
      {showRatingModal && (
        <RatingModal onClose={() => setShowRatingModal(false)} onSubmit={(r, c) => console.log({ r, c })} />
      )}
    </div>
  );
};

export default DemandDetail;

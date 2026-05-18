import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Star, CheckCircle, Heart, MessageCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { mockExperts } from '../../lib/mockData';

const getExpertDetail = (expertId: string) => {
  const base = mockExperts.find(e => e.id === expertId);
  if (!base) return null;
  
  return {
    ...base,
    resume: `毕业于某某大学计算机专业硕士，拥有8年AI开发经验。曾就职于BAT等一线互联网公司，主导过多个大型AI项目的研发工作。`,
    goodRating: 98,
    responseTime: '2小时内',
    certifications: ['高级AI工程师'],
    works: [
      {
        id: 'w1',
        title: 'AI客服机器人 · 某某电商平台',
        description: '实现7×24h自动应答，转化率提升30%。',
        cover: 'https://picsum.photos/seed/case1/400/200',
        tags: ['NLP', '大模型'],
        rating: 5,
      },
      {
        id: 'w2',
        title: '智能客服系统 · 某某金融科技',
        description: '为证券公司打造智能投顾助手。',
        cover: 'https://picsum.photos/seed/case2/400/200',
        tags: ['金融', '对话系统'],
        rating: 5,
      },
    ],
    reviews: [
      {
        id: 'r1',
        userName: '张总',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang2',
        rating: 5,
        content: '技术实力非常强，项目交付质量很高！',
        date: '2026-04-15',
        project: 'AI客服系统开发',
      },
      {
        id: 'r2',
        userName: '李经理',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li2',
        rating: 5,
        content: '响应速度快，技术方案也很专业。',
        date: '2026-03-28',
        project: '智能问答系统',
      },
    ],
  };
};

const ExpertDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const expert = getExpertDetail(id || '');

  if (!expert) {
    return (
      <div className="min-h-screen bg-[#FAFAFE] flex items-center justify-center">
        <p className="text-gray-400">技术方不存在</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFE] pb-20">
      {/* Header */}
      <div className="flex items-center px-4 py-3 border-b border-gray-100 bg-white">
        <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center">
          <ArrowLeft className="w-5 h-5" style={{ color: '#26215C' }} />
        </button>
        <span className="font-medium text-sm ml-2" style={{ color: '#26215C' }}>技术详情</span>
      </div>

      {/* Content */}
      <div className="px-4 py-4">
        {/* 基本信息 */}
        <div className="flex items-center mb-4">
          <div className="relative">
            <img src={expert.avatar} alt={expert.name} className="w-16 h-16 rounded-full" />
            <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-[#9FE1CB] rounded-full flex items-center justify-center">
              <CheckCircle className="w-3 h-3 text-white" />
            </div>
          </div>
          <div className="ml-3 flex-1">
            <div className="font-bold text-base" style={{ color: '#26215C' }}>{expert.name}</div>
            <div className="text-sm text-[#7F77DD]">{expert.title}</div>
            <div className="flex gap-1.5 mt-1">
              {expert.certifications.map(cert => (
                <span key={cert} className="text-[9px] bg-[#FAEEDA] text-[#BA7517] px-1.5 py-0.5 rounded">{cert}</span>
              ))}
            </div>
          </div>
        </div>

        {/* 统计数据 */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          <div className="text-center py-2 bg-[#F5F4FC] rounded-xl">
            <div className="text-base font-bold text-[#7F77DD]">{expert.cases}</div>
            <div className="text-[10px] text-gray-400">交付</div>
          </div>
          <div className="text-center py-2 bg-[#F5F4FC] rounded-xl">
            <div className="text-base font-bold text-[#BA7517] flex items-center justify-center">
              <Star className="w-3 h-3 fill-[#BA7517] mr-0.5" />{expert.rating}
            </div>
            <div className="text-[10px] text-gray-400">评分</div>
          </div>
          <div className="text-center py-2 bg-[#F5F4FC] rounded-xl">
            <div className="text-base font-bold text-[#1D9E75]">{expert.goodRating}%</div>
            <div className="text-[10px] text-gray-400">好评</div>
          </div>
          <div className="text-center py-2 bg-[#F5F4FC] rounded-xl">
            <div className="text-xs font-bold text-[#378ADD]">{expert.responseTime}</div>
            <div className="text-[10px] text-gray-400">响应</div>
          </div>
        </div>

        {/* 技能 */}
        <div className="mb-4">
          <div className="text-xs text-gray-400 mb-2">擅长技能</div>
          <div className="flex flex-wrap gap-1.5">
            {expert.skills.map(skill => (
              <span key={skill} className="text-xs bg-[#EEEDFE] text-[#7F77DD] px-2.5 py-1 rounded-full">{skill}</span>
            ))}
          </div>
        </div>

        {/* 简历 */}
        <div className="mb-4">
          <div className="text-xs text-gray-400 mb-2">个人简历</div>
          <p className="text-sm text-gray-500 leading-relaxed">{expert.resume}</p>
        </div>

        {/* 作品 */}
        <div className="mb-4">
          <div className="text-xs text-gray-400 mb-2">代表作品</div>
          <div className="space-y-3">
            {expert.works.map(work => (
              <div key={work.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <img src={work.cover} alt={work.title} className="w-full h-32 object-cover" />
                <div className="p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium" style={{ color: '#26215C' }}>{work.title}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{work.description}</p>
                    </div>
                    <div className="flex items-center text-[#BA7517] ml-2">
                      <Star className="w-3 h-3 fill-[#BA7517]" />
                      <span className="text-xs ml-0.5">{work.rating}</span>
                    </div>
                  </div>
                  <div className="flex gap-1.5 mt-2">
                    {work.tags.map(tag => (
                      <span key={tag} className="text-[9px] bg-[#F5F4FC] text-gray-500 px-1.5 py-0.5 rounded">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 评价 */}
        <div>
          <div className="text-xs text-gray-400 mb-2">用户评价</div>
          <div className="space-y-2">
            {expert.reviews.map(review => (
              <div key={review.id} className="bg-white border border-gray-100 rounded-xl p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <img src={review.userAvatar} alt={review.userName} className="w-6 h-6 rounded-full" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium" style={{ color: '#26215C' }}>{review.userName}</span>
                      <div className="flex text-[#BA7517]">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star key={star} className={cn("w-2.5 h-2.5", star <= review.rating ? "fill-[#BA7517]" : "text-gray-200")} />
                        ))}
                      </div>
                    </div>
                    <div className="text-[9px] text-gray-400">{review.project}</div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{review.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 底部操作 */}
      <div className="fixed bottom-0 left-0 right-0 flex gap-2 px-4 py-3 bg-white border-t border-gray-100">
        <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#F5F4FC] rounded-xl font-medium text-sm" style={{ color: '#26215C' }}>
          <Heart className="w-4 h-4" />
          收藏
        </button>
        <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#7F77DD] rounded-xl font-medium text-sm text-white">
          <MessageCircle className="w-4 h-4" />
          立即沟通
        </button>
      </div>
    </div>
  );
};

export default ExpertDetail;

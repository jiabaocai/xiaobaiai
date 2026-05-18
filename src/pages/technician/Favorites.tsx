import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Heart,
  ArrowLeft,
  Users,
  Clock,
  X
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface Favorite {
  id: string;
  title: string;
  client: string;
  budget: string;
  deadline: string;
  tags: string[];
  applicants: number;
  savedAt: string;
}

const MOCK: Favorite[] = [
  { id: '1', title: 'AI数字人直播系统', client: '某MCN机构', budget: '¥50k-100k', deadline: '急招', tags: ['AI数字人', '直播', '大模型'], applicants: 3, savedAt: '05-10' },
  { id: '2', title: '连锁品牌小程序开发', client: '某知名美业连锁品牌', budget: '¥30k-80k', deadline: '本周内', tags: ['小程序', '会员体系', 'SaaS'], applicants: 8, savedAt: '05-08' },
  { id: '3', title: '企业内部CRM系统', client: '某科技公司', budget: '¥15k-30k', deadline: '2周内', tags: ['CRM', 'SaaS'], applicants: 5, savedAt: '05-05' },
];

const Favorites: React.FC = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState(MOCK);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      {/* Header */}
      <div className="flex items-center px-4 py-3 bg-white border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center -ml-1">
          <ArrowLeft className="w-5 h-5" style={{ color: '#26215C' }} />
        </button>
        <span className="flex-1 text-center text-sm font-medium" style={{ color: '#26215C' }}>我的收藏</span>
        <span className="text-xs text-gray-400">{items.length}个</span>
      </div>

      {/* Empty */}
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="w-16 h-16 bg-[#FBEAF0] rounded-2xl flex items-center justify-center mb-4">
            <Heart className="w-7 h-7 text-[#D4537E]" />
          </div>
          <p className="text-sm text-gray-400">暂无收藏内容</p>
          <button className="mt-4 px-5 py-2 text-xs bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white rounded-xl font-medium" onClick={() => navigate('/technician/demand-square')}>
            去需求广场看看
          </button>
        </div>
      ) : (
        <div className="px-4 pt-3 pb-8 space-y-3">
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden relative group">
              {/* Delete button */}
              <button
                onClick={() => setItems(items.filter(f => f.id !== item.id))}
                className="absolute top-3 right-3 w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
              >
                <X className="w-3.5 h-3.5 text-gray-400" />
              </button>

              <div className="p-4">
                {/* Top row */}
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-[9px] bg-[#FBEAF0] text-[#D4537E] px-1.5 py-0.5 rounded font-medium">收藏</span>
                  <span className="text-[10px] text-gray-400">{item.savedAt}</span>
                </div>

                {/* Title + budget */}
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-sm flex-1" style={{ color: '#26215C' }}>{item.title}</h3>
                  <span className="text-sm font-bold text-[#7F77DD] ml-3 flex-shrink-0">{item.budget}</span>
                </div>

                {/* Client */}
                <div className="flex items-center space-x-1 text-[11px] text-gray-400 mb-2">
                  <Users className="w-3 h-3" />
                  <span>{item.client}</span>
                  <span className="text-gray-200 mx-1">·</span>
                  <Clock className="w-3 h-3" />
                  <span>{item.deadline}</span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-[#F5F4FC] text-gray-500 px-2 py-0.5 rounded">{tag}</span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                  <span className="text-[10px] text-gray-400">{item.applicants}人已申请</span>
                  <button className="px-4 py-1.5 text-[11px] bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white rounded-lg font-medium">
                    申请接单
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;

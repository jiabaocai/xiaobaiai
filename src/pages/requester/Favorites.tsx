import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Star, CheckCircle, MessageCircle } from 'lucide-react';
import { mockExperts } from '../../lib/mockData';

const Favorites: React.FC = () => {
  const navigate = useNavigate();

  // 模拟收藏的技术方
  const favorites = [
    { ...mockExperts[0], collectedAt: '2026-05-10' },
    { ...mockExperts[2], collectedAt: '2026-05-08' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full glass flex items-center justify-center">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="font-bold text-base">我的收藏</span>
        </div>
        <span className="text-xs text-muted-foreground">{favorites.length} 位技术方</span>
      </div>

      {/* Favorites list */}
      <div className="p-5 space-y-3">
        {favorites.length === 0 ? (
          <div className="py-20 text-center">
            <div className="text-4xl mb-3">💙</div>
            <p className="text-muted-foreground text-sm mb-4">暂无收藏</p>
            <button 
              onClick={() => navigate('/requester/tech-market')}
              className="bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-xl text-sm font-medium"
            >
              去技术市场看看
            </button>
          </div>
        ) : (
          favorites.map(expert => (
            <div 
              key={expert.id}
              className="glass rounded-2xl p-4 cursor-pointer active:scale-[0.98] transition-all"
              onClick={() => navigate(`/requester/tech-market?expert=${expert.id}`)}
            >
              <div className="flex items-start space-x-3">
                <img src={expert.avatar} alt={expert.name} className="w-14 h-14 rounded-xl" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-0.5">
                    <span className="font-bold text-sm">{expert.name}</span>
                    <CheckCircle className="w-3 h-3 text-green-400" />
                  </div>
                  <p className="text-xs text-primary mb-2">{expert.title}</p>
                  <div className="flex items-center space-x-3 text-[10px] text-muted-foreground">
                    <span>交付 {expert.cases} 个项目</span>
                    <div className="flex items-center space-x-0.5 text-yellow-400">
                      <Star className="w-3 h-3 fill-yellow-400" />
                      <span className="font-bold">{expert.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <Heart className="w-5 h-5 text-red-400 fill-red-400" />
                  <button className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-primary" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="h-20" />
    </div>
  );
};

export default Favorites;

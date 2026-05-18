import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, Users, User, PlusCircle, ClipboardList, Briefcase } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { cn } from '../../lib/utils';

const BottomTabBar: React.FC = () => {
  const { role } = useAuth();

  const visitorTabs = [
    { name: '首页', path: '/visitor/home', icon: Home },
    { name: '需求广场', path: '/visitor/demand-square', icon: Search },
    { name: '技术市场', path: '/visitor/tech-market', icon: Users },
    { name: '我的', path: '/visitor/profile', icon: User },
  ];

  const requesterTabs = [
    { name: 'AI发布需求', path: '/requester/ai-post', icon: PlusCircle },
    { name: '我的需求', path: '/requester/my-demands', icon: ClipboardList },
    { name: '技术市场', path: '/requester/tech-market', icon: Users },
    { name: '我的', path: '/requester/profile', icon: User },
  ];

  const technicianTabs = [
    { name: '首页', path: '/technician/home', icon: Home },
    { name: '需求广场', path: '/technician/demand-square', icon: Search },
    { name: '我的接单', path: '/technician/my-orders', icon: Briefcase },
    { name: '我的', path: '/technician/my', icon: User },
  ];

  const tabs = role === 'visitor' ? visitorTabs : role === 'requester' ? requesterTabs : technicianTabs;

  return (
    <div className="bg-background/80 backdrop-blur-lg border-t border-white/10 px-2 py-2 z-50">
      <div className="flex justify-around items-center">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center space-y-1 transition-all duration-300",
                isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-foreground"
              )
            }
          >
            <tab.icon className="w-6 h-6" />
            <span className="text-[10px] font-medium">{tab.name}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default BottomTabBar;

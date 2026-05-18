import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  ExternalLink,
  FileText,
  MessageSquare,
  ChevronRight
} from 'lucide-react';

interface LinkItem {
  label: string;
  path?: string;
  url?: string;
}

const About: React.FC = () => {
  const navigate = useNavigate();

  const links: LinkItem[] = [
    { label: '用户协议' },
    { label: '隐私政策' },
    { label: '资质证书' },
    { label: '常见问题' },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      {/* Header */}
      <div className="flex items-center px-4 py-3 border-b border-gray-100 bg-white">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center">
          <ArrowLeft className="w-5 h-5" style={{ color: '#26215C' }} />
        </button>
        <span className="flex-1 text-center font-medium text-sm" style={{ color: '#26215C' }}>关于小白AI</span>
        <div className="w-10" />
      </div>

      {/* Logo & Version */}
      <div className="px-4 py-8 flex flex-col items-center">
        <div className="w-20 h-20 bg-gradient-to-br from-[#7F77DD] to-[#D4537E] rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-[#7F77DD]/30">
          <span className="text-3xl font-bold text-white">白</span>
        </div>
        <h1 className="text-xl font-black" style={{ color: '#26215C' }}>小白AI</h1>
        <p className="text-sm text-gray-400">AI美业需求与技术服务平台</p>
        <div className="mt-2 px-3 py-1 bg-[#F5F4FC] rounded-full text-xs text-gray-500">
          v1.0.0
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 mb-6">
        <div className="grid grid-cols-3 gap-2">
          <div className="p-3 bg-[#F5F4FC] rounded-xl text-center">
            <div className="text-lg font-black text-[#7F77DD]">1000+</div>
            <div className="text-[10px] text-gray-400">入驻技术方</div>
          </div>
          <div className="p-3 bg-[#F5F4FC] rounded-xl text-center">
            <div className="text-lg font-black text-[#7F77DD]">500+</div>
            <div className="text-[10px] text-gray-400">已完成需求</div>
          </div>
          <div className="p-3 bg-[#F5F4FC] rounded-xl text-center">
            <div className="text-lg font-black text-[#7F77DD]">98%</div>
            <div className="text-[10px] text-gray-400">好评率</div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="px-4 pb-8">
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          {links.map((link, index) => (
            <div
              key={index}
              className="flex items-center justify-between py-4 px-4 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-[#F5F4FC] transition-colors"
            >
              <div className="flex items-center space-x-3">
                <FileText className="w-4 h-4 text-gray-300" />
                <span className="text-sm" style={{ color: '#26215C' }}>{link.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400 mb-2">联系我们</p>
          <div className="flex items-center justify-center space-x-4">
            <button className="px-4 py-2 bg-[#F5F4FC] rounded-lg text-xs flex items-center text-gray-600">
              <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-[#7F77DD]" />
              在线客服
            </button>
            <a 
              href="mailto:support@xiaobai.ai" 
              className="px-4 py-2 bg-[#F5F4FC] rounded-lg text-xs flex items-center text-gray-600"
            >
              <ExternalLink className="w-3.5 h-3.5 mr-1.5 text-[#7F77DD]" />
              邮箱联系
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center">
          <p className="text-[10px] text-gray-300">
            © 2026 小白AI 版权所有
          </p>
          <p className="text-[10px] text-gray-300 mt-1">
            京ICP备XXXXXXXX号-1
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;

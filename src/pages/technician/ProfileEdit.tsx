import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  Upload,
  FileText,
  Sparkles,
  CheckCircle,
  Plus,
  X,
  Camera,
  Loader2,
  Link,
  ExternalLink
} from 'lucide-react';
import { cn } from '../../lib/utils';

const HOT_TAGS = ['小程序开发', 'AI大模型', 'Vue', 'React', 'Node.js', 'Python', 'Flutter'];

interface Project {
  id: string;
  title: string;
  url: string;
  desc: string;
}

const ProfileEdit: React.FC = () => {
  const navigate = useNavigate();
  const [analyzing, setAnalyzing] = useState(false);
  const [hasResume, setHasResume] = useState(false);

  const [profile, setProfile] = useState({
    name: '张明',
    title: '全栈开发工程师',
    company: '自由职业',
    location: '北京市',
    bio: '8年开发经验，专注小程序、AI应用开发，曾服务多个美业知名品牌',
  });

  const [aiSkills] = useState([
    { name: '小程序开发', confidence: 95 },
    { name: 'Vue.js', confidence: 92 },
    { name: 'React', confidence: 88 },
    { name: 'Node.js', confidence: 85 },
    { name: 'Python', confidence: 78 },
    { name: 'AI大模型', confidence: 72 },
  ]);

  const [confirmedSkills, setConfirmedSkills] = useState(['小程序开发', 'Vue.js', 'React', 'Node.js']);
  
  const [projects, setProjects] = useState<Project[]>([
    { id: '1', title: '某美业连锁小程序', url: 'https://mini-program.example.com/p1', desc: '会员+预约+分销，服务50+门店' },
    { id: '2', title: 'AI智能客服系统', url: 'https://ai-chat.example.com/demo', desc: '基于GPT，日均1w+咨询' },
  ]);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => { setAnalyzing(false); setHasResume(true); }, 2000);
  };

  const toggleSkill = (name: string) => {
    setConfirmedSkills(prev => prev.includes(name) ? prev.filter(s => s !== name) : [...prev, name]);
  };

  const addProject = () => {
    setProjects([...projects, { id: String(Date.now()), title: '', url: '', desc: '' }]);
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    setProjects(projects.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const removeProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center -ml-1">
            <ArrowLeft className="w-5 h-5" style={{ color: '#26215C' }} />
          </button>
          <span className="font-medium text-sm" style={{ color: '#26215C' }}>我的主页</span>
        </div>
        <button className="px-4 py-1.5 text-xs bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white rounded-lg font-medium">
          保存
        </button>
      </div>

      <div className="px-4 py-4 pb-8 space-y-4">
        {/* ====== 头像 ====== */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#EEEDFE] to-[#FBEAF0] flex items-center justify-center">
                  <span className="text-xl font-bold text-[#7F77DD]">Z</span>
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-[#F5F4FC] rounded-full border-2 border-white flex items-center justify-center">
                  <Camera className="w-2.5 h-2.5 text-gray-400" />
                </div>
              </div>
              <div>
                <div className="font-medium text-sm" style={{ color: '#26215C' }}>{profile.name}</div>
                <div className="text-[11px] text-gray-400">{profile.title}</div>
              </div>
            </div>
            <div className="flex items-center space-x-1 bg-[#EEEDFE] text-[#7F77DD] px-2 py-0.5 rounded-full text-[9px]">
              <CheckCircle className="w-2.5 h-2.5" />
              已认证
            </div>
          </div>
        </div>

        {/* ====== 基本信息 ====== */}
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
          {[
            { label: '姓名', value: profile.name, key: 'name' as const },
            { label: '职位头衔', value: profile.title, key: 'title' as const, placeholder: '如：全栈开发工程师' },
            { label: '公司/团队', value: profile.company, key: 'company' as const },
            { label: '所在城市', value: profile.location, key: 'location' as const },
          ].map(f => (
            <div key={f.key} className="flex items-center justify-between px-4 py-3.5">
              <span className="text-xs text-gray-400">{f.label}</span>
              <input type="text" value={f.value}
                onChange={(e) => setProfile({...profile, [f.key]: e.target.value})}
                className="text-xs text-right bg-transparent outline-none flex-1 ml-4" 
                style={{ color: '#26215C' }} placeholder={f.placeholder} />
            </div>
          ))}
        </div>

        {/* ====== 个人简介 ====== */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="text-sm font-medium mb-2" style={{ color: '#26215C' }}>个人简介</div>
          <textarea value={profile.bio} onChange={(e) => setProfile({...profile, bio: e.target.value})}
            className="w-full bg-[#F5F4FC] rounded-xl p-3 text-xs outline-none resize-none" 
            style={{ color: '#26215C' }} rows={3} />
          <div className="text-[10px] text-gray-300 text-right mt-1">{profile.bio.length}/200</div>
        </div>

        {/* ====== 上传简历（可选） ====== */}
        <div className={cn("rounded-2xl border-2 p-4 text-center transition-all",
          hasResume ? "border-[#7F77DD]/30 bg-[#EEEDFE]/50" : "border-dashed border-gray-200 bg-white")}>
          {!hasResume ? (
            <>
              <FileText className="w-6 h-6 text-gray-400 mx-auto mb-2" />
              <div className="text-sm font-medium mb-0.5" style={{ color: '#26215C' }}>上传简历，AI自动识别技能</div>
              <div className="text-[10px] text-gray-400 mb-2">支持 PDF / Word / 图片</div>
              <button onClick={handleAnalyze}
                className="px-4 py-1.5 bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white text-[11px] rounded-lg font-medium inline-flex items-center">
                <Upload className="w-3 h-3 mr-1" />上传简历
              </button>
            </>
          ) : analyzing ? (
            <div className="flex items-center justify-center space-x-2 py-2">
              <Loader2 className="w-5 h-5 text-[#7F77DD] animate-spin" />
              <span className="text-sm text-[#7F77DD]">AI分析中...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-3 text-left">
              <div className="w-9 h-9 bg-gradient-to-br from-[#7F77DD] to-[#D4537E] rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-4.5 h-4.5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium flex items-center" style={{ color: '#26215C' }}>
                  个人简历.pdf <Sparkles className="w-3 h-3 text-[#BA7517] ml-1.5" />
                </div>
                <div className="text-[10px] text-gray-400">已提取技能 · 可手动调整</div>
              </div>
              <button className="text-[10px] text-[#7F77DD]" onClick={() => setHasResume(false)}>更换</button>
            </div>
          )}
        </div>

        {/* ====== 技能标签 ====== */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="text-sm font-medium mb-3" style={{ color: '#26215C' }}>
            技能标签
            {hasResume && !analyzing && <span className="text-[10px] text-gray-400 font-normal ml-2">AI识别，勾选后展示到主页</span>}
          </div>
          {hasResume && !analyzing ? (
            <div className="space-y-2 mb-3">
              {aiSkills.map(s => {
                const confirmed = confirmedSkills.includes(s.name);
                return (
                  <div key={s.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <button onClick={() => toggleSkill(s.name)}
                        className={cn("w-5 h-5 rounded border-2 flex items-center justify-center", 
                          confirmed ? "bg-[#7F77DD] border-[#7F77DD]" : "border-gray-200")}>
                        {confirmed && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                      </button>
                      <span className={cn("text-xs", confirmed ? "font-medium" : "text-gray-400")} 
                        style={confirmed ? { color: '#26215C' } : undefined}>{s.name}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#7F77DD] to-[#D4537E] rounded-full" style={{ width: `${s.confidence}%` }} />
                      </div>
                      <span className="text-[9px] text-gray-400 w-6 text-right">{s.confidence}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : !hasResume && (
            <div className="flex flex-wrap gap-2 mb-3">
              {HOT_TAGS.map(tag => {
                const selected = confirmedSkills.includes(tag);
                return (
                  <span key={tag} onClick={() => toggleSkill(tag)}
                    className={cn("px-3 py-1.5 rounded-full text-xs transition-all cursor-pointer",
                      selected ? "bg-[#7F77DD] text-white" : "bg-[#F5F4FC] text-gray-500")}>
                    {tag}
                  </span>
                );
              })}
            </div>
          )}
          <div className="text-[10px] text-gray-400">
            {hasResume ? '勾选的技能将展示在公开主页' : '点击标签添加，上传简历可AI自动识别'}
          </div>
        </div>

        {/* ====== 项目案例 ====== */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium" style={{ color: '#26215C' }}>项目案例</span>
            <button onClick={addProject} className="text-[11px] text-[#7F77DD] flex items-center">
              <Plus className="w-3.5 h-3.5 mr-0.5" />添加
            </button>
          </div>
          <div className="space-y-2.5">
            {projects.map((p, i) => (
              <div key={p.id} className="bg-[#F5F4FC] rounded-xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-gray-400">项目 {i + 1}</span>
                  <button onClick={() => removeProject(p.id)} className="text-gray-300">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input type="text" placeholder="项目名称" value={p.title}
                  onChange={(e) => updateProject(p.id, 'title', e.target.value)}
                  className="w-full bg-white rounded-lg px-3 py-2 text-xs outline-none mb-2"
                  style={{ color: '#26215C' }} />
                <input type="url" placeholder="项目链接 URL" value={p.url}
                  onChange={(e) => updateProject(p.id, 'url', e.target.value)}
                  className="w-full bg-white rounded-lg px-3 py-2 text-xs outline-none mb-2"
                  style={{ color: '#7F77DD' }} />
                <input type="text" placeholder="项目简介（选填）" value={p.desc}
                  onChange={(e) => updateProject(p.id, 'desc', e.target.value)}
                  className="w-full bg-white rounded-lg px-3 py-2 text-xs outline-none"
                  style={{ color: '#26215C' }} />
                {p.url && (
                  <div className="flex items-center space-x-1 mt-1.5 text-[9px] text-[#7F77DD]">
                    <Link className="w-3 h-3" />
                    <span className="truncate">{p.url}</span>
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;

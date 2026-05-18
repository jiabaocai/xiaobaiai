import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Sparkles, Info, Crown, CheckCircle, Ban, Wand2, ChevronDown, Edit3, X, Check, Bot, User, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const AGENT_SCENES = [
  { emoji: '🤖', label: 'AI智能客服', prompt: '我想做一个AI智能客服，接入微信公众号，能自动回答客户常见问题' },
  { emoji: '✍️', label: 'AI文案助手', prompt: '我需要一个AI文案生成工具，能帮我写营销文案，批量生成' },
  { emoji: '👤', label: 'AI数字人', prompt: '我想做一个AI数字人，用于直播带货，能说会动' },
  { emoji: '📊', label: 'AI数据分析', prompt: '需要一个AI数据分析助手，接入销售数据自动生成报告' },
  { emoji: '🎨', label: 'AI绘画设计', prompt: '想要一个AI绘画工具，输入描述生成营销海报' },
  { emoji: '📞', label: 'AI语音外呼', prompt: '我需要一个AI语音外呼系统，自动给客户打电话做回访' },
];

const BUDGET_OPTIONS = ['5千以内', '5千-2万', '2万-5万', '5万-10万', '10万以上', '面议'];
const DELIVERY_OPTIONS = ['1周内', '2周内', '3周内', '1个月内', '2-3个月', '面议'];
const DELIVERY_METHOD_OPTIONS = ['远程交付', '驻场开发', '混合交付', '面议'];
const APP_TYPE_OPTIONS = ['微信公众号/小程序', '网页端', '移动APP', 'PC软件', '企业微信', 'API接口', '其他'];

const SCENE_DEFAULTS: Record<string, { appType: string; budget: string; deliveryPeriod: string; deliveryMethod: string }> = {
  'AI智能客服': { appType: '微信公众号/小程序', budget: '5千-2万', deliveryPeriod: '2周内', deliveryMethod: '远程交付' },
  'AI文案助手': { appType: '网页端', budget: '5千以内', deliveryPeriod: '1周内', deliveryMethod: '远程交付' },
  'AI数字人': { appType: '网页端', budget: '2万-5万', deliveryPeriod: '1个月内', deliveryMethod: '远程交付' },
  'AI数据分析': { appType: '网页端', budget: '2万-5万', deliveryPeriod: '2-3周', deliveryMethod: '远程交付' },
  'AI绘画设计': { appType: '网页端', budget: '5千-2万', deliveryPeriod: '2周内', deliveryMethod: '远程交付' },
  'AI语音外呼': { appType: 'API接口', budget: '2万-5万', deliveryPeriod: '1个月内', deliveryMethod: '远程交付' },
  'AI智能体': { appType: '网页端', budget: '面议', deliveryPeriod: '面议', deliveryMethod: '远程交付' },
};

interface AnalyzedData {
  scene: string;
  appType: string;
  desc: string;
  budget: string;
  deliveryPeriod: string;
  deliveryMethod: string;
}

interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
  analyzed?: AnalyzedData;
}

type PickerField = 'budget' | 'deliveryPeriod' | 'deliveryMethod' | 'appType' | null;

const getSceneDefaults = (scene: string) => SCENE_DEFAULTS[scene] || SCENE_DEFAULTS['AI智能体'];

// ---- Simulated AI analysis (placeholder for real LLM) ----
const analyzeText = (text: string): AnalyzedData => {
  const lower = text.toLowerCase();
  let scene = 'AI智能体';
  if (/客服|问答|咨询|售后|FAQ|支持/.test(lower)) scene = 'AI智能客服';
  else if (/文案|写作|内容|营销|稿件|文章/.test(lower)) scene = 'AI文案助手';
  else if (/数字人|虚拟人|直播|主播|带货/.test(lower)) scene = 'AI数字人';
  else if (/数据|报表|分析|统计|BI|看板/.test(lower)) scene = 'AI数据分析';
  else if (/绘画|设计|海报|图片|作图|生成图/.test(lower)) scene = 'AI绘画设计';
  else if (/外呼|语音|电话|呼叫|回访/.test(lower)) scene = 'AI语音外呼';

  const defaults = getSceneDefaults(scene);
  let appType = defaults.appType;
  if (/微信|公众号|小程序/.test(lower)) appType = '微信公众号/小程序';
  else if (/网页|web|网站/.test(lower)) appType = '网页端';
  else if (/app|移动|手机|安卓|iOS/.test(lower)) appType = '移动APP';
  else if (/pc|电脑|桌面|软件/.test(lower)) appType = 'PC软件';
  else if (/企业微信/.test(lower)) appType = '企业微信';
  else if (/api|接口/.test(lower)) appType = 'API接口';

  let budget = defaults.budget;
  if (/5000|5千|五千/.test(lower)) budget = text.includes('以内') ? '5千以内' : '5千-2万';
  else if (/1万|一万/.test(lower)) budget = '5千-2万';
  else if (/2万|两万/.test(lower)) budget = text.includes('以内') ? '5千-2万' : '2万-5万';
  else if (/3万|三万/.test(lower)) budget = '2万-5万';
  else if (/5万|五万/.test(lower)) budget = text.includes('以上') ? '5万-10万' : '2万-5万';
  else if (/10万|十万/.test(lower)) budget = '5万-10万';
  else if (/预算有限|便宜|低价/.test(lower)) budget = '5千以内';
  else if (/预算充足|不差钱|高端/.test(lower)) budget = '5万-10万';

  let deliveryPeriod = defaults.deliveryPeriod;
  if (/加急|越快越好|紧急|1周|一周/.test(lower)) deliveryPeriod = '1周内';
  else if (/2周|两周|半个月/.test(lower)) deliveryPeriod = '2周内';
  else if (/3周|三周/.test(lower)) deliveryPeriod = '3周内';
  else if (/1个月|一个月/.test(lower)) deliveryPeriod = '1个月内';
  else if (/2个月|两个月|不急|不着急/.test(lower)) deliveryPeriod = '2-3个月';

  let deliveryMethod = defaults.deliveryMethod;
  if (/远程|线上|居家/.test(lower)) deliveryMethod = '远程交付';
  else if (/驻场|现场|上门/.test(lower)) deliveryMethod = '驻场开发';
  else if (/混合|半远程/.test(lower)) deliveryMethod = '混合交付';

  const labels: Record<string, string> = {
    'AI智能客服': 'AI智能客服系统', 'AI文案助手': 'AI文案生成工具',
    'AI数字人': 'AI数字人', 'AI数据分析': 'AI数据分析助手',
    'AI绘画设计': 'AI绘画设计工具', 'AI语音外呼': 'AI语音外呼系统', 'AI智能体': 'AI智能体',
  };
  const niceDesc = text.length > 20 ? text : `开发一款${labels[scene] || 'AI智能体'}，${text}`;

  return { scene, appType, desc: niceDesc, budget, deliveryPeriod, deliveryMethod };
};

const AiPost: React.FC = () => {
  const [pageState, setPageState] = useState<'idle' | 'chat'>('idle');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [aiThinking, setAiThinking] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showMemberUpgrade, setShowMemberUpgrade] = useState(false);
  const [pickerField, setPickerField] = useState<PickerField>(null);
  const [editingDesc, setEditingDesc] = useState(false);
  const [draftDesc, setDraftDesc] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [voiceCancel, setVoiceCancel] = useState(false);
  const recognitionRef = useRef<any>(null);
  const voiceTranscriptRef = useRef('');

  const chatEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { isMember, persona } = useAuth();
  const isFree = !isMember;
  const freeRemaining = persona.freePublishCount;
  const canPublish = isMember || freeRemaining > 0;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, aiThinking]);

  // ---- Get the latest analysis from messages ----
  const latestAnalysis = (() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === 'ai' && messages[i].analyzed) return messages[i].analyzed!;
    }
    return null;
  })();

  const sendAndAnalyze = (userText: string) => {
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setPageState('chat');
    setAiThinking(true);
    setAgreed(false);

    // Simulate AI analysis delay
    setTimeout(() => {
      const result = analyzeText(userText);
      setMessages(prev => [...prev, {
        role: 'ai',
        content: `已收到你的需求「${userText.length > 15 ? userText.slice(0, 15) + '...' : userText}」，AI为你分析了以下信息，请确认：`,
        analyzed: result,
      }]);
      setAiThinking(false);
    }, 800);
  };

  const handleScenePick = (scene: typeof AGENT_SCENES[0]) => {
    sendAndAnalyze(scene.prompt);
  };

  const handleTextSubmit = () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput('');
    sendAndAnalyze(text);
  };

  const handlePublish = () => {
    if (!canPublish) { setShowPaywall(true); return; }
    navigate('/requester/my-demands');
  };

  // Update analysis in latest AI message
  const updateAnalysis = (field: keyof AnalyzedData, value: string) => {
    setMessages(prev => prev.map((msg, idx) => {
      if (idx === prev.length - 1 && msg.role === 'ai' && msg.analyzed) {
        return { ...msg, analyzed: { ...msg.analyzed, [field]: value } };
      }
      return msg;
    }));
    setPickerField(null);
  };

  // ---- Voice input (hold to record, release to send) ----
  const handleVoiceStart = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('你的浏览器不支持语音识别，请使用 Chrome 浏览器');
      return;
    }
    voiceTranscriptRef.current = '';
    setVoiceCancel(false);
    setIsRecording(true);

    const recognition = new SpeechRecognition();
    recognition.lang = 'zh-CN';
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      voiceTranscriptRef.current = transcript;
    };
    recognition.onerror = () => { setIsRecording(false); };
    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleVoiceEnd = () => {
    try { recognitionRef.current?.stop(); } catch (_) {}
    setIsRecording(false);

    const text = voiceTranscriptRef.current.trim();
    if (!text || voiceCancel) return;

    if (pageState === 'idle') {
      sendAndAnalyze(text);
    } else {
      setInput(prev => {
        const newVal = prev ? prev + text : text;
        return newVal;
      });
    }
  };

  const openPicker = (field: PickerField) => {
    setPickerField(field);
    setEditingDesc(false);
  };

  const startEditDesc = () => {
    if (!latestAnalysis) return;
    setDraftDesc(latestAnalysis.desc);
    setEditingDesc(true);
    setPickerField(null);
  };

  const saveDesc = () => {
    updateAnalysis('desc', draftDesc);
    setEditingDesc(false);
  };

  const pickerLabels: Record<string, string> = {
    budget: '预算', deliveryPeriod: '交付周期', deliveryMethod: '交付方式', appType: '应用类型',
  };

  const getPickerOptions = () => {
    if (!pickerField) return null;
    const map: Record<string, string[]> = {
      budget: BUDGET_OPTIONS, deliveryPeriod: DELIVERY_OPTIONS,
      deliveryMethod: DELIVERY_METHOD_OPTIONS, appType: APP_TYPE_OPTIONS,
    };
    return (map[pickerField] || []).map(v => ({ label: v, value: v }));
  };

  // ==============================
  // IDLE STATE
  // ==============================
  if (pageState === 'idle') {
    return (
      <div className="flex flex-col h-full" style={{ backgroundColor: '#FAFAFE' }}>
        <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#7F77DD]" />
            <h1 className="font-bold text-base" style={{ color: '#26215C' }}>发布需求</h1>
          </div>
          {isFree && freeRemaining > 0 && (
            <div className="text-[10px] bg-[#E1F5EE] text-[#1D9E75] border border-[#1D9E75]/20 px-2.5 py-1 rounded-full font-semibold">
              🎁 免费剩余 {freeRemaining} 次
            </div>
          )}
          {isFree && freeRemaining === 0 && (
            <button onClick={() => setShowMemberUpgrade(true)} className="text-[10px] bg-[#EEEDFE] text-[#7F77DD] border border-[#7F77DD]/20 px-2.5 py-1 rounded-full font-semibold">
              ¥59/次 | 开通会员→
            </button>
          )}
          {!isFree && (
            <div className="text-[10px] bg-gradient-to-r from-[#EEEDFE] to-[#FBEAF0] text-[#7F77DD] border border-[#7F77DD]/20 px-2.5 py-1 rounded-full font-semibold">
              👑 会员无限发布
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="text-center mb-10">
            <h2 className="text-xl font-bold mb-2" style={{ color: '#26215C' }}>说出你的需求</h2>
            <p className="text-gray-400 text-sm">AI帮你翻译成技术语言，精准匹配专家</p>
          </div>

          <div className="mb-8">
            <button
              onMouseDown={handleVoiceStart}
              onMouseUp={handleVoiceEnd}
              onMouseLeave={() => { setVoiceCancel(true); handleVoiceEnd(); }}
              onTouchStart={handleVoiceStart}
              onTouchEnd={handleVoiceEnd}
              onTouchMove={(e) => {
                const touch = e.touches[0];
                const btn = e.currentTarget.getBoundingClientRect();
                if (touch.clientY < btn.top - 60) setVoiceCancel(true);
              }}
              className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#7F77DD] to-[#D4537E] flex flex-col items-center justify-center space-y-2 shadow-xl shadow-[#7F77DD]/30 active:scale-95 transition-all select-none"
            >
              <div className={cn("absolute inset-0 rounded-full bg-gradient-to-br from-[#7F77DD] to-[#D4537E]",
                isRecording ? "opacity-40 animate-ping" : "opacity-30")} />
              <div className="absolute inset-[-8px] rounded-full border-2 border-[#7F77DD]/20" />
              <Mic className={cn("w-10 h-10 text-white relative z-10", isRecording && "animate-pulse")} />
              <span className="text-white text-xs font-bold relative z-10">
                {isRecording ? '录音中...' : '按住说话'}
              </span>
            </button>
          </div>

          <div className="flex items-center w-full mb-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="px-3 text-xs text-gray-400">或者</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="w-full bg-white border border-gray-200 py-3.5 px-4 rounded-2xl flex items-center space-x-3 mb-6">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888780" strokeWidth="1.5" strokeLinecap="round">
              <path d="M4 4l16 16M20 4L4 20"/>
            </svg>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleTextSubmit(); }}
              placeholder="打字描述需求..."
              className="text-sm bg-transparent outline-none flex-1"
              style={{ color: '#26215C' }}
            />
            <button onClick={handleTextSubmit} disabled={!input.trim()}
              className="w-8 h-8 bg-gradient-to-r from-[#7F77DD] to-[#D4537E] rounded-lg flex items-center justify-center disabled:opacity-40">
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>

          <div className="w-full">
            <div className="text-xs text-gray-400 mb-3 text-center">常见智能体场景，点击快速发布</div>
            <div className="flex flex-wrap gap-2 justify-center">
              {AGENT_SCENES.map((tag, i) => (
                <button key={i} onClick={() => handleScenePick(tag)}
                  className="bg-white border border-gray-200 px-3.5 py-2 rounded-full text-xs font-medium active:scale-95 transition-all hover:border-[#7F77DD]/30" style={{ color: '#26215C' }}>
                  {tag.emoji} {tag.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {showPaywall && <PaywallModal onClose={() => setShowPaywall(false)} />}
        {showMemberUpgrade && <MemberUpgradeModal onClose={() => setShowMemberUpgrade(false)} />}
      </div>
    );
  }

  // ==============================
  // CHAT STATE
  // ==============================
  const pickerOptions = getPickerOptions();
  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FAFAFE' }}>
      {/* Header */}
      <div className="flex-shrink-0 bg-white border-b border-gray-100">
        <div className="flex items-center px-5 py-3.5">
          <button onClick={() => { setPageState('idle'); setMessages([]); setAgreed(false); setPickerField(null); }}
            className="w-8 h-8 flex items-center justify-center">
            ←
          </button>
          <span className="flex-1 text-center font-bold text-sm" style={{ color: '#26215C' }}>发布需求</span>
          <div className="w-8" />
        </div>
        <div className="px-5 py-2 bg-[#EEEDFE] flex items-center justify-between">
          <span className="text-[10px] text-[#7F77DD]">
            {!isFree ? '👑 会员无限发布' : freeRemaining > 0 ? `🎁 免费剩余 ${freeRemaining} 次` : '⛔ 免费次数已用完'}
          </span>
          {isFree && (
            <button onClick={() => setShowMemberUpgrade(true)} className="text-[9px] bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white px-2 py-0.5 rounded-full font-medium">开通会员</button>
          )}
        </div>
      </div>

      {/* Chat messages - self-scroll area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-24">
        {messages.map((msg, idx) => (
          <div key={idx} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
            <div className={cn("max-w-[85%]", msg.role === 'user' ? "" : "")}>
              {/* User message bubble */}
              {msg.role === 'user' && (
                <div className="flex justify-end items-end space-x-2">
                  <div className="bg-gradient-to-r from-[#7F77DD] to-[#D4537E] rounded-2xl rounded-br-md px-4 py-2.5 shadow-sm">
                    <p className="text-xs text-white leading-relaxed">{msg.content}</p>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#EEEDFE] flex items-center justify-center flex-shrink-0">
                    <User className="w-3.5 h-3.5 text-[#7F77DD]" />
                  </div>
                </div>
              )}

              {/* AI message bubble */}
              {msg.role === 'ai' && (
                <div className="flex items-start space-x-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#7F77DD] to-[#D4537E] flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <p className="text-xs text-gray-500 leading-relaxed">{msg.content}</p>
                    {msg.analyzed && (
                      <div className="bg-white border border-[#7F77DD]/20 rounded-2xl rounded-tl-none overflow-hidden shadow-sm">
                        {/* Analysis card header */}
                        <div className="bg-gradient-to-r from-[#EEEDFE] to-[#FBEAF0] px-4 py-2.5 flex items-center space-x-2 border-b border-gray-100">
                          <Wand2 className="w-3.5 h-3.5 text-[#7F77DD]" />
                          <span className="text-[11px] font-bold" style={{ color: '#26215C' }}>AI 分析结果</span>
                          <span className="text-[9px] text-gray-400 ml-auto">点击字段可修改</span>
                        </div>
                        {/* Fields */}
                        <div className="px-4 py-2 space-y-0 divide-y divide-gray-50">
                          <div className="flex items-center justify-between py-2.5">
                            <span className="text-[11px] text-gray-400">智能体类型</span>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#EEEDFE] text-[#7F77DD]">
                              {msg.analyzed.scene}
                            </span>
                          </div>
                          <button onClick={() => openPicker('appType')}
                            className="w-full flex items-center justify-between py-2.5 active:bg-gray-50/60 transition-all rounded-lg px-1 -mx-1">
                            <span className="text-[11px] text-gray-400">应用类型</span>
                            <span className="flex items-center space-x-1 text-[11px] font-medium" style={{ color: '#26215C' }}>
                              {msg.analyzed.appType}
                              <ChevronDown className="w-2.5 h-2.5 text-gray-300" />
                            </span>
                          </button>
                          <div className="py-2.5">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[11px] text-gray-400">需求描述</span>
                              {!editingDesc && (
                                <button onClick={startEditDesc} className="flex items-center space-x-1 text-[#7F77DD]">
                                  <Edit3 className="w-2.5 h-2.5" />
                                  <span className="text-[9px]">修改</span>
                                </button>
                              )}
                            </div>
                            {editingDesc ? (
                              <div className="space-y-1.5">
                                <textarea value={draftDesc} onChange={e => setDraftDesc(e.target.value)}
                                  className="w-full text-[11px] leading-relaxed p-2 border border-[#7F77DD]/30 rounded-xl outline-none resize-none min-h-[60px]"
                                  style={{ color: '#26215C', backgroundColor: '#FAFAFE' }} />
                                <div className="flex justify-end space-x-1.5">
                                  <button onClick={() => setEditingDesc(false)}
                                    className="text-[10px] text-gray-400 px-2.5 py-1 rounded-lg bg-gray-100">取消</button>
                                  <button onClick={saveDesc}
                                    className="text-[10px] text-white px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#7F77DD] to-[#D4537E]">确认</button>
                                </div>
                              </div>
                            ) : (
                              <div className="text-[11px] leading-relaxed" style={{ color: '#26215C' }}>{msg.analyzed.desc}</div>
                            )}
                          </div>
                          <button onClick={() => openPicker('budget')}
                            className="w-full flex items-center justify-between py-2.5 active:bg-gray-50/60 transition-all rounded-lg px-1 -mx-1">
                            <span className="text-[11px] text-gray-400">预算</span>
                            <span className="flex items-center space-x-1 text-[11px] font-medium" style={{ color: '#26215C' }}>
                              {msg.analyzed.budget === '面议' ? <span className="text-gray-400">面议</span> :
                                <span className="text-[#D4537E] font-bold">{msg.analyzed.budget}</span>}
                              <ChevronDown className="w-2.5 h-2.5 text-gray-300" />
                            </span>
                          </button>
                          <button onClick={() => openPicker('deliveryPeriod')}
                            className="w-full flex items-center justify-between py-2.5 active:bg-gray-50/60 transition-all rounded-lg px-1 -mx-1">
                            <span className="text-[11px] text-gray-400">交付周期</span>
                            <span className="flex items-center space-x-1 text-[11px] font-medium" style={{ color: '#26215C' }}>
                              {msg.analyzed.deliveryPeriod === '面议' ? <span className="text-gray-400">面议</span> : msg.analyzed.deliveryPeriod}
                              <ChevronDown className="w-2.5 h-2.5 text-gray-300" />
                            </span>
                          </button>
                          <button onClick={() => openPicker('deliveryMethod')}
                            className="w-full flex items-center justify-between py-2.5 active:bg-gray-50/60 transition-all rounded-lg px-1 -mx-1">
                            <span className="text-[11px] text-gray-400">交付方式</span>
                            <span className="flex items-center space-x-1 text-[11px] font-medium" style={{ color: '#26215C' }}>
                              {msg.analyzed.deliveryMethod}
                              <ChevronDown className="w-2.5 h-2.5 text-gray-300" />
                            </span>
                          </button>
                        </div>

                        {/* Publish section */}
                        <div className="px-4 pb-4 pt-1 border-t border-gray-50 mt-1">
                          <div className="mb-2.5 p-2.5 bg-[#F5F4FC] rounded-xl">
                            <div className="flex items-start space-x-1.5">
                              <Info className="w-2.5 h-2.5 text-[#7F77DD] flex-shrink-0 mt-0.5" />
                              <span className="text-[9px] text-gray-500">
                                {!isFree ? '会员无限发布，无需额外付费' : `本次将消耗 1 次发布配额，剩余 ${freeRemaining} 次`}
                              </span>
                            </div>
                          </div>
                          <button onClick={() => setAgreed(v => !v)} className="flex items-start space-x-1.5 mb-2.5">
                            <div className={cn("w-3.5 h-3.5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 border transition-all",
                              agreed ? "bg-[#7F77DD] border-[#7F77DD]" : "border-gray-200 bg-white")}>
                              {agreed && <svg className="w-2 h-2 text-white" viewBox="0 0 10 10"><path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg>}
                            </div>
                            <span className="text-[9px] text-gray-400">需求发布后将公开展示，技术方可报名接单</span>
                          </button>
                          {canPublish ? (
                            <button disabled={!agreed} onClick={() => { if (agreed) handlePublish(); }}
                              className={cn("w-full py-3 rounded-2xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all",
                                agreed ? "bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white shadow-lg shadow-[#7F77DD]/20" : "bg-gray-100 text-gray-400 cursor-not-allowed")}>
                              <Sparkles className="w-3.5 h-3.5" /> <span>确定发布</span>
                            </button>
                          ) : (
                            <>
                              <div className="bg-red-50 border border-red-200 rounded-xl px-2.5 py-1.5 flex items-start space-x-1.5 mb-2">
                                <Ban className="w-3 h-3 text-red-400 flex-shrink-0 mt-0.5" />
                                <p className="text-[9px] text-red-500">免费次数已用完，请购买或开通会员</p>
                              </div>
                              <button onClick={() => setShowPaywall(true)}
                                className="w-full bg-gradient-to-r from-[#7F77DD] to-[#D4537E] py-3 rounded-2xl font-bold text-xs text-white flex items-center justify-center space-x-1.5">
                                <Sparkles className="w-3.5 h-3.5" /> <span>¥59 单次发布</span>
                              </button>
                              <button onClick={() => setShowPaywall(true)}
                                className="w-full mt-1.5 py-2.5 bg-[#FAEEDA] border border-[#C8A45C]/30 rounded-2xl text-[10px] font-medium" style={{ color: '#633806' }}>
                                开通会员（¥99/月）无限发布 →
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* AI typing indicator */}
        {aiThinking && (
          <div className="flex items-start space-x-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#7F77DD] to-[#D4537E] flex items-center justify-center flex-shrink-0 shadow-sm">
              <Bot className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
              <div className="flex items-center space-x-1.5">
                <Loader2 className="w-3.5 h-3.5 text-[#7F77DD] animate-spin" />
                <span className="text-[11px] text-gray-400">AI 正在分析你的需求...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Chat input bar - fixed above bottom tab */}
      <div className="fixed left-0 right-0 px-4 py-3 bg-white border-t border-gray-100 z-10" style={{ bottom: '60px' }}>
        <div className="flex items-center space-x-2 bg-[#F5F4FC] rounded-2xl px-4 py-2.5 border border-gray-100">
          <button
            onMouseDown={handleVoiceStart}
            onMouseUp={handleVoiceEnd}
            onMouseLeave={() => { setVoiceCancel(true); handleVoiceEnd(); }}
            onTouchStart={handleVoiceStart}
            onTouchEnd={handleVoiceEnd}
            onTouchMove={(e) => {
              const touch = e.touches[0];
              const btn = e.currentTarget.getBoundingClientRect();
              if (touch.clientY < btn.top - 40) setVoiceCancel(true);
            }}
            className={cn("w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all select-none",
              isRecording ? "bg-red-500 animate-pulse shadow-lg shadow-red-400/50 scale-110" : "bg-gradient-to-br from-[#7F77DD] to-[#D4537E]")}>
            <Mic className="w-3.5 h-3.5 text-white" />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleTextSubmit(); }}
            placeholder="继续描述或补充需求..."
            className="text-xs bg-transparent outline-none flex-1"
            style={{ color: '#26215C' }}
          />
          <button onClick={handleTextSubmit} disabled={!input.trim()}
            className="w-7 h-7 bg-gradient-to-r from-[#7F77DD] to-[#D4537E] rounded-lg flex items-center justify-center disabled:opacity-40 flex-shrink-0">
            <Send className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      </div>

      {/* ---- Voice recording overlay ---- */}
      {isRecording && (
        <div className="fixed inset-0 z-[150] pointer-events-none flex flex-col items-center justify-end pb-32">
          <div className={cn(
            "bg-black/70 backdrop-blur-md rounded-3xl px-8 py-6 flex flex-col items-center space-y-3 transition-all",
            voiceCancel ? "scale-95 opacity-80" : "scale-100 opacity-100"
          )}>
            <div className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center transition-all",
              voiceCancel ? "bg-red-500 scale-110" : "bg-gradient-to-br from-[#7F77DD] to-[#D4537E]"
            )}>
              <Mic className="w-7 h-7 text-white animate-pulse" />
            </div>
            <div className="flex items-center space-x-0.5 h-5">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i}
                  className="w-0.5 bg-white/60 rounded-full animate-pulse"
                  style={{
                    height: `${12 + i * 3}px`,
                    animationDelay: `${i * 0.12}s`,
                    opacity: 0.8 - i * 0.08,
                  }} />
              ))}
            </div>
            <span className={cn("text-sm font-bold", voiceCancel ? "text-red-400" : "text-white")}>
              {voiceCancel ? '松开 取消' : '手指上滑 取消发送'}
            </span>
          </div>
        </div>
      )}

      {/* ---- Quick-select Picker ---- */}
      {pickerField && pickerOptions && (
        <div className="fixed inset-0 z-[200] flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/30" onClick={() => setPickerField(null)} />
          <div className="relative w-full max-w-md mx-auto bg-white rounded-t-3xl overflow-hidden animate-in slide-in-from-bottom duration-200">
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-8 h-1 rounded-full bg-gray-200" />
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-50">
              <span className="font-bold text-sm" style={{ color: '#26215C' }}>选择{pickerLabels[pickerField]}</span>
              <button onClick={() => setPickerField(null)} className="w-7 h-7 rounded-full bg-[#F5F4FC] flex items-center justify-center">
                <X className="w-3.5 h-3.5 text-gray-400" />
              </button>
            </div>
            <div className="px-5 py-4 max-h-[260px] overflow-y-auto">
              <div className="flex flex-wrap gap-2.5">
                {pickerOptions.map((opt) => {
                  const isActive = opt.value === latestAnalysis?.[pickerField as keyof AnalyzedData];
                  return (
                    <button key={opt.value} onClick={() => updateAnalysis(pickerField as keyof AnalyzedData, opt.value)}
                      className={cn(
                        "px-4 py-2.5 rounded-xl text-xs font-medium transition-all active:scale-95",
                        isActive
                          ? "bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white shadow-md"
                          : "bg-[#F5F4FC] text-gray-600 border border-gray-100 hover:border-[#7F77DD]/30"
                      )}>
                      {isActive && <Check className="w-3 h-3 inline mr-1.5 -mt-0.5" />}
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {showPaywall && <PaywallModal onClose={() => setShowPaywall(false)} />}
      {showMemberUpgrade && <MemberUpgradeModal onClose={() => setShowMemberUpgrade(false)} />}
    </div>
  );
};

export default AiPost;

// ==============================
// Modals
// ==============================
const MemberUpgradeModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 z-[100] flex items-end">
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
    <div className="relative w-full bg-white rounded-t-3xl overflow-hidden animate-in slide-in-from-bottom duration-300 max-w-md mx-auto">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <Crown className="w-5 h-5 text-[#BA7517]" />
          <span className="font-bold text-sm" style={{ color: '#26215C' }}>开通会员</span>
        </div>
        <button onClick={onClose} className="w-7 h-7 rounded-full bg-[#F5F4FC] flex items-center justify-center text-gray-400">✕</button>
      </div>
      <div className="px-5 pt-5 pb-6">
        <div className="text-center mb-5">
          <div className="w-14 h-14 bg-gradient-to-br from-[#7F77DD] to-[#D4537E] rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Crown className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-black mb-1" style={{ color: '#26215C' }}>开通 OPC 会员</h3>
          <p className="text-xs text-gray-400">解锁无限发布 · 优先派单</p>
        </div>
        <div className="bg-[#F5F4FC] rounded-2xl p-4 mb-4 space-y-3">
          {['无限次发布需求', '解锁全部技术专家', 'AI智能匹配优先推送', '7x24 专属客服'].map((item, i) => (
            <div key={i} className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-[#EEEDFE] rounded-full flex items-center justify-center"><CheckCircle className="w-4 h-4 text-[#7F77DD]" /></div>
              <span className="text-sm" style={{ color: '#26215C' }}>{item}</span>
            </div>
          ))}
        </div>
        <div className="text-center mb-4">
          <span className="text-3xl font-black text-[#7F77DD]">¥99</span><span className="text-gray-400">/月</span>
        </div>
        <button onClick={onClose} className="w-full bg-gradient-to-r from-[#7F77DD] to-[#D4537E] py-4 rounded-2xl font-bold text-sm text-white shadow-lg mb-3">立即开通会员</button>
        <button onClick={onClose} className="w-full py-3 text-gray-400 text-sm">稍后再说</button>
      </div>
    </div>
  </div>
);

const PaywallModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
    <div className="relative w-full max-w-[430px] bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-full bg-[#EEEDFE] flex items-center justify-center"><Sparkles className="w-3.5 h-3.5 text-[#7F77DD]" /></div>
          <span className="font-bold text-sm" style={{ color: '#26215C' }}>发布需求</span>
        </div>
        <button onClick={onClose} className="w-7 h-7 rounded-full bg-[#F5F4FC] flex items-center justify-center text-gray-400">✕</button>
      </div>
      <div className="px-5 pt-5 pb-2 text-center">
        <div className="w-14 h-14 rounded-full bg-[#EEEDFE] border border-[#7F77DD]/20 flex items-center justify-center mx-auto mb-3">
          <svg className="w-7 h-7 text-[#7F77DD]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>
        <h3 className="font-bold text-base mb-1" style={{ color: '#26215C' }}>免费次数已用完</h3>
        <p className="text-xs text-gray-400">请选择以下方式继续发布</p>
      </div>
      <div className="px-5 pb-6 space-y-3">
        <button onClick={onClose} className="w-full bg-[#F5F4FC] border border-gray-100 rounded-2xl p-4 text-left active:scale-[0.99] transition-all">
          <div className="flex items-center justify-between mb-1">
            <span className="font-bold text-sm" style={{ color: '#26215C' }}>单次付费发布</span>
            <span className="text-[#7F77DD] font-black text-base">¥59<span className="text-[10px] font-normal text-gray-400">/次</span></span>
          </div>
          <p className="text-[11px] text-gray-400">微信支付，发布1次需求</p>
        </button>
        <button onClick={onClose} className="w-full bg-gradient-to-r from-[#7F77DD] to-[#D4537E] rounded-2xl p-4 text-left active:scale-[0.99] transition-all">
          <div className="relative">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-1.5">
                <span className="font-bold text-sm text-white">开通会员</span>
                <span className="bg-white/20 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">推荐</span>
              </div>
              <span className="text-white/80 font-bold text-sm">¥99<span className="text-[10px] font-normal opacity-70">/月</span></span>
            </div>
            <p className="text-[11px] text-white/70">👑 无限次发布 + 优先派单</p>
          </div>
        </button>
      </div>
    </div>
  </div>
);

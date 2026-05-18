import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, CertStatus, IdentityType } from '../../contexts/AuthContext';
import { 
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Shield,
  Image,
  DollarSign,
  ChevronRight,
  FileText,
  User,
  Building2
} from 'lucide-react';
import { cn } from '../../lib/utils';

const statusMap: Record<string, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  none: { label: '未提交', icon: Clock, color: 'text-gray-400', bg: 'bg-gray-100' },
  pending: { label: '审核中', icon: Clock, color: 'text-[#BA7517]', bg: 'bg-[#FAEEDA]' },
  approved: { label: '已通过', icon: CheckCircle, color: 'text-[#1D9E75]', bg: 'bg-[#E1F5EE]' },
  rejected: { label: '未通过', icon: XCircle, color: 'text-red-500', bg: 'bg-red-50' },
};

const Certification: React.FC = () => {
  const navigate = useNavigate();
  const { persona } = useAuth();
  const [identityType, setIdentityType] = useState<IdentityType>(persona.identityType);

  const steps = [
    {
      key: 'identity',
      title: '身份认证',
      desc: identityType === 'enterprise' ? '企业营业执照' : '个人身份证',
      status: persona.identityStatus as CertStatus,
      path: '#',
      icon: identityType === 'enterprise' ? Building2 : User,
      action: identityType === 'enterprise' ? '上传营业执照' : '上传身份证',
      rejectReason: persona.identityStatus === 'rejected' 
        ? (identityType === 'enterprise' ? '营业执照信息不清晰，请重新上传' : '身份证照片不清晰，请重新拍摄') 
        : undefined,
      identityExtra: true,
    },
    {
      key: 'profile',
      title: '资料认证',
      desc: '个人简介 · 技能标签',
      status: persona.profileStatus as CertStatus,
      path: '/technician/profile-edit',
      icon: Shield,
      action: '去完善',
      rejectReason: persona.profileStatus === 'rejected' ? persona.rejectReason : undefined,
    },
    {
      key: 'works',
      title: '作品认证',
      desc: '项目案例 · 作品展示',
      status: persona.worksStatus as CertStatus,
      path: '/technician/profile-edit',
      icon: Image,
      action: '去上传',
      rejectReason: persona.worksStatus === 'rejected' ? '请上传至少2个完整项目案例' : undefined,
    },
    {
      key: 'deposit',
      title: '保证金',
      desc: '诚意金 ¥2,000',
      status: (persona.depositStatus === 'paid' ? 'approved' : persona.depositStatus === 'pending' ? 'pending' : 'none') as CertStatus,
      path: '/technician/deposit',
      icon: DollarSign,
      action: '去缴纳',
    },
  ];

  const allApproved = steps.every(s => s.status === 'approved');
  const hasRejected = steps.some(s => s.status === 'rejected');
  const approvedCount = steps.filter(s => s.status === 'approved').length;

  const stepsCompleted = steps.filter(s => s.status === 'approved' || s.status === 'pending').length;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFE' }}>
      {/* Header */}
      <div className="flex items-center px-4 py-3 border-b border-gray-100 bg-white">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center -ml-2">
          <ArrowLeft className="w-5 h-5" style={{ color: '#26215C' }} />
        </button>
        <span className="flex-1 text-center font-medium text-sm" style={{ color: '#26215C' }}>认证中心</span>
        <div className="w-6" />
      </div>

      {/* Overall Status Banner */}
      <div className="px-4 pt-4 pb-3">
        <div className={cn(
          "flex items-center space-x-3 px-4 py-3 rounded-xl",
          allApproved ? "bg-[#E1F5EE]" : hasRejected ? "bg-red-50" : "bg-[#F5F4FC]"
        )}>
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
            allApproved ? "bg-[#1D9E75]" : hasRejected ? "bg-red-400" : "bg-gray-200"
          )}>
            {allApproved ? <CheckCircle className="w-5 h-5 text-white" /> 
              : hasRejected ? <AlertTriangle className="w-5 h-5 text-white" />
              : <FileText className="w-5 h-5 text-gray-400" />}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold" style={{ 
              color: allApproved ? '#1D9E75' : hasRejected ? '#A32D2D' : '#26215C' 
            }}>
              {allApproved ? '全部认证通过，可接单' 
                : hasRejected ? '有项目未通过' 
                : `认证进度 ${approvedCount}/4`}
            </div>
            <div className="text-[11px] text-gray-400 mt-0.5">
              {allApproved ? '恭喜，你现在可以正常接单了' 
                : hasRejected ? '请修改后重新提交' 
                : '完成全部4项认证后即可接单'}
            </div>
          </div>
          {/* Mini progress */}
          {!allApproved && !hasRejected && (
            <div className="flex space-x-1">
              {steps.map(s => (
                <span key={s.key} className={cn(
                  "w-6 h-1.5 rounded-full",
                  s.status === 'approved' ? 'bg-[#1D9E75]' : s.status === 'pending' ? 'bg-[#BA7517]' : 'bg-gray-200'
                )} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Steps */}
      <div className="px-4 space-y-3 pb-8">
        {steps.map((step) => {
          const cfg = statusMap[step.status];
          const StatusIcon = cfg.icon;
          const StepIcon = step.icon;

          return (
            <div 
              key={step.key}
              className={cn(
                "bg-white rounded-xl border overflow-hidden",
                step.status === 'approved' ? "border-[#9FE1CB]" 
                  : step.status === 'rejected' ? "border-red-200" 
                  : "border-gray-100"
              )}
            >
              <div className="p-4">
                <div className="flex items-center space-x-3">
                  {/* Step Icon */}
                  <div className={cn(
                    "w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0",
                    step.status === 'approved' ? "bg-[#E1F5EE]" 
                      : step.status === 'rejected' ? "bg-red-50" 
                      : step.status === 'pending' ? "bg-[#FAEEDA]" 
                      : "bg-gray-50"
                  )}>
                    <StepIcon className={cn(
                      "w-5 h-5",
                      step.status === 'approved' ? "text-[#1D9E75]" 
                        : step.status === 'rejected' ? "text-red-400" 
                        : step.status === 'pending' ? "text-[#BA7517]" 
                        : "text-gray-400"
                    )} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-sm" style={{ color: '#26215C' }}>{step.title}</span>
                        <span className={cn(
                          "inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-medium",
                          cfg.bg, cfg.color
                        )}>
                          <StatusIcon className="w-2.5 h-2.5 mr-0.5" />
                          {cfg.label}
                        </span>
                      </div>
                    </div>
                    <div className="text-[11px] text-gray-400 mt-0.5">{step.desc}</div>
                  </div>
                </div>

                {/* Reject reason */}
                {step.rejectReason && (
                  <div className="mt-3 flex items-start space-x-2 px-3 py-2.5 bg-red-50 rounded-lg">
                    <XCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-[11px] text-red-500 leading-relaxed">{step.rejectReason}</span>
                  </div>
                )}

                {/* Identity type selector + upload */}
                {(step as any).identityExtra && step.status !== 'approved' && (
                  <div className="mt-3">
                    <div className="flex space-x-2 mb-2">
                      <button onClick={() => setIdentityType('personal')}
                        className={cn("flex-1 py-2.5 rounded-xl text-xs border transition-colors text-center",
                          identityType === 'personal' ? "border-[#7F77DD] bg-[#EEEDFE] text-[#7F77DD] font-medium" : "border-gray-100 text-gray-500"
                        )}>
                        <User className="w-4 h-4 mx-auto mb-0.5" />
                        个人
                      </button>
                      <button onClick={() => setIdentityType('enterprise')}
                        className={cn("flex-1 py-2.5 rounded-xl text-xs border transition-colors text-center",
                          identityType === 'enterprise' ? "border-[#7F77DD] bg-[#EEEDFE] text-[#7F77DD] font-medium" : "border-gray-100 text-gray-500"
                        )}>
                        <Building2 className="w-4 h-4 mx-auto mb-0.5" />
                        企业
                      </button>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 text-center border border-dashed border-gray-200 cursor-pointer hover:border-[#7F77DD]/50 transition-colors">
                      <FileText className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                      <div className="text-[10px] text-gray-400">
                        {identityType === 'enterprise' ? '点击上传营业执照' : '点击上传身份证正反面'}
                      </div>
                    </div>
                  </div>
                )}

                {/* Action row */}
                <div className="mt-3 flex items-center justify-end space-x-2">
                  {step.key === 'deposit' && step.status !== 'approved' && (
                    <span className="text-[10px] text-gray-300 mr-auto">可退还</span>
                  )}
                  {step.status === 'approved' ? (
                    <span className="text-[11px] text-[#1D9E75] font-medium">已完成 ✓</span>
                  ) : step.status === 'pending' ? (
                    <span className="text-[11px] text-[#BA7517]">审核中，请等待...</span>
                  ) : (
                    <button 
                      className={cn(
                        "px-5 py-2 rounded-lg text-xs font-medium",
                        step.status === 'rejected' 
                          ? "bg-red-500 text-white" 
                          : "bg-gradient-to-r from-[#7F77DD] to-[#D4537E] text-white"
                      )}
                      onClick={() => navigate(step.path)}
                    >
                      {step.status === 'rejected' ? '修改后重新提交' : step.action}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Certification;

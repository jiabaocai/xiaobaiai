import React, { createContext, useContext, useState } from 'react';
import { UserRole, User } from '../types';

export type PersonaId = 
  | 'unlogin'              // 未登录
  | 'requester-free'       // 小白（有免费次数）
  | 'requester-nofree'     // 小白（无免费次数）
  | 'requester-member'     // 小白VIP（会员）
  | 'tech-none'            // 技术人员（未提交任何认证）
  | 'tech-pending'         // 技术人员（待审核）
  | 'tech-rejected'        // 技术人员（审核未通过）
  | 'tech-ok'              // 技术人员（已认证，可接单）
  | 'tech-nodeposit'       // 技术人员（资料通过，未缴保证金）
  | 'tech-member';         // 技术人员VIP（全部通过+会员）

export type CertStatus = 'none' | 'pending' | 'approved' | 'rejected';
export type IdentityType = 'personal' | 'enterprise';

export interface PersonaConfig {
  id: PersonaId;
  label: string;
  role: UserRole;
  userName: string;
  phone: string;
  avatar: string;
  isMember: boolean;
  memberLevel: 'free' | 'opc' | 'opc-pro';
  freePublishCount: number;
  identityType: IdentityType;      // 个人/企业
  identityStatus: CertStatus;      // 身份认证状态
  profileStatus: CertStatus;       // 资料认证状态
  worksStatus: CertStatus;         // 作品认证状态
  depositStatus: 'none' | 'pending' | 'paid';  // 保证金状态
  rejectReason?: string;           // 审核失败原因
  completedOrders: number;
  earnings: string;
  responseRate: number;
  rating: number;
  applyAs: UserRole; // 以什么身份展示页面
}

interface AuthContextType {
  role: UserRole;
  user: User | null;
  isMember: boolean;
  persona: PersonaConfig;
  personas: PersonaConfig[];
  setRole: (role: UserRole) => void;
  login: (phone: string) => void;
  logout: () => void;
  setMember: (isMember: boolean) => void;
  switchPersona: (id: PersonaId) => void;
}

// 所有可用的角色状态配置
const ALL_PERSONAS: PersonaConfig[] = [
  {
    id: 'unlogin',
    label: '未登录',
    role: 'visitor',
    userName: '游客',
    phone: '',
    avatar: '',
    isMember: false,
    memberLevel: 'free',
    freePublishCount: 0,
    identityType: 'personal',
    identityStatus: 'none',
    profileStatus: 'none',
    worksStatus: 'none',
    depositStatus: 'none',
    completedOrders: 0,
    earnings: '0',
    responseRate: 0,
    rating: 0,
    applyAs: 'visitor',
  },
  {
    id: 'requester-free',
    label: '小白（有免费次数）',
    role: 'requester',
    userName: '李小白',
    phone: '13800000000',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li',
    isMember: false,
    memberLevel: 'free',
    freePublishCount: 1,
    profileStatus: 'none',
    worksStatus: 'none',
    depositStatus: 'none',
    completedOrders: 3,
    earnings: '0',
    responseRate: 0,
    rating: 0,
    applyAs: 'requester',
  },
  {
    id: 'requester-nofree',
    label: '小白（无免费次数）',
    role: 'requester',
    userName: '李小白',
    phone: '13800000002',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li',
    isMember: false,
    memberLevel: 'free',
    freePublishCount: 0,
    identityType: 'personal',
    identityStatus: 'none',
    profileStatus: 'none',
    worksStatus: 'none',
    depositStatus: 'none',
    completedOrders: 5,
    earnings: '0',
    responseRate: 0,
    rating: 0,
    applyAs: 'requester',
  },
  {
    id: 'requester-member',
    label: '小白VIP（会员）',
    role: 'requester',
    userName: '李小白',
    phone: '13800000001',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li',
    isMember: true,
    memberLevel: 'opc',
    freePublishCount: 999,
    profileStatus: 'none',
    worksStatus: 'none',
    depositStatus: 'none',
    completedOrders: 12,
    earnings: '0',
    responseRate: 0,
    rating: 0,
    applyAs: 'requester',
  },
  {
    id: 'tech-none',
    label: '技术人员（未认证）',
    role: 'technician',
    userName: '张明',
    phone: '13900000000',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ZhangMing',
    isMember: false,
    memberLevel: 'free',
    freePublishCount: 0,
    identityType: 'personal',
    identityStatus: 'none',
    profileStatus: 'none',
    worksStatus: 'none',
    depositStatus: 'none',
    completedOrders: 0,
    earnings: '0',
    responseRate: 0,
    rating: 0,
    applyAs: 'technician',
  },
  {
    id: 'tech-pending',
    label: '技术人员（待审核）',
    role: 'technician',
    userName: '张明',
    phone: '13900000001',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ZhangMing',
    isMember: false,
    memberLevel: 'free',
    freePublishCount: 0,
    profileStatus: 'pending',
    worksStatus: 'pending',
    depositStatus: 'none',
    completedOrders: 0,
    earnings: '0',
    responseRate: 0,
    rating: 0,
    applyAs: 'technician',
  },
  {
    id: 'tech-rejected',
    label: '技术人员（审核未通过）',
    role: 'technician',
    userName: '张明',
    phone: '13900000002',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ZhangMing',
    isMember: false,
    memberLevel: 'free',
    freePublishCount: 0,
    profileStatus: 'rejected',
    worksStatus: 'approved',
    depositStatus: 'none',
    completedOrders: 0,
    earnings: '0',
    responseRate: 0,
    rating: 0,
    applyAs: 'technician',
    rejectReason: '个人简介过于简单，请补充详细的技术栈和经验描述',
  },
  {
    id: 'tech-ok',
    label: '技术人员（已认证可接单）',
    role: 'technician',
    userName: '张明',
    phone: '13900000003',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ZhangMing',
    isMember: false,
    memberLevel: 'free',
    freePublishCount: 0,
    profileStatus: 'approved',
    worksStatus: 'approved',
    depositStatus: 'paid',
    completedOrders: 12,
    earnings: '24.5k',
    responseRate: 98,
    rating: 4.9,
    applyAs: 'technician',
  },
  {
    id: 'tech-nodeposit',
    label: '技术人员（差保证金）',
    role: 'technician',
    userName: '张明',
    phone: '13900000004',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ZhangMing',
    isMember: false,
    memberLevel: 'free',
    freePublishCount: 0,
    profileStatus: 'approved',
    worksStatus: 'approved',
    depositStatus: 'none',
    completedOrders: 8,
    earnings: '12k',
    responseRate: 90,
    rating: 4.7,
    applyAs: 'technician',
  },
  {
    id: 'tech-member',
    label: '技术人员VIP（全部通过）',
    role: 'technician',
    userName: '张明',
    phone: '13900000005',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ZhangMing',
    isMember: true,
    memberLevel: 'opc',
    freePublishCount: 0,
    profileStatus: 'approved',
    worksStatus: 'approved',
    depositStatus: 'paid',
    completedOrders: 25,
    earnings: '58k',
    responseRate: 99,
    rating: 5.0,
    applyAs: 'technician',
  },
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persona, setPersona] = useState<PersonaConfig>(ALL_PERSONAS[0]); // 默认未登录

  const user: User | null = persona.id === 'unlogin' ? null : {
    id: persona.id,
    name: persona.userName,
    phone: persona.phone,
    role: persona.applyAs,
    avatar: persona.avatar,
  };

  const role = persona.role;
  const isMember = persona.isMember;

  const setRole = (newRole: UserRole) => {
    const target = ALL_PERSONAS.find(p => p.role === newRole && p.id !== 'unlogin');
    if (target) setPersona(target);
  };

  const login = (phone: string) => {
    // Map phone to persona for backward compatibility
    const target = ALL_PERSONAS.find(p => p.phone === phone) || ALL_PERSONAS[1];
    setPersona(target);
  };

  const logout = () => {
    setPersona(ALL_PERSONAS[0]); // 回到未登录
  };

  const setMember = (member: boolean) => {
    // Toggle current persona's membership
    if (persona.id === 'unlogin') return;
    const targetId = member
      ? (persona.role === 'requester' ? 'requester-member' as PersonaId : 'tech-member' as PersonaId)
      : (persona.role === 'requester' ? 'requester-free' as PersonaId : 'tech-certified' as PersonaId);
    const target = ALL_PERSONAS.find(p => p.id === targetId);
    if (target) setPersona(target);
  };

  const switchPersona = (id: PersonaId) => {
    const target = ALL_PERSONAS.find(p => p.id === id);
    if (target) setPersona(target);
  };

  return (
    <AuthContext.Provider value={{ 
      role, user, isMember, persona, personas: ALL_PERSONAS,
      setRole, login, logout, setMember, switchPersona 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

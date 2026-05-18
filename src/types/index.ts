export type UserRole = 'visitor' | 'requester' | 'technician';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  avatar: string;
}

export interface Demand {
  id: string;
  title: string;
  description: string;
  budget: string;
  time: string;
  status: 'pending' | 'ongoing' | 'completed' | 'cancelled';
  tags: string[];
  /** 发布渠道：system=系统派单（平台主动推送技术方），public=公开广场 */
  dispatchType: 'system' | 'public';
  /** 发布时间，用于判断是否超时未接单 */
  createdAt: Date;
  /** 申请人数（公开广场才有，系统派单为0） */
  applicants?: number;
}

export interface Expert {
  id: string;
  name: string;
  avatar: string;
  title: string;
  skills: string[];
  cases: number;
  rating: number;
  intro: string;
}

export interface Case {
  id: string;
  title: string;
  description: string;
  industry: string;
}

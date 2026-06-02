export type Role = 'admin' | 'manager' | 'member';
export type Status = 'pending' | 'active' | 'rejected';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: Role;
  status: Status;
}

export interface BazarItem {
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Bazar {
  id: string;
  date: string;
  items: BazarItem[];
  totalExpense: number;
  receiptFile?: string;
  createdBy: string;
}

export interface Meals {
  id: string;
  date: string;
  dayMealCount: number;
  nightMealCount: number;
  totalMeals: number;
  createdBy: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  type: string;
  message: string;
  status: string;
}

export interface GroupChat {
  id: string;
  senderId: string;
  message: string;
  createdAt: string;
}

export interface AuditLog {
  userId: string;
  action: string;
  module: string;
  oldValue: unknown;
  newValue: unknown;
  timestamp: string;
}

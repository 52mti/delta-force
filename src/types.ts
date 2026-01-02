
export type Role = 'CLIENT' | 'OPERATOR';

export enum OrderStatus {
  PENDING = '待接单',
  ACCEPTED = '已接单',
  DEPLOYING = '部署中',
  EXTRACTED = '已撤离',
  FAILED = '任务失败'
}

export interface Operator {
  id: string;
  name: string;
  avatar: string;
  kd: string;
  winRate: string;
  level: number;
  type: '狙击手' | '突击手' | '后勤兵';
  status: 'online' | 'offline' | 'busy';
}

export interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  tag: string;
  description: string;
}

export interface Order {
  id: string;
  productTitle: string;
  status: OrderStatus;
  price: number;
  operatorName?: string;
  createdAt: string;
  customerId: string;
}

export interface Task {
  id: string;
  type: string;
  map: string;
  reward: number;
  customerId: string;
  customerGameId: string;
  status: 'available' | 'ongoing';
}

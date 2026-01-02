
import React from 'react';
import { Shield, Swords, Zap, Users, MessageSquare, ClipboardList, User } from 'lucide-react';
import { Operator, Product, OrderStatus, Task } from './types';

export const COLORS = {
  bg: '#020617',
  primary: '#84cc16',
  secondary: '#1e293b',
  accent: '#f8fafc',
};

export const MOCK_OPERATORS: Operator[] = [
  { id: '1', name: 'Ghost_Zero', avatar: 'https://picsum.photos/seed/ghost/200', kd: '12.5', winRate: '92%', level: 55, type: '狙击手', status: 'online' },
  { id: '2', name: 'Shadow_Viper', avatar: 'https://picsum.photos/seed/viper/200', kd: '8.2', winRate: '88%', level: 48, type: '突击手', status: 'online' },
  { id: '3', name: 'Tank_Buster', avatar: 'https://picsum.photos/seed/tank/200', kd: '6.9', winRate: '85%', level: 52, type: '突击手', status: 'busy' },
  { id: '4', name: 'Medic_Jane', avatar: 'https://picsum.photos/seed/jane/200', kd: '4.2', winRate: '95%', level: 50, type: '后勤兵', status: 'offline' },
];

export const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', title: '指定大红/哈弗比', price: 198, image: 'https://picsum.photos/seed/red/400/300', tag: '高价值', description: '承诺本局必出或补单。' },
  { id: 'p2', title: '全地图资源清扫', price: 288, image: 'https://picsum.photos/seed/clear/400/300', tag: '爆款', description: '哈弗比/长弓溪谷全图清扫。' },
  { id: 'p3', title: '主线任务代跑', price: 99, image: 'https://picsum.photos/seed/mission/400/300', tag: '新手必看', description: '快速提升等级解锁配件。' },
  { id: 'p4', title: '曼德尔砖护航', price: 450, image: 'https://picsum.photos/seed/brick/400/300', tag: '尊享', description: '顶级装备带入，必保撤离。' },
];

export const MOCK_TASKS: Task[] = [
  { id: 't1', type: '护航-包撤', map: '长弓溪谷', reward: 50, customerId: 'C001', customerGameId: 'AlphaUser#123', status: 'available' },
  { id: 't2', type: '极速摸金', map: '哈弗比', reward: 35, customerId: 'C002', customerGameId: 'RichPlayer_9', status: 'available' },
  { id: 't3', type: '曼德尔砖', map: '巴空迪', reward: 120, customerId: 'C003', customerGameId: 'BossMan', status: 'available' },
];

export const NAV_ITEMS = [
  { label: '首页', icon: <Zap size={24} />, path: '/' },
  { label: '打手', icon: <Users size={24} />, path: '/operators' },
  { label: '客服', icon: <MessageSquare size={24} />, path: '/service' },
  { label: '订单', icon: <ClipboardList size={24} />, path: '/orders' },
  { label: '我的', icon: <User size={24} />, path: '/profile' },
];

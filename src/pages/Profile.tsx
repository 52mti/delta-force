
import React from 'react';
import { Role } from '../types';
import { Settings, LogOut, Wallet, ShieldCheck, Gift, Trophy, RefreshCw } from 'lucide-react';

interface ProfileProps {
  role: Role;
  onRoleChange: (role: Role) => void;
}

const Profile: React.FC<ProfileProps> = ({ role, onRoleChange }) => {
  return (
    <div className="p-4 pt-12 bg-[#020617] min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="italic-bold text-3xl uppercase tracking-tighter text-slate-100">个人中心</h1>
        <button className="p-2 bg-[#1e293b] rounded-full text-slate-400">
          <Settings size={20} />
        </button>
      </div>

      {/* User Info Card */}
      <div className="bg-gradient-to-br from-[#1e293b] to-[#020617] p-6 rounded-[2rem] border border-white/5 mb-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
          <Trophy size={120} className="text-[#84cc16]" />
        </div>
        
        <div className="flex items-center gap-4 mb-6 relative z-10">
          <div className="w-20 h-20 rounded-3xl bg-[#84cc16] p-1">
            <img src="https://picsum.photos/seed/currentuser/200" className="w-full h-full rounded-[1.4rem] object-cover" alt="User" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-100 uppercase">Delta_Commander</h2>
            <div className="flex gap-2 mt-1">
              <span className="bg-[#84cc16] text-[#020617] text-[9px] font-black px-2 py-0.5 rounded-full uppercase">VIP 3</span>
              <span className="bg-white/10 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase">注册 128天</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 relative z-10">
          <div className="bg-[#020617]/50 rounded-2xl p-3 text-center border border-white/5">
            <p className="text-[8px] text-slate-500 font-black uppercase">账户余额</p>
            <p className="text-lg font-black text-[#84cc16] mt-0.5">¥1280</p>
          </div>
          <div className="bg-[#020617]/50 rounded-2xl p-3 text-center border border-white/5">
            <p className="text-[8px] text-slate-500 font-black uppercase">累计消费</p>
            <p className="text-lg font-black text-slate-200 mt-0.5">¥5200</p>
          </div>
          <div className="bg-[#020617]/50 rounded-2xl p-3 text-center border border-white/5">
            <p className="text-[8px] text-slate-500 font-black uppercase">战绩点数</p>
            <p className="text-lg font-black text-blue-400 mt-0.5">850</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <button className="bg-[#1e293b]/40 p-4 rounded-3xl border border-white/5 flex items-center gap-3">
          <div className="bg-orange-500/10 p-2 rounded-xl text-orange-500">
            <Wallet size={20} />
          </div>
          <span className="text-xs font-black uppercase">充值中心</span>
        </button>
        <button className="bg-[#1e293b]/40 p-4 rounded-3xl border border-white/5 flex items-center gap-3">
          <div className="bg-blue-500/10 p-2 rounded-xl text-blue-500">
            <Gift size={20} />
          </div>
          <span className="text-xs font-black uppercase">我的礼券</span>
        </button>
      </div>

      {/* Identity Switch */}
      <div className="mb-8">
        <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest px-2 mb-3">开发者测试 / 身份切换</p>
        <button 
          onClick={() => onRoleChange(role === 'CLIENT' ? 'OPERATOR' : 'CLIENT')}
          className="w-full bg-[#84cc16]/10 border border-[#84cc16]/30 p-4 rounded-3xl flex items-center justify-between group active:scale-[0.98] transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="bg-[#84cc16] p-2 rounded-xl text-[#020617]">
              <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
            </div>
            <div className="text-left">
              <p className="text-sm font-black text-[#84cc16] uppercase">切换为{role === 'CLIENT' ? '打手' : '客户'}模式</p>
              <p className="text-[10px] text-slate-500 font-bold">当前身份: {role}</p>
            </div>
          </div>
          <div className="w-10 h-6 bg-slate-800 rounded-full relative flex items-center px-1">
            <div className={`w-4 h-4 rounded-full bg-[#84cc16] transition-all duration-300 ${role === 'OPERATOR' ? 'ml-4' : 'ml-0'}`} />
          </div>
        </button>
      </div>

      <button className="w-full flex items-center justify-center gap-2 text-red-500/80 font-black uppercase text-sm py-4 border border-red-500/10 rounded-2xl">
        <LogOut size={18} />
        登出账号
      </button>
    </div>
  );
};

export default Profile;

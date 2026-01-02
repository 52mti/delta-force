
import React, { useState, useEffect } from 'react';
import { MOCK_OPERATORS } from '../constants';
import { Filter, Search, Award, Star, Activity } from 'lucide-react';
import { Operator } from '../types';

const OperatorList: React.FC = () => {
  const [filter, setFilter] = useState('ALL');
  const [operators, setOperators] = useState<Operator[]>(MOCK_OPERATORS);
  const [lastUpdatedId, setLastUpdatedId] = useState<string | null>(null);

  // Simulate real-time status updates
  useEffect(() => {
    const interval = setInterval(() => {
      setOperators((prevOps) => {
        const newOps = [...prevOps];
        // Pick a random operator to update
        const randomIndex = Math.floor(Math.random() * newOps.length);
        const statuses: Array<'online' | 'offline' | 'busy'> = ['online', 'offline', 'busy'];
        const currentStatus = newOps[randomIndex].status;
        
        // Ensure the status actually changes for visibility
        let nextStatus = statuses[Math.floor(Math.random() * statuses.length)];
        while (nextStatus === currentStatus) {
          nextStatus = statuses[Math.floor(Math.random() * statuses.length)];
        }

        newOps[randomIndex] = {
          ...newOps[randomIndex],
          status: nextStatus,
        };
        
        setLastUpdatedId(newOps[randomIndex].id);
        // Clear highlight after a short duration
        setTimeout(() => setLastUpdatedId(null), 2000);
        
        return newOps;
      });
    }, 4000); // Update every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const filtered = filter === 'ALL' 
    ? operators 
    : operators.filter(op => op.type === filter);

  return (
    <div className="p-4 pt-8 min-h-screen bg-[#020617]">
      <header className="mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="italic-bold text-3xl uppercase tracking-tighter text-slate-100 flex items-center gap-3">
              <Award className="text-[#84cc16]" size={32} />
              精英干员
            </h1>
            <p className="text-slate-500 text-xs mt-1 uppercase font-bold tracking-widest">Operator Database / Tier S</p>
          </div>
          <div className="flex items-center gap-2 bg-[#1e293b] px-3 py-1.5 rounded-full border border-white/5">
            <Activity size={14} className="text-[#84cc16] animate-pulse" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">实时监测中</span>
          </div>
        </div>
      </header>

      {/* Search & Filter */}
      <div className="space-y-4 mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="搜寻干员代号..." 
            className="w-full bg-[#1e293b] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-[#84cc16]/50"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['ALL', '狙击手', '突击手', '后勤兵'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-1.5 rounded-full text-xs font-black whitespace-nowrap transition-all ${
                filter === type 
                  ? 'bg-[#84cc16] text-[#020617]' 
                  : 'bg-[#1e293b] text-slate-400'
              }`}
            >
              {type === 'ALL' ? '全部分类' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Operator Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filtered.map((op) => (
          <div 
            key={op.id} 
            className={`bg-[#1e293b]/40 border rounded-3xl p-4 flex items-center gap-4 group transition-all duration-700 ${
              lastUpdatedId === op.id ? 'border-[#84cc16]/60 bg-[#1e293b]/60 scale-[1.02]' : 'border-white/5'
            } hover:border-[#84cc16]/30`}
          >
            <div className="relative">
              <img src={op.avatar} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-white/5" alt={op.name} />
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-4 border-[#1e293b] transition-colors duration-500 ${
                op.status === 'online' ? 'bg-[#84cc16] shadow-[0_0_8px_#84cc16]' : op.status === 'busy' ? 'bg-orange-500 shadow-[0_0_8px_#f97316]' : 'bg-slate-600'
              }`} />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-black text-slate-100 text-lg uppercase">{op.name}</h4>
                <div className="flex items-center gap-1">
                  <Star size={12} className="text-[#84cc16] fill-current" />
                  <span className="text-[10px] font-black text-slate-300">RANK {op.level}</span>
                </div>
              </div>
              
              <div className="flex gap-4 mt-2">
                <div className="flex flex-col">
                  <span className="text-[8px] text-slate-500 uppercase font-black">KD Ratio</span>
                  <span className="text-xs font-black text-[#84cc16]">{op.kd}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[8px] text-slate-500 uppercase font-black">Win Rate</span>
                  <span className="text-xs font-black text-[#84cc16]">{op.winRate}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[8px] text-slate-500 uppercase font-black">Status</span>
                  <span className={`text-[10px] font-black uppercase transition-colors duration-500 ${
                    op.status === 'online' ? 'text-[#84cc16]' : op.status === 'busy' ? 'text-orange-500' : 'text-slate-500'
                  }`}>
                    {op.status === 'online' ? '空闲中' : op.status === 'busy' ? '任务中' : '离线'}
                  </span>
                </div>
              </div>
            </div>
            
            <button 
              disabled={op.status !== 'online'}
              className={`px-3 py-1.5 rounded-xl font-black text-[10px] uppercase transition-all ${
                op.status === 'online' 
                  ? 'bg-slate-100 text-[#020617] active:scale-95 hover:bg-[#84cc16]' 
                  : 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-50'
              }`}
            >
              约他
            </button>
          </div>
        ))}
      </div>
      
      {/* Legend */}
      <div className="mt-8 flex justify-center gap-6 pb-10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#84cc16]" />
          <span className="text-[9px] font-black text-slate-500 uppercase">在线</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500" />
          <span className="text-[9px] font-black text-slate-500 uppercase">繁忙</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-slate-600" />
          <span className="text-[9px] font-black text-slate-500 uppercase">离线</span>
        </div>
      </div>
    </div>
  );
};

export default OperatorList;

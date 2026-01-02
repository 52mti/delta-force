
import React, { useState, useEffect } from 'react';
import { MOCK_TASKS } from '../constants';
import { Power, Terminal, Map, DollarSign, UserCheck, Phone, Copy, CheckCircle, Upload } from 'lucide-react';

const WorkerDashboard: React.FC = () => {
  const [isOnDuty, setIsOnDuty] = useState(false);
  const [activeTab, setActiveTab] = useState<'LOBBY' | 'ONGOING'>('LOBBY');
  const [grabbingId, setGrabbingId] = useState<string | null>(null);

  const handleGrab = (id: string) => {
    setGrabbingId(id);
    setTimeout(() => {
      setGrabbingId(null);
      setActiveTab('ONGOING');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#020617] animate-in slide-in-from-bottom-10 duration-500 pb-20">
      {/* Worker Header */}
      <header className="bg-[#1e293b] p-6 rounded-b-[2.5rem] border-b border-[#84cc16]/20 relative">
        <div className="flex justify-between items-center mb-6">
          <h1 className="italic-bold text-3xl uppercase tracking-tighter text-slate-100 flex items-center gap-2">
            <Terminal className="text-[#84cc16]" size={28} />
            任务终端
          </h1>
          <button 
            onClick={() => setIsOnDuty(!isOnDuty)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-black text-xs uppercase transition-all duration-500 ${
              isOnDuty ? 'bg-[#84cc16] text-[#020617] shadow-[0_0_15px_rgba(132,204,22,0.4)]' : 'bg-slate-800 text-slate-500'
            }`}
          >
            <Power size={14} />
            {isOnDuty ? '工作中' : '已离线'}
          </button>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-[#020617]/40 rounded-2xl p-3 flex-1 border border-white/5">
            <p className="text-[8px] text-slate-500 font-black uppercase">今日收益</p>
            <p className="text-xl font-black text-[#84cc16]">¥245.00</p>
          </div>
          <div className="bg-[#020617]/40 rounded-2xl p-3 flex-1 border border-white/5">
            <p className="text-[8px] text-slate-500 font-black uppercase">完成单数</p>
            <p className="text-xl font-black text-slate-200">6</p>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex p-4 gap-4">
        <button 
          onClick={() => setActiveTab('LOBBY')}
          className={`flex-1 py-3 rounded-2xl font-black text-xs uppercase transition-all ${
            activeTab === 'LOBBY' ? 'bg-[#84cc16] text-[#020617]' : 'bg-[#1e293b] text-slate-400'
          }`}
        >
          任务大厅
        </button>
        <button 
          onClick={() => setActiveTab('ONGOING')}
          className={`flex-1 py-3 rounded-2xl font-black text-xs uppercase transition-all ${
            activeTab === 'ONGOING' ? 'bg-[#84cc16] text-[#020617]' : 'bg-[#1e293b] text-slate-400'
          }`}
        >
          进行中任务
        </button>
      </div>

      <main className="p-4">
        {!isOnDuty && activeTab === 'LOBBY' ? (
          <div className="py-20 text-center">
            <div className="bg-slate-800/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-600">
              <Power size={40} />
            </div>
            <h3 className="text-lg font-black text-slate-400">当前处于离线状态</h3>
            <p className="text-xs text-slate-600 mt-2">开启工作模式后即可接收系统派单</p>
          </div>
        ) : activeTab === 'LOBBY' ? (
          <div className="space-y-4">
            {MOCK_TASKS.map((task) => (
              <div key={task.id} className="bg-[#1e293b]/40 border border-white/5 rounded-3xl p-5 relative overflow-hidden group">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#84cc16]/10 p-2 rounded-xl text-[#84cc16]">
                      <Map size={18} />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-200 uppercase leading-none">{task.map}</h4>
                      <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase">{task.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-black uppercase">任务奖励</p>
                    <p className="text-xl font-black text-[#84cc16]">¥{task.reward}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleGrab(task.id)}
                  disabled={grabbingId === task.id}
                  className="w-full bg-slate-100 text-[#020617] py-3 rounded-2xl font-black uppercase text-xs active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  {grabbingId === task.id ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#020617] border-t-transparent rounded-full animate-spin" />
                      抢单中...
                    </>
                  ) : (
                    <>
                      <UserCheck size={16} />
                      立即抢单
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        ) : (
          /* Ongoing Tasks View */
          <div className="space-y-6">
            <div className="bg-[#1e293b]/40 border-2 border-[#84cc16]/30 rounded-3xl p-6 relative">
              <div className="absolute top-0 right-0 px-4 py-1 bg-[#84cc16] text-[#020617] text-[10px] font-black uppercase rounded-bl-2xl">
                任务进行中
              </div>
              
              <div className="mb-6">
                <p className="text-[10px] text-slate-500 font-black uppercase mb-1">目标任务</p>
                <h3 className="text-2xl font-black text-slate-100 uppercase">护航-长弓溪谷-包撤</h3>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-3 bg-[#020617]/50 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <Terminal size={16} className="text-slate-500" />
                    <div>
                      <p className="text-[8px] text-slate-500 font-black uppercase">老板游戏 ID</p>
                      <p className="text-sm font-black text-slate-200">AlphaUser#123</p>
                    </div>
                  </div>
                  <button className="text-[#84cc16] p-2 hover:bg-[#84cc16]/10 rounded-lg">
                    <Copy size={16} />
                  </button>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-blue-500/10 border border-blue-500/30 py-3 rounded-2xl flex items-center justify-center gap-2 text-blue-400 font-black text-[10px] uppercase">
                    <Phone size={14} />
                    联系老板
                  </button>
                  <button className="flex-1 bg-[#84cc16]/10 border border-[#84cc16]/30 py-3 rounded-2xl flex items-center justify-center gap-2 text-[#84cc16] font-black text-[10px] uppercase">
                    <Upload size={14} />
                    上传截图
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-[#84cc16] text-[#020617] py-4 rounded-2xl font-black uppercase text-sm flex items-center justify-center gap-2 shadow-[0_10px_20px_rgba(132,204,22,0.2)]">
                  <CheckCircle size={20} />
                  确认撤离成功
                </button>
                <button className="w-full bg-red-500/10 border border-red-500/20 text-red-500 py-3 rounded-2xl font-black uppercase text-xs">
                  申报任务失败
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default WorkerDashboard;

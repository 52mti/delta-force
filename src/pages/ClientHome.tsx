
import React from 'react';
/* Added Zap to the import list to fix the "Cannot find name 'Zap'" error */
import { Shield, Swords, Users, TrendingUp, ChevronRight, Play, Zap } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';

const ClientHome: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Slider Area */}
      <section className="relative h-64 overflow-hidden">
        <img 
          src="https://picsum.photos/seed/delta-military/1200/600" 
          alt="Season Highlight" 
          className="w-full h-full object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6">
          <h2 className="italic-bold text-3xl text-white tracking-tighter">
            S2赛季: <span className="text-[#84cc16]">暗影入侵</span>
          </h2>
          <p className="text-slate-300 text-sm font-medium">俱乐部首单立减 ¥50 · 顶级干员待命</p>
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 py-6 grid grid-cols-3 gap-3">
        {[
          { icon: <Swords className="text-[#84cc16]" />, label: '跑刀摸金', sub: '极速/低成本' },
          { icon: <Shield className="text-[#84cc16]" />, label: '满配护航', sub: '保证撤离' },
          { icon: <Users className="text-[#84cc16]" />, label: '战术陪玩', sub: '语音/指导' },
        ].map((item, idx) => (
          <div key={idx} className="bg-[#1e293b]/50 border border-white/5 rounded-xl p-3 flex flex-col items-center text-center hover:bg-[#1e293b] transition-colors">
            <div className="bg-[#020617] p-3 rounded-full mb-2">
              {item.icon}
            </div>
            <span className="text-xs font-bold whitespace-nowrap">{item.label}</span>
            <span className="text-[10px] text-slate-500">{item.sub}</span>
          </div>
        ))}
      </section>

      {/* Video Highlight Section */}
      <section className="px-4 mb-8">
        <div className="flex items-center justify-between mb-3">
          <h3 className="italic-bold text-lg text-slate-200 uppercase tracking-widest flex items-center gap-2">
            <TrendingUp size={18} className="text-[#84cc16]" />
            作战剪辑
          </h3>
          <button className="text-[10px] text-slate-400 font-bold flex items-center">
            查看更多 <ChevronRight size={14} />
          </button>
        </div>
        <div className="relative rounded-2xl overflow-hidden aspect-video border border-white/10 group cursor-pointer">
          <img src="https://picsum.photos/seed/tactical-action/800/450" className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-700" alt="Highlight" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-[#84cc16]/90 p-4 rounded-full shadow-[0_0_20px_rgba(132,204,22,0.4)]">
              <Play className="text-[#020617] fill-current" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white text-sm font-bold truncate">长弓溪谷：老板喜提“大红”瞬间</p>
            <div className="flex gap-2 mt-1">
              <span className="bg-[#1e293b]/80 text-[#84cc16] text-[8px] px-1.5 py-0.5 rounded font-black uppercase">曼德尔砖已回收</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Waterfall */}
      <section className="px-4 pb-12">
        <div className="flex gap-4 border-b border-white/5 mb-6">
          <button className="pb-2 border-b-2 border-[#84cc16] text-[#84cc16] font-black text-sm uppercase">爆款推荐</button>
          <button className="pb-2 text-slate-500 font-bold text-sm uppercase">地图清扫</button>
          <button className="pb-2 text-slate-500 font-bold text-sm uppercase">主线代跑</button>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {MOCK_PRODUCTS.map((prod) => (
            <div key={prod.id} className="bg-[#1e293b]/30 rounded-2xl overflow-hidden border border-white/5 flex flex-col group active:scale-95 transition-all">
              <div className="relative h-32 overflow-hidden">
                <img src={prod.image} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500" alt={prod.title} />
                <span className="absolute top-2 left-2 bg-[#84cc16] text-[#020617] text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                  {prod.tag}
                </span>
              </div>
              <div className="p-3 flex-1 flex flex-col">
                <h4 className="font-bold text-sm text-slate-200 line-clamp-1">{prod.title}</h4>
                <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">{prod.description}</p>
                <div className="mt-auto pt-3 flex items-center justify-between">
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-[10px] text-[#84cc16] font-bold">¥</span>
                    <span className="text-lg text-[#84cc16] italic-bold leading-none">{prod.price}</span>
                  </div>
                  <button className="bg-slate-100 text-[#020617] p-1.5 rounded-lg">
                    <Zap size={14} className="fill-current" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ClientHome;

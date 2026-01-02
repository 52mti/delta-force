
import React from 'react';
import { Role, OrderStatus } from '../types';
import { Clock, CheckCircle2, Package, MapPin, ExternalLink } from 'lucide-react';

interface OrderListProps {
  role: Role;
}

const OrderList: React.FC<OrderListProps> = ({ role }) => {
  // Mock active orders
  const orders = [
    { id: 'ORD-202401', product: '曼德尔砖护航', status: OrderStatus.DEPLOYING, price: 450, time: '2024-03-20 14:30', op: 'Ghost_Zero', map: '巴空迪' },
    { id: 'ORD-202402', product: '极速摸金', status: OrderStatus.EXTRACTED, price: 99, time: '2024-03-19 18:22', op: 'Shadow_Viper', map: '长弓溪谷' },
  ];

  return (
    <div className="p-4 pt-8 bg-[#020617] min-h-screen">
      <h1 className="italic-bold text-3xl uppercase tracking-tighter text-slate-100 mb-6">
        {role === 'CLIENT' ? '我的订单' : '任务清单'}
      </h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-[#1e293b]/40 border border-white/5 rounded-3xl p-5 overflow-hidden relative">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{order.id}</span>
                <h3 className="text-lg font-black text-slate-100 mt-1">{order.product}</h3>
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                order.status === OrderStatus.EXTRACTED 
                  ? 'bg-[#84cc16]/20 text-[#84cc16]' 
                  : 'bg-blue-500/20 text-blue-400'
              }`}>
                {order.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin size={14} />
                <span className="text-xs font-bold">{order.map}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Clock size={14} />
                <span className="text-xs font-bold">{order.time}</span>
              </div>
            </div>

            {/* Stepper */}
            <div className="flex items-center justify-between mb-6 px-2">
              {[OrderStatus.ACCEPTED, OrderStatus.DEPLOYING, OrderStatus.EXTRACTED].map((step, idx) => {
                const isCompleted = order.status === OrderStatus.EXTRACTED || (order.status === OrderStatus.DEPLOYING && idx <= 1) || idx === 0;
                return (
                  <React.Fragment key={step}>
                    <div className="flex flex-col items-center gap-1 z-10">
                      <div className={`w-3 h-3 rounded-full ${isCompleted ? 'bg-[#84cc16] shadow-[0_0_8px_#84cc16]' : 'bg-slate-700'}`} />
                      <span className={`text-[8px] font-bold ${isCompleted ? 'text-slate-300' : 'text-slate-600'}`}>{step}</span>
                    </div>
                    {idx < 2 && (
                      <div className={`flex-1 h-0.5 -mt-3 ${isCompleted && (order.status === OrderStatus.EXTRACTED || idx === 0) ? 'bg-[#84cc16]' : 'bg-slate-800'}`} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
                  <img src={`https://picsum.photos/seed/${order.op}/50`} className="w-full h-full rounded-lg object-cover" alt="OP" />
                </div>
                <div>
                  <p className="text-[8px] text-slate-500 font-black uppercase leading-none">执行干员</p>
                  <p className="text-xs font-black text-slate-300">{order.op}</p>
                </div>
              </div>
              <button className="flex items-center gap-1 text-[#84cc16] text-[10px] font-black uppercase">
                查看详情 <ExternalLink size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderList;

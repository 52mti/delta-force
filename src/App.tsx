
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Role } from './types';
import Navbar from './components/Navbar';
import ClientHome from './pages/ClientHome';
import OperatorList from './pages/OperatorList';
import OrderList from './pages/OrderList';
import Profile from './pages/Profile';
import WorkerDashboard from './pages/WorkerDashboard';

const App: React.FC = () => {
  const [role, setRole] = useState<Role>('CLIENT');

  // Simple global state for identity switching in the demo
  const switchRole = (newRole: Role) => {
    setRole(newRole);
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-[#020617] text-slate-100 pb-24">
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={role === 'CLIENT' ? <ClientHome /> : <Navigate to="/worker" />} />
          <Route path="/operators" element={<OperatorList />} />
          <Route path="/orders" element={<OrderList role={role} />} />
          <Route path="/profile" element={<Profile role={role} onRoleChange={switchRole} />} />
          
          {/* Operator Exclusive */}
          <Route path="/worker" element={role === 'OPERATOR' ? <WorkerDashboard /> : <Navigate to="/" />} />
          
          {/* Fallback */}
          <Route path="/service" element={
            <div className="p-8 text-center mt-20">
              <h2 className="text-2xl italic-bold text-[#84cc16]">联系客服</h2>
              <p className="mt-4 text-slate-400">正在为您呼叫私人战术顾问...</p>
              <div className="mt-8 bg-[#1e293b] p-6 rounded-xl inline-block border border-[#84cc16]/30">
                <p className="text-lg">WeChat: DeltaService_PRO</p>
                <p className="text-sm text-slate-500 mt-2">工作时间: 09:00 - 02:00</p>
              </div>
            </div>
          } />
        </Routes>

        {/* Global Bottom Navigation */}
        <Navbar role={role} />
      </div>
    </HashRouter>
  );
};

export default App;

import React from 'react';

interface BottomNavProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function BottomNav({ currentTab, setCurrentTab }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#131315]/90 backdrop-blur-xl border-t border-[#4a4451]/20 flex justify-around items-center h-16 px-4 z-50 lg:hidden pb-safe">
      <button
        onClick={() => setCurrentTab('dashboard')}
        className={`flex flex-col items-center justify-center w-full h-full ${currentTab === 'dashboard' ? 'text-[#bd93f9]' : 'text-gray-500'}`}
      >
        <span className="material-symbols-outlined text-[24px]">dashboard</span>
        <span className="text-[10px] mt-0.5">Inicio</span>
      </button>
      <button
        onClick={() => setCurrentTab('transactions')}
        className={`flex flex-col items-center justify-center w-full h-full ${currentTab === 'transactions' ? 'text-[#bd93f9]' : 'text-gray-500'}`}
      >
        <span className="material-symbols-outlined text-[24px]">receipt_long</span>
        <span className="text-[10px] mt-0.5">Movs</span>
      </button>
      <button
        onClick={() => setCurrentTab('accounts')}
        className={`flex flex-col items-center justify-center w-full h-full ${currentTab === 'accounts' ? 'text-[#bd93f9]' : 'text-gray-500'}`}
      >
        <span className="material-symbols-outlined text-[24px]">credit_card</span>
        <span className="text-[10px] mt-0.5">Cuentas</span>
      </button>
      <button
        onClick={() => setCurrentTab('guild')}
        className={`flex flex-col items-center justify-center w-full h-full ${currentTab === 'guild' ? 'text-[#bd93f9]' : 'text-gray-500'}`}
      >
        <span className="material-symbols-outlined text-[24px]">savings</span>
        <span className="text-[10px] mt-0.5">Metas</span>
      </button>
      <button
        onClick={() => setCurrentTab('profile')}
        className={`flex flex-col items-center justify-center w-full h-full ${currentTab === 'profile' ? 'text-[#bd93f9]' : 'text-gray-500'}`}
      >
        <span className="material-symbols-outlined text-[24px]">person</span>
        <span className="text-[10px] mt-0.5">Perfil</span>
      </button>
    </div>
  );
}

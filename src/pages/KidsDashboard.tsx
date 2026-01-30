import React from 'react';
import MagicCoin from '../components/kids/MagicCoin';
import CatBox from '../components/kids/CatBox';

const KidsDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-300 mb-4 font-comic drop-shadow-lg">
            琪琪的量子大冒险
          </h1>
          <p className="text-xl text-pink-300 font-comic">
            跟我一起探索微观世界的魔法吧！
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <MagicCoin />
          <CatBox />
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 mb-4">更多冒险即将开启...</p>
          <div className="flex justify-center space-x-4 opacity-50">
            <div className="w-32 h-32 bg-slate-800 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-600">
               <span className="text-slate-500 text-sm">Chapter 3<br/>幽灵感应</span>
            </div>
            <div className="w-32 h-32 bg-slate-800 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-600">
               <span className="text-slate-500 text-sm">Chapter 4<br/>魔法传送门</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KidsDashboard;

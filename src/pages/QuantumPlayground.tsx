
import React from 'react';
import QuantumStage from '../components/playground/QuantumStage';

const QuantumPlayground: React.FC = () => {
  return (
    <div className="h-[calc(100vh-64px)] bg-slate-950 overflow-hidden">
      <div className="h-full w-full">
        <QuantumStage />
      </div>
    </div>
  );
};

export default QuantumPlayground;

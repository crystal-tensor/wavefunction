import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Terminal, Cpu, Database, Share2, Save } from 'lucide-react';
import { cn } from '../lib/utils';

const backends = [
  { id: 'ibm_sim', name: 'IBM Quantum Aer (Simulator)', type: 'sim', speed: 'Fast' },
  { id: 'quafu_scq', name: 'Quafu ScQ-P10 (Superconducting)', type: 'real', speed: 'Queue: 5 min' },
  { id: 'origin_q', name: 'Origin Wuyuan (Superconducting)', type: 'real', speed: 'Queue: 12 min' },
  { id: 'nvidia_cu', name: 'NVIDIA cuQuantum (GPU Sim)', type: 'sim', speed: 'Ultra Fast' },
];

const defaultCode = `# Welcome to WaveFunction Quantum IDE
# Write Once, Run Anywhere

from qiskit import QuantumCircuit, transpile
from qiskit.providers.aer import AerSimulator

# Create a quantum circuit with 2 qubits and 2 classical bits
qc = QuantumCircuit(2, 2)

# Add a Hadamard gate on qubit 0
qc.h(0)

# Add a CNOT gate with control qubit 0 and target qubit 1
qc.cx(0, 1)

# Measure both qubits
qc.measure([0, 1], [0, 1])

print("Circuit created successfully:")
print(qc.draw())
`;

const IDE: React.FC = () => {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState('Ready to execute...');
  const [selectedBackend, setSelectedBackend] = useState(backends[0]);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    setOutput(`Initializing job on ${selectedBackend.name}...\nTranspiling circuit...\nSubmitting job...`);
    
    // Simulate execution delay
    setTimeout(() => {
      const counts = selectedBackend.type === 'sim' 
        ? "{ '00': 512, '11': 512 }" 
        : "{ '00': 498, '11': 489, '01': 12, '10': 25 }"; // Real hardware has noise
      
      const result = `
Job ID: ${Math.random().toString(36).substring(7)}
Status: COMPLETED
Backend: ${selectedBackend.name}
Shots: 1024

Result Counts:
${counts}

Analysis:
State | Probability | Histogram
-------------------------------
00    | ${(selectedBackend.type === 'sim' ? 0.5 : 0.48).toFixed(3)}       | ██████████
01    | ${(selectedBackend.type === 'sim' ? 0.0 : 0.01).toFixed(3)}       | 
10    | ${(selectedBackend.type === 'sim' ? 0.0 : 0.02).toFixed(3)}       | 
11    | ${(selectedBackend.type === 'sim' ? 0.5 : 0.47).toFixed(3)}       | █████████
`;
      setOutput(result);
      setIsRunning(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-slate-950 text-white">
      {/* Toolbar */}
      <div className="h-14 border-b border-slate-800 flex items-center justify-between px-4 bg-slate-900">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-slate-300">
             <Cpu className="w-5 h-5 text-accent" />
             <span className="font-semibold">Quantum Workbench</span>
          </div>
          <div className="h-6 w-px bg-slate-700"></div>
          <select 
            value={selectedBackend.id}
            onChange={(e) => setSelectedBackend(backends.find(b => b.id === e.target.value) || backends[0])}
            className="bg-slate-800 border border-slate-700 text-sm rounded px-3 py-1.5 focus:outline-none focus:border-accent"
          >
            {backends.map(b => (
              <option key={b.id} value={b.id}>
                {b.type === 'real' ? '⚛️' : '💻'} {b.name} ({b.speed})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-3">
          <button className="p-2 text-slate-400 hover:text-white transition-colors" title="Save">
            <Save className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-400 hover:text-white transition-colors" title="Share">
            <Share2 className="w-5 h-5" />
          </button>
          <button 
            onClick={handleRun}
            disabled={isRunning}
            className={cn(
              "flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
              isRunning && "animate-pulse"
            )}
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isRunning ? 'Running...' : 'Run'}</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor */}
        <div className="w-1/2 border-r border-slate-800 flex flex-col">
          <div className="bg-slate-900/50 px-4 py-2 text-xs text-slate-400 border-b border-slate-800 flex justify-between">
            <span>main.py</span>
            <span>Python 3.10 (Qiskit 1.0)</span>
          </div>
          <Editor
            height="100%"
            defaultLanguage="python"
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              padding: { top: 16 },
              scrollBeyondLastLine: false,
            }}
          />
        </div>

        {/* Output */}
        <div className="w-1/2 flex flex-col bg-slate-950">
          <div className="bg-slate-900/50 px-4 py-2 text-xs text-slate-400 border-b border-slate-800 flex items-center space-x-2">
            <Terminal className="w-3 h-3" />
            <span>Output Console</span>
          </div>
          <div className="flex-1 p-4 font-mono text-sm text-slate-300 overflow-auto whitespace-pre-wrap">
            {output}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IDE;

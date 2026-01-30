
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Play, Trash2, Plus, Minus, Settings, Cloud, Pause, SkipBack, SkipForward, Box, Circle } from 'lucide-react';
import Qubie from './Qubie';
import Prop, { GateType } from './Prop';
import BlochSphere from './BlochSphere';
import StateEvolution from './StateEvolution';
import * as Quantum from '../../lib/quantum';
import Editor from '@monaco-editor/react';

// Define the Circuit structure
export interface GateOperation {
  id: string;
  type: GateType;
  target: number;
  control?: number;
  timeStep: number;
}

const MAX_STEPS = 12;
const MAX_QUBITS = 12;

interface CloudConfig {
  provider: 'ibm' | 'origin' | 'quafu' | 'aws';
  name: string;
  apiToken: string;
  hub?: string;
  group?: string;
  project?: string;
  backend?: string;
}

const QuantumStage: React.FC = () => {
  const [numQubits, setNumQubits] = useState(2);
  const [circuit, setCircuit] = useState<GateOperation[]>([]);
  const [quantumState, setQuantumState] = useState<Quantum.QuantumState>([]);
  const [draggedGate, setDraggedGate] = useState<GateType | null>(null);
  const [generatedCode, setGeneratedCode] = useState('');
  const [simulationResult, setSimulationResult] = useState<string | null>(null);
  
  // Evolution & Visualization State
  const [history, setHistory] = useState<Quantum.QuantumState[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showBloch, setShowBloch] = useState(false);
  
  // Cloud Configuration State
  const [showCloudConfig, setShowCloudConfig] = useState(false);
  const [cloudConfig, setCloudConfig] = useState<CloudConfig>({
    provider: 'ibm',
    name: 'IBM Quantum',
    apiToken: '',
    hub: 'ibm-q',
    group: 'open',
    project: 'main',
    backend: 'ibmq_qasm_simulator'
  });

  // Initialize Quantum State
  useEffect(() => {
    resetSimulation();
  }, [numQubits]);

  const resetSimulation = () => {
    const initialState = Quantum.createInitialState(numQubits);
    setQuantumState(initialState);
    setHistory([initialState]); // Init history
    setCurrentStep(0);
    setCircuit([]);
    generateCode([]);
    setSimulationResult(null);
    setIsPlaying(false);
  };

  // Helper to apply op (refactored from useEffect)
  const applyOpToState = (state: Quantum.QuantumState, op: GateOperation, numQubits: number): Quantum.QuantumState => {
      if (op.type === 'CNOT' && op.control !== undefined) {
        return Quantum.applyCNOT(state, op.control, op.target, numQubits);
      } else if (op.type === 'SWAP' && op.control !== undefined) {
          return Quantum.applySwap(state, op.control, op.target);
      } else if (op.type === 'TOFFOLI' && op.control !== undefined) {
          // Placeholder for Toffoli
          return state; 
      } else if (op.type === 'MEASURE') {
        const res = Quantum.measureQubit(state, op.target);
        return res.newState;
      } else {
        // Single qubit gates
        let gateMatrix;
        switch (op.type) {
          case 'H': gateMatrix = Quantum.Gates.H; break;
          case 'X': gateMatrix = Quantum.Gates.X; break;
          case 'Y': gateMatrix = Quantum.Gates.Y; break;
          case 'Z': gateMatrix = Quantum.Gates.Z; break;
          case 'S': gateMatrix = Quantum.Gates.S; break;
          case 'T': gateMatrix = Quantum.Gates.T; break;
          case 'Rx': gateMatrix = Quantum.Gates.Rx; break;
          case 'Ry': gateMatrix = Quantum.Gates.Ry; break;
          case 'Rz': gateMatrix = Quantum.Gates.Z; break; 
          default: gateMatrix = Quantum.Gates.I;
        }
        if (gateMatrix) {
          return Quantum.applyGate(state, gateMatrix, op.target, numQubits);
        }
      }
      return state;
  };

  // Re-run simulation when circuit changes
  useEffect(() => {
    // 1. Generate Code
    const sortedCircuit = [...circuit].sort((a, b) => a.timeStep - b.timeStep);
    generateCode(sortedCircuit);
    
    // 2. Calculate History
    let state = Quantum.createInitialState(numQubits);
    const newHistory: Quantum.QuantumState[] = [state]; // Step 0 (Initial)

    // Group gates by timeStep
    const gatesByStep: GateOperation[][] = Array.from({ length: MAX_STEPS }, () => []);
    circuit.forEach(op => {
      if (op.timeStep < MAX_STEPS) gatesByStep[op.timeStep].push(op);
    });

    // Iterate through steps 0 to MAX_STEPS-1
    for (let step = 0; step < MAX_STEPS; step++) {
      const stepGates = gatesByStep[step];
      for (const op of stepGates) {
         state = applyOpToState(state, op, numQubits);
      }
      newHistory.push(state); // Store state after step i
    }

    setHistory(newHistory);
    // If we are not playing, update current display to latest valid step or keep current?
    // Let's keep currentStep unless it's out of bounds, or if user just added a gate, maybe jump to end?
    // For now, let's not auto-jump to end to avoid jarring jumps during editing, 
    // unless currentStep was at the end.
    // Actually, updating history is enough. activeState will be derived.
    
    // Also update final quantumState for probability calculation (if we used that)
    // But we should use activeState for display.
    setQuantumState(state); // Keep this for "final result" reference if needed

  }, [circuit, numQubits]);

  // Playback Loop
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= MAX_STEPS) {
            setIsPlaying(false);
            return 0; // Loop back to start? Or stop? Let's loop or stop. Let's stop.
          }
          return prev + 1;
        });
      }, 500); // 500ms per step
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Determine active state for visualization
  // history has MAX_STEPS + 1 entries (0..MAX_STEPS)
  // currentStep is 0..MAX_STEPS
  const activeState = history[currentStep] || history[0] || [];

  const togglePlayback = () => setIsPlaying(!isPlaying);
  const stepForward = () => setCurrentStep(c => Math.min(c + 1, MAX_STEPS));
  const stepBack = () => setCurrentStep(c => Math.max(c - 1, 0));

  const generateCode = (currentCircuit: GateOperation[]) => {
    let py = `from qiskit import QuantumCircuit, Aer, execute\n\n`;
    py += `# Create Quantum Circuit with ${numQubits} qubits\n`;
    py += `qc = QuantumCircuit(${numQubits})\n\n`;

    currentCircuit.forEach(op => {
      switch(op.type) {
        case 'H': py += `qc.h(${op.target})\n`; break;
        case 'X': py += `qc.x(${op.target})\n`; break;
        case 'Y': py += `qc.y(${op.target})\n`; break;
        case 'Z': py += `qc.z(${op.target})\n`; break;
        case 'S': py += `qc.s(${op.target})\n`; break;
        case 'T': py += `qc.t(${op.target})\n`; break;
        case 'Rx': py += `qc.rx(1.57, ${op.target}) # Pi/2\n`; break;
        case 'Ry': py += `qc.ry(1.57, ${op.target}) # Pi/2\n`; break;
        case 'Rz': py += `qc.rz(1.57, ${op.target}) # Pi/2\n`; break;
        case 'CNOT': py += `qc.cx(${op.control}, ${op.target})\n`; break;
        case 'SWAP': py += `qc.swap(${op.control}, ${op.target})\n`; break;
        case 'TOFFOLI': py += `qc.ccx(${op.control}, ${op.control!+1}, ${op.target}) # Placeholder controls\n`; break;
        case 'MEASURE': py += `qc.measure(${op.target}, ${op.target})\n`; break;
      }
    });

    py += `\n# Execute\n`;
    py += `simulator = Aer.get_backend('aer_simulator')\n`;
    py += `result = execute(qc, simulator).result()\n`;
    py += `print(result.get_counts(qc))\n`;

    setGeneratedCode(py);
  };

  const handleDrop = (qubitIndex: number, timeStep: number) => {
    if (!draggedGate) return;

    const newOp: GateOperation = {
      id: Math.random().toString(36).substr(2, 9),
      type: draggedGate,
      target: qubitIndex,
      timeStep,
    };

    if (draggedGate === 'CNOT' || draggedGate === 'SWAP') {
      // Default control/second qubit is the one above, or below if at top
      newOp.control = qubitIndex === 0 ? 1 : qubitIndex - 1;
    }
    
    if (draggedGate === 'TOFFOLI') {
        // Simplified: use previous two as controls
        newOp.control = qubitIndex < 2 ? 0 : qubitIndex - 2; 
    }

    const cleanCircuit = circuit.filter(op => !(op.target === qubitIndex && op.timeStep === timeStep));
    setCircuit([...cleanCircuit, newOp]);
    setDraggedGate(null);
    
    // Auto-jump to the step after the dropped gate to visualize the effect immediately
    setCurrentStep(Math.min(timeStep + 1, MAX_STEPS));
  };

  const removeGate = (id: string) => {
    setCircuit(circuit.filter(op => op.id !== id));
  };

  const addQubit = () => {
    if (numQubits < MAX_QUBITS) setNumQubits(n => n + 1);
  };

  const removeQubit = () => {
    if (numQubits > 1) setNumQubits(n => n - 1);
  };

  const runSimulation = () => {
      // Mock execution result based on current state probabilities
      const counts: Record<string, number> = {};
      const shots = 1024;
      
      // Monte Carlo simulation
      for(let i=0; i<shots; i++) {
          let outcome = 0;
          const r = Math.random();
          let cumulativeProb = 0;
          
          // We need the full state vector probabilities
          // This is complex for > 3-4 qubits in JS, but let's approximate or just use the known state
          // Simplified: Just use the probabilities from quantumState if available.
          // Since our quantumState is array of complex numbers for 2^N states:
          for(let s=0; s<quantumState.length; s++) {
              const prob = quantumState[s].re * quantumState[s].re + quantumState[s].im * quantumState[s].im;
              cumulativeProb += prob;
              if (r <= cumulativeProb) {
                  outcome = s;
                  break;
              }
          }
          
          const bin = outcome.toString(2).padStart(numQubits, '0');
          counts[bin] = (counts[bin] || 0) + 1;
      }

      const formattedCounts = Object.entries(counts)
        .sort((a, b) => b[1] - a[1]) // Sort by count descending
        .map(([state, count]) => `${state}: ${count} (${((count/shots)*100).toFixed(1)}%)`)
        .join('\n');

      setSimulationResult(`Execution Result (1024 shots):\n----------------------------\n${formattedCounts}`);
      
      // Auto-play visualization
      setIsPlaying(true);
      setCurrentStep(0);
  };

  return (
    <div className="flex h-full w-full justify-between gap-3">
      {/* LEFT COLUMN: Cloud Configuration */}
      <div className="w-64 flex flex-col shrink-0">
        <div className="flex-1 bg-slate-900 rounded-r-2xl rounded-l-none overflow-hidden shadow-xl border-y border-r border-slate-800 flex flex-col">
           <div className="bg-slate-900 px-3 py-3 border-b border-slate-800 flex justify-between items-center cursor-pointer">
            <span className="text-xs font-semibold text-slate-300 flex items-center">
               <Settings className="w-3 h-3 mr-1 text-purple-400"/> Cloud Config
            </span>
          </div>
          
          <div className="p-3 space-y-3 overflow-y-auto">
             <div className="space-y-1">
               <label className="text-[10px] uppercase tracking-wider text-slate-500">Platform</label>
               <select 
                 className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                 value={cloudConfig.provider}
                 onChange={e => setCloudConfig({...cloudConfig, provider: e.target.value as any})}
               >
                 <option value="ibm">IBM Quantum</option>
                 <option value="origin">Origin Quantum</option>
                 <option value="quafu">Quafu</option>
                 <option value="aws">Amazon Braket</option>
               </select>
             </div>

             <div className="space-y-1">
               <label className="text-[10px] uppercase tracking-wider text-slate-500">API Token</label>
               <input 
                 type="password"
                 className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                 placeholder="Token..."
                 value={cloudConfig.apiToken}
                 onChange={e => setCloudConfig({...cloudConfig, apiToken: e.target.value})}
               />
             </div>

             {cloudConfig.provider === 'ibm' && (
               <div className="grid grid-cols-2 gap-1">
                 <div className="space-y-1">
                   <label className="text-[10px] uppercase tracking-wider text-slate-500">Hub</label>
                   <input className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs" value={cloudConfig.hub} onChange={e => setCloudConfig({...cloudConfig, hub: e.target.value})} />
                 </div>
                 <div className="space-y-1">
                   <label className="text-[10px] uppercase tracking-wider text-slate-500">Group</label>
                   <input className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs" value={cloudConfig.group} onChange={e => setCloudConfig({...cloudConfig, group: e.target.value})} />
                 </div>
               </div>
             )}

             <button className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 py-1.5 rounded text-xs transition-colors border border-slate-700 mt-2">
               Save Config
             </button>
          </div>
        </div>
      </div>

      {/* MIDDLE COLUMN: SIMULATOR (Toolbox + Stage + Results) */}
      <div className="flex-1 min-w-0 flex flex-col bg-slate-900 rounded-none md:rounded-2xl overflow-hidden shadow-2xl border-x border-slate-800 mx-1">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur">
          <div>
             <h2 className="text-xl font-bold font-comic text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400">
               Quantum Playground
             </h2>
             <p className="text-slate-400 text-[10px]">Drag props to program Qubies!</p>
          </div>
          <div className="flex items-center space-x-2">
             <div className="flex items-center bg-slate-800 rounded-lg p-1 mr-2">
                <button onClick={removeQubit} className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white" disabled={numQubits <= 1}><Minus size={14}/></button>
                <span className="mx-2 font-mono text-xs min-w-[3ch] text-center">{numQubits} Q</span>
                <button onClick={addQubit} className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white" disabled={numQubits >= MAX_QUBITS}><Plus size={14}/></button>
             </div>
             <button onClick={resetSimulation} className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors">
               <RefreshCw className="w-3.5 h-3.5 text-slate-300" />
             </button>
             <button 
                onClick={runSimulation}
                className="px-4 py-1.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full font-bold text-xs shadow-lg hover:shadow-purple-500/20 transition-all active:scale-95 flex items-center"
             >
                <Play className="w-3 h-3 mr-1.5 fill-current" /> Run
             </button>
          </div>
        </div>

        {/* Toolbox (Moved to Top) */}
        <div className="h-20 bg-slate-800 p-1 border-b border-slate-700 shadow-inner overflow-x-auto custom-scrollbar flex items-center">
          <div className="flex space-x-1 min-w-max px-1">
            {(['X', 'Y', 'Z', 'H', 'S', 'T', 'Rx', 'Ry', 'Rz', 'CNOT', 'SWAP', 'TOFFOLI', 'MEASURE'] as GateType[]).map((type) => (
              <div 
                key={type}
                draggable
                onDragStart={() => setDraggedGate(type)}
                onDragEnd={() => setDraggedGate(null)}
                className="cursor-grab active:cursor-grabbing hover:-translate-y-1 transition-transform scale-90 origin-center"
              >
                <Prop type={type} />
              </div>
            ))}
          </div>
        </div>

        {/* Scrollable Stage */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-2 relative custom-scrollbar bg-slate-900/50">
          
          {/* Controls Bar */}
          <div className="sticky top-0 z-20 flex justify-between items-center bg-slate-800/80 backdrop-blur p-2 rounded-lg mb-4 border border-slate-700 shadow-lg">
             <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setShowBloch(!showBloch)} 
                  className={`p-1.5 rounded-md transition-colors flex items-center space-x-1 ${showBloch ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/20' : 'bg-slate-700 text-slate-400 hover:text-white hover:bg-slate-600'}`}
                  title="Toggle Visualization Mode"
                >
                   {showBloch ? <Box size={14} /> : <Circle size={14} />}
                   <span className="text-[10px] font-bold ml-1">{showBloch ? '3D View' : '2D View'}</span>
                </button>
             </div>
             
             <div className="flex items-center space-x-1 bg-slate-900/50 rounded-lg p-1 border border-slate-700/50">
                <button onClick={stepBack} className="p-1 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"><SkipBack size={14}/></button>
                <button onClick={togglePlayback} className={`p-1.5 rounded-full transition-all ${isPlaying ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'}`}>
                   {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                </button>
                <button onClick={stepForward} className="p-1 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"><SkipForward size={14}/></button>
                <div className="ml-2 px-2 py-0.5 bg-slate-800 rounded text-[10px] font-mono text-blue-300 min-w-[3ch] text-center border border-slate-700">
                   {currentStep}
                </div>
             </div>
          </div>

          {Array.from({ length: numQubits }).map((_, i) => {
             // Guard against mismatch between numQubits and activeState during re-render
             // If activeState is not ready for this qubit, skip rendering
             const stateQubits = Math.round(Math.log2(Math.max(1, activeState.length)));
             if (i >= stateQubits) return null;

             const probOne = activeState.length > 0 ? Quantum.getQubitProbability(activeState, i) : 0;
             const blochCoords = activeState.length > 0 ? Quantum.getBlochCoordinates(activeState, i) : {x:0, y:0, z:1};
             
             return (
            <div key={i} className="flex items-center w-full">
              {/* Qubie or Bloch Sphere */}
              <div className="w-24 flex flex-col items-center mr-2 shrink-0 relative transition-all duration-300">
                 <div className="w-24 h-24 flex items-center justify-center">
                    {showBloch ? (
                        <BlochSphere x={blochCoords.x} y={blochCoords.y} z={blochCoords.z} />
                    ) : (
                        <Qubie 
                          probabilityOne={probOne} 
                          isEntangled={false} 
                        />
                    )}
                 </div>
                 <span className="mt-1 font-mono text-[10px] text-slate-500">|q{i}⟩</span>
              </div>

              {/* Timeline */}
              <div className="flex-1 h-12 bg-slate-800/30 rounded-lg border border-slate-700/30 flex items-center px-1 relative overflow-hidden">
                 {/* Current Step Indicator (Progress Bar Style) */}
                 <motion.div 
                    className="absolute top-0 bottom-0 bg-blue-500/5 border-r border-blue-500/20 pointer-events-none z-0"
                    initial={false}
                    animate={{ 
                        width: `${(currentStep / MAX_STEPS) * 100}%` 
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                 />
                 
                 {/* Active Step Highlight Column */}
                 {currentStep < MAX_STEPS && (
                    <motion.div 
                       className="absolute top-0 bottom-0 bg-yellow-500/10 border-x border-yellow-500/30 z-0 pointer-events-none"
                       style={{ 
                          width: `${100/MAX_STEPS}%`,
                          left: `${(currentStep / MAX_STEPS) * 100}%`
                       }}
                       layoutId="highlight"
                    />
                 )}

                 {/* Drop Zones */}
                 {Array.from({ length: MAX_STEPS }).map((_, step) => {
                   const op = circuit.find(o => o.target === i && o.timeStep === step);
                   
                   // Check for Control connections (CNOT, SWAP, TOFFOLI)
                   const controlOp = circuit.find(o => 
                      o.timeStep === step && 
                      (
                        (o.type === 'CNOT' && o.control === i) ||
                        (o.type === 'SWAP' && o.control === i) ||
                        (o.type === 'TOFFOLI' && (o.control === i || (o.control! + 1) === i))
                      )
                   );

                   const activeOp = op || controlOp;
                   const isMultiQubit = activeOp && ['CNOT', 'SWAP', 'TOFFOLI'].includes(activeOp.type);
                   
                   // Calculate connection line
                   let renderLine = false;
                   let lineHeight = 0;
                   
                   if (isMultiQubit) {
                       let qubits = [];
                       if (activeOp.type === 'TOFFOLI') {
                           qubits = [activeOp.control!, activeOp.control!+1, activeOp.target];
                       } else {
                           qubits = [activeOp.control!, activeOp.target];
                       }
                       const minQ = Math.min(...qubits);
                       const maxQ = Math.max(...qubits);
                       
                       // Draw line from the top-most qubit
                        if (i === minQ) {
                            renderLine = true;
                            // Row height (96px) + Gap (8px) = 104px pitch (was 120px with 24px gap)
                            // The row height is determined by the content.
                            // The content is h-32 (128px) for bloch/qubie container, but the timeline row is h-12 (48px)?
                            // Wait, the row container:
                            // <div className="flex items-center w-full">
                            //   <div className="w-32 ... h-32 ..."> (Bloch/Qubie)
                            //   <div className="flex-1 h-12 ..."> (Timeline)
                            // So the row height is dominated by the max height which is h-32 (128px) or h-24 (96px) before?
                            // Let's check the container.
                            // The Bloch container is h-32.
                            // The timeline is h-12 centered.
                            // The space-y-2 adds 8px gap.
                            // So the pitch is 128px + 8px = 136px.
                            
                            // Let's reduce the Bloch/Qubie container size to match timeline better?
                             // User asked to reduce spacing.
                             // If I reduce space-y-6 to space-y-2, the gap is 8px.
                             // The row height is 128px (h-32).
                             // So total pitch is 136px.
                             // Wait, I just reduced the container back to w-24 h-24 (96px).
                             // So row height is 96px.
                             // Pitch = 96px + 8px = 104px.
                             lineHeight = (maxQ - minQ) * 104; 
                         }
                     }

                   return (
                     <div 
                       key={step}
                       className={`flex-1 h-full border-r border-slate-700/10 flex items-center justify-center relative cursor-pointer hover:bg-white/5 ${step === currentStep ? 'bg-white/5' : ''}`}
                       onDragOver={(e) => e.preventDefault()}
                       onDrop={() => handleDrop(i, step)}
                       onClick={() => setCurrentStep(step)}
                     >
                       {/* Connection Line */}
                       {renderLine && (
                           <div 
                              className="absolute top-1/2 left-1/2 w-1 bg-pink-400/50 -translate-x-1/2 pointer-events-none z-0"
                              style={{ height: `${lineHeight}px`, transformOrigin: 'top' }}
                           />
                       )}

                       {/* Target Gate */}
                       {op && (
                         <div 
                            className="relative group z-10 cursor-pointer"
                            onClick={(e) => { 
                                e.stopPropagation(); 
                                removeGate(op.id); 
                            }}
                            title="Click to remove gate"
                         >
                            <Prop type={op.type} />
                         </div>
                       )}
                       
                       {/* Control Dot / Source */}
                       {controlOp && !op && (
                           <div
                              className="relative z-10 cursor-pointer flex items-center justify-center w-8 h-8"
                              onClick={(e) => {
                                  e.stopPropagation();
                                  removeGate(controlOp.id);
                              }}
                           >
                               {controlOp.type === 'SWAP' ? (
                                   <div className="scale-75"><Prop type="SWAP" /></div>
                               ) : (
                                   <div className="w-4 h-4 rounded-full bg-pink-500 shadow-lg border-2 border-white ring-2 ring-pink-500/30 transition-transform hover:scale-125" />
                               )}
                           </div>
                       )}
                     </div>
                   );
                 })}
              </div>
            </div>
             );
          })}
          
          {/* System Evolution Visualization */}
          <StateEvolution 
             history={history} 
             currentStep={currentStep} 
             numQubits={numQubits} 
          />
        </div>

        {/* Results Panel */}
        {simulationResult && (
           <div className="bg-slate-950 p-3 border-t border-slate-800 h-40 overflow-y-auto custom-scrollbar font-mono text-[10px] text-green-400 whitespace-pre-wrap">
             {simulationResult}
           </div>
        )}
      </div>

      {/* RIGHT COLUMN: Code Editor */}
      <div className="w-80 flex flex-col shrink-0">
        <div className="flex-1 bg-slate-900 rounded-l-2xl rounded-r-none overflow-hidden shadow-xl border-y border-l border-slate-800 flex flex-col">
          <div className="bg-slate-900 px-3 py-2 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs font-semibold text-slate-300 flex items-center">
               <Cloud className="w-3 h-3 mr-1 text-blue-400"/> Code
            </span>
            <button 
                onClick={runSimulation}
                className="px-2 py-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full font-bold text-[10px] shadow-lg hover:shadow-purple-500/20 transition-all active:scale-95 flex items-center"
            >
                <Play className="w-2.5 h-2.5 mr-1 fill-current" /> Run
            </button>
          </div>
          <Editor
            height="100%"
            defaultLanguage="python"
            theme="vs-dark"
            value={generatedCode}
            options={{
              readOnly: true,
              minimap: { enabled: false },
              fontSize: 10,
              lineNumbers: 'off',
              padding: { top: 10 },
              scrollBeyondLastLine: false
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default QuantumStage;

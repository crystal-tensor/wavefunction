
// Simple Quantum Simulator

export type Complex = { re: number; im: number };

export const C = (re: number, im: number = 0): Complex => ({ re, im });

export const add = (a: Complex, b: Complex): Complex => ({ re: a.re + b.re, im: a.im + b.im });
export const sub = (a: Complex, b: Complex): Complex => ({ re: a.re - b.re, im: a.im - b.im });
export const mul = (a: Complex, b: Complex): Complex => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});
export const abs = (a: Complex): number => Math.sqrt(a.re * a.re + a.im * a.im);

export type QuantumState = Complex[];

// Basic Gates
export const Gates = {
  I: [[C(1), C(0)], [C(0), C(1)]],
  X: [[C(0), C(1)], [C(1), C(0)]],
  Z: [[C(1), C(0)], [C(0), C(-1)]],
  H: [
    [C(1 / Math.sqrt(2)), C(1 / Math.sqrt(2))],
    [C(1 / Math.sqrt(2)), C(-1 / Math.sqrt(2))],
  ],
  Y: [[C(0), C(0)], [C(0), C(0, 1)], [C(0), C(0, -1)], [C(0), C(0)]], // Wait, 2x2: [[0, -i], [i, 0]]
  // Proper Y definition
  Y_GATE: [[C(0), C(0, -1)], [C(0, 1), C(0)]],
  S: [[C(1), C(0)], [C(0), C(0, 1)]],
  T: [[C(1), C(0)], [C(0), C(Math.cos(Math.PI/4), Math.sin(Math.PI/4))]],
  // Rx, Ry, Rz are parameterized, we'll implement simple 90 degree versions or standard set
  // Let's implement Rx(pi/2), Ry(pi/2) as fixed gates for the playground props for now
  Rx: [[C(1/Math.sqrt(2)), C(0, -1/Math.sqrt(2))], [C(0, -1/Math.sqrt(2)), C(1/Math.sqrt(2))]], // Rx(pi/2)
  Ry: [[C(1/Math.sqrt(2)), C(-1/Math.sqrt(2))], [C(1/Math.sqrt(2)), C(1/Math.sqrt(2))]], // Ry(pi/2)
};

// Fix Y gate assignment above
Gates.Y = Gates.Y_GATE;

// Swap Gate
export const applySwap = (
  state: QuantumState,
  qubit1: number,
  qubit2: number
): QuantumState => {
  const newState = [...state];
  const N = state.length;
  
  for (let i = 0; i < N; i++) {
    const bit1 = (i >> qubit1) & 1;
    const bit2 = (i >> qubit2) & 1;
    
    if (bit1 !== bit2) {
      // Find the partner state where bits are swapped
      // i has ...b1...b2...
      // partner has ...b2...b1...
      // If b1!=b2, then one is 0 and other is 1.
      // So partner index is i ^ (1<<q1) ^ (1<<q2)
      
      const partner = i ^ (1 << qubit1) ^ (1 << qubit2);
      
      // We only need to do this once per pair. 
      // To avoid double swapping, only process if i < partner
      if (i < partner) {
        const temp = newState[i];
        newState[i] = newState[partner];
        newState[partner] = temp;
      }
    }
  }
  return newState;
};

// Toffoli (CCNOT)
export const applyToffoli = (
  state: QuantumState,
  control1: number,
  control2: number,
  target: number
): QuantumState => {
  const newState = [...state];
  const N = state.length;

  for (let i = 0; i < N; i++) {
    const c1 = (i >> control1) & 1;
    const c2 = (i >> control2) & 1;
    
    if (c1 === 1 && c2 === 1) {
       const targetBit = (i >> target) & 1;
       if (targetBit === 0) {
         const partner = i ^ (1 << target);
         const temp = newState[i];
         newState[i] = newState[partner];
         newState[partner] = temp;
       }
    }
  }
  return newState;
};

// Helper to apply single qubit gate to a state vector of n qubits
// This is O(2^n), but fine for small n
export const applyGate = (
  state: QuantumState,
  gate: Complex[][],
  targetQubit: number,
  numQubits: number
): QuantumState => {
  const newState = new Array(state.length).fill(C(0));
  const N = state.length;
  
  // Iterate over all basis states |i>
  for (let i = 0; i < N; i++) {
    // If amplitude is 0, skip
    if (abs(state[i]) === 0) continue;

    // Find the bit at targetQubit position
    // We assume qubit 0 is the least significant bit (or most? Let's stick to standard: q0 is LSB usually, but let's check convention)
    // Let's say state index i = b_{n-1}...b_1 b_0
    // If targetQubit is k, we check the k-th bit.
    
    // For a 2x2 gate [[a, b], [c, d]]
    // If k-th bit is 0: maps to a|...0...> + c|...1...>
    // If k-th bit is 1: maps to b|...0...> + d|...1...>
    
    const bit = (i >> targetQubit) & 1;
    const pairIndex = i ^ (1 << targetQubit); // The index with the bit flipped
    
    // Logic:
    // We are essentially doing matrix multiplication.
    // But since the gate is sparse (tensor product of I and G), we only affect pairs.
    // Wait, applying the gate row by row is easier if we just construct the full matrix? No, full matrix is too big.
    // Let's iterate over pairs.
    
    // Actually, simpler approach:
    // Iterate i from 0 to N-1.
    // If the target bit is 0, process the pair (i, i + 2^target).
    
    if (bit === 0) {
      const idx0 = i;
      const idx1 = pairIndex; // which is i + 2^k
      
      const amp0 = state[idx0];
      const amp1 = state[idx1];
      
      // New amplitudes
      // [ n0 ]   [ G00 G01 ] [ amp0 ]
      // [ n1 ] = [ G10 G11 ] [ amp1 ]
      
      const n0 = add(mul(gate[0][0], amp0), mul(gate[0][1], amp1));
      const n1 = add(mul(gate[1][0], amp0), mul(gate[1][1], amp1));
      
      newState[idx0] = n0;
      newState[idx1] = n1;
    }
  }
  return newState;
};

// Apply CNOT
// control, target are indices
export const applyCNOT = (
  state: QuantumState,
  control: number,
  target: number,
  numQubits: number
): QuantumState => {
  const newState = [...state];
  const N = state.length;

  for (let i = 0; i < N; i++) {
    // Check if control bit is 1
    if (((i >> control) & 1) === 1) {
       // If control is 1, we flip the target bit (swap amplitudes of |...0...> and |...1...>)
       // But wait, this is just X gate on target if control is 1.
       // We need to do this carefully to avoid double swapping.
       // Iterate only where target bit is 0?
       
       const targetBit = (i >> target) & 1;
       if (targetBit === 0) {
         const idx0 = i;
         const idx1 = i ^ (1 << target);
         
         // Swap amplitudes for CNOT (X gate)
         const temp = newState[idx0];
         newState[idx0] = newState[idx1];
         newState[idx1] = temp;
       }
    }
  }
  return newState;
};

// Initial state |0...0>
export const createInitialState = (numQubits: number): QuantumState => {
  const N = 1 << numQubits;
  const state = new Array(N).fill(C(0));
  state[0] = C(1);
  return state;
};

// Measure a single qubit
// Returns the measured bit (0 or 1) and collapses the state
export const measureQubit = (
  state: QuantumState,
  qubit: number
): { result: number; newState: QuantumState } => {
  // Calculate probability of 0 and 1
  let prob0 = 0;
  let prob1 = 0;
  const N = state.length;
  
  for (let i = 0; i < N; i++) {
    const bit = (i >> qubit) & 1;
    const p = state[i].re * state[i].re + state[i].im * state[i].im;
    if (bit === 0) prob0 += p;
    else prob1 += p;
  }
  
  // Random choice
  const r = Math.random();
  const result = r < prob0 ? 0 : 1;
  const norm = Math.sqrt(result === 0 ? prob0 : prob1);
  
  // Collapse
  const newState = state.map((amp, i) => {
    const bit = (i >> qubit) & 1;
    if (bit !== result) return C(0);
    return C(amp.re / norm, amp.im / norm);
  });
  
  return { result, newState };
};

export const getQubitProbability = (state: QuantumState, qubitIndex: number): number => {
  let prob = 0;
  const N = state.length;
  for (let i = 0; i < N; i++) {
    // If the qubit at qubitIndex is 1, add probability
    if ((i >> qubitIndex) & 1) {
      prob += state[i].re * state[i].re + state[i].im * state[i].im;
    }
  }
  return prob;
};

export const getBlochCoordinates = (state: QuantumState, qubitIndex: number): { x: number, y: number, z: number } => {
  let x = 0;
  let y = 0;
  let z = 0;
  
  const N = state.length; // This is 2^numQubits
  
  // Iterate over all basis states
  // We can iterate half the states (where qubitIndex bit is 0) and find their partners
  for (let i = 0; i < N; i++) {
    // Check if the bit at qubitIndex is 0
    if (((i >> qubitIndex) & 1) === 0) {
      const j = i; // bit is 0
      const partner = i | (1 << qubitIndex); // bit is 1
      
      const c0 = state[j];
      const c1 = state[partner];
      
      // Calculate contribution to density matrix elements
      // rho_00 += |c0|^2
      // rho_11 += |c1|^2
      // rho_01 += c0 * c1_conj
      
      const mag0 = c0.re * c0.re + c0.im * c0.im;
      const mag1 = c1.re * c1.re + c1.im * c1.im;
      
      // Z = P(0) - P(1) = sum(|c0|^2 - |c1|^2)
      z += (mag0 - mag1);
      
      // X = 2 * Re(c0_conj * c1)
      // c0_conj * c1 = (c0.re - i*c0.im) * (c1.re + i*c1.im)
      // Real part = c0.re*c1.re + c0.im*c1.im
      x += 2 * (c0.re * c1.re + c0.im * c1.im);
      
      // Y = 2 * Im(c0_conj * c1)
      // Imag part = c0.re*c1.im - c0.im*c1.re
      y += 2 * (c0.re * c1.im - c0.im * c1.re);
    }
  }
  
  return { x, y, z };
};

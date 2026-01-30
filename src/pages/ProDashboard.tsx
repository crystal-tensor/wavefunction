import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, BookOpen, Award, Cpu, ArrowRight } from 'lucide-react';

const courses = [
  { title: 'Quantum Fundamentals', desc: 'Linear Algebra, Qubits, Superposition', level: 'Beginner', duration: '2 weeks' },
  { title: 'Qiskit Development', desc: 'Circuit composition, Noise models, Error correction', level: 'Intermediate', duration: '4 weeks' },
  { title: 'Advanced Algorithms', desc: 'Shor\'s Algorithm, Grover\'s Search, VQE', level: 'Advanced', duration: '6 weeks' },
  { title: 'Hardware Control', desc: 'Pulse level control with Quafu & IBM', level: 'Expert', duration: '4 weeks' },
];

const ProDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Hero */}
      <div className="bg-slate-900 border-b border-slate-800 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <div className="inline-flex items-center space-x-2 text-emerald-400 bg-emerald-900/20 px-3 py-1 rounded-full text-sm font-medium mb-4 border border-emerald-900">
                <Cpu className="w-4 h-4" />
                <span>Quantum Architect Program</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Master Quantum Computing<br/>
                <span className="text-slate-400">Build the Future</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-xl mb-8">
                Professional training connecting theory with real hardware execution.
                Write code, run on superconducting processors, and get certified.
              </p>
              <div className="flex space-x-4">
                <Link to="/ide" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center">
                  <Terminal className="w-5 h-5 mr-2" />
                  Launch Quantum IDE
                </Link>
                <button className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-lg border border-slate-700 transition-colors">
                  View Syllabus
                </button>
              </div>
            </div>
            
            {/* Stats / Dashboard Widget Mockup */}
            <div className="mt-12 md:mt-0 w-full max-w-md bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-2xl">
              <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4">Your Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Qiskit Basics</span>
                    <span className="text-emerald-400">85%</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[85%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Linear Algebra</span>
                    <span className="text-emerald-400">100%</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>VQE Implementation</span>
                    <span className="text-yellow-400">30%</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500 w-[30%]"></div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-slate-700 flex justify-between items-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">12</div>
                  <div className="text-xs text-slate-500">Jobs Run</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">450</div>
                  <div className="text-xs text-slate-500">Q-Score</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">2</div>
                  <div className="text-xs text-slate-500">Certificates</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course List */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold mb-8 flex items-center">
          <BookOpen className="w-6 h-6 mr-3 text-emerald-500" />
          Available Courses
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course, idx) => (
            <div key={idx} className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-emerald-500/50 transition-colors group cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">{course.title}</h3>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  course.level === 'Beginner' ? 'bg-blue-900 text-blue-300' :
                  course.level === 'Intermediate' ? 'bg-yellow-900 text-yellow-300' :
                  'bg-purple-900 text-purple-300'
                }`}>{course.level}</span>
              </div>
              <p className="text-slate-400 mb-6">{course.desc}</p>
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>Duration: {course.duration}</span>
                <span className="flex items-center group-hover:translate-x-1 transition-transform text-emerald-500">
                  Start Learning <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProDashboard;

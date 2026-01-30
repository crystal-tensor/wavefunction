import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Download, PlayCircle, Star, GraduationCap, Zap } from 'lucide-react';
import booksData from '../data/books.json';

// Define the structure of our book data
interface Book {
  id: string;
  title: string;
  filename: string;
  path: string;
  category: string;
  coverColor: string;
}

const Learn: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'joy' | 'intro' | 'pro'>('joy');

  // Filter books based on active tab
  // Note: Currently all generated books might be 'joy', but this logic prepares for future expansion
  const filteredBooks = booksData.filter((book: Book) => book.category === activeTab);

  const categories = [
    { id: 'joy', label: 'Joy & Kids', icon: <Star className="w-4 h-4" />, desc: "Fun, story-driven introductions for young minds." },
    { id: 'intro', label: 'Introductory', icon: <BookOpen className="w-4 h-4" />, desc: "The basics of qubits, superposition, and gates." },
    { id: 'pro', label: 'Professional', icon: <GraduationCap className="w-4 h-4" />, desc: "Advanced algorithms, error correction, and hardware control." },
  ];

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">
            Learning Center
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">
            Explore our curated library of quantum computing resources. From interactive stories to research-grade documentation.
          </p>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-slate-100 p-1 rounded-lg">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as any)}
                className={`px-6 py-3 rounded-md text-sm font-medium flex items-center transition-all ${
                  activeTab === cat.id
                    ? 'bg-white text-brand-teal shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Description */}
        <div className="text-center mb-12">
           <h2 className="text-2xl font-bold text-brand-dark mb-2">
             {categories.find(c => c.id === activeTab)?.label}
           </h2>
           <p className="text-slate-500">
             {categories.find(c => c.id === activeTab)?.desc}
           </p>
        </div>

        {/* Content Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBooks.map((book: Book) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl border border-slate-100 shadow-soft hover:shadow-card transition-all group overflow-hidden flex flex-col h-full"
              >
                {/* Book Cover / Placeholder */}
                <div className={`h-48 ${book.coverColor} relative flex items-center justify-center p-8 group-hover:opacity-90 transition-opacity`}>
                   <FileText className="w-16 h-16 text-white/80" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                   <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-mono opacity-75 truncate">
                     {book.filename}
                   </div>
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-bold text-brand-dark mb-3 font-serif leading-tight">
                    {book.title}
                  </h3>
                  
                  <div className="mt-auto pt-6 flex items-center justify-between border-t border-slate-50">
                    <a 
                      href={book.path} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-brand-teal hover:text-teal-700 flex items-center"
                    >
                      <BookOpen className="w-4 h-4 mr-2" /> Read Now
                    </a>
                    <a 
                      href={book.path} 
                      download
                      className="text-slate-400 hover:text-brand-dark transition-colors"
                      title="Download PDF"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-200">
            <div className="inline-block p-4 bg-slate-50 rounded-full mb-4">
               <Zap className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-lg font-medium text-slate-600">No resources found in this section yet.</h3>
            <p className="text-slate-400 text-sm mt-2">Check back later or explore the Joy section!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Learn;

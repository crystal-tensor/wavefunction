import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
               <img src="/images/logo.png" alt="Logo" className="h-6 w-6 object-contain" />
               <span className="text-lg font-serif font-bold text-brand-dark">WaveFunction</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              A cross-platform Python library for differentiable programming of quantum computers.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-brand-teal transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-brand-teal transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-brand-teal transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-brand-dark font-bold mb-6 text-sm uppercase tracking-wider">Learn</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link to="/kids" className="hover:text-brand-teal transition-colors">For Kids</Link></li>
              <li><Link to="/pro" className="hover:text-brand-teal transition-colors">For Researchers</Link></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Tutorials</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-brand-dark font-bold mb-6 text-sm uppercase tracking-wider">Community</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-brand-teal transition-colors">Slack Channel</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Discussion Forum</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Events & Hackathons</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-brand-dark font-bold mb-6 text-sm uppercase tracking-wider">Stay Updated</h4>
            <p className="text-slate-500 text-sm mb-4">
              Get the latest quantum news and tutorials.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-l px-4 py-2 focus:outline-none focus:border-brand-teal w-full"
              />
              <button className="bg-brand-teal text-white px-4 py-2 rounded-r hover:bg-teal-600 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} WaveFunction Inc.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-dark transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-dark transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

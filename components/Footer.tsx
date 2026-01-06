
import React, { useState } from 'react';
import { Rocket, Twitter, Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you! ${email} has been added to our newsletter.`);
      setEmail('');
    }
  };

  return (
    <footer className="py-20 px-6 border-t border-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6 cursor-pointer group" onClick={scrollToTop}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Rocket className="text-white w-5 h-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">Project Manager</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              Building the next generation of project management tools for makers, founders, and high-performance teams.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Product</h4>
            <ul className="flex flex-col gap-4">
              <li><a href="#features" className="text-slate-400 hover:text-indigo-400 transition-colors">Features</a></li>
              <li><a href="#demo" className="text-slate-400 hover:text-indigo-400 transition-colors">Demo</a></li>
              <li><a href="#why" className="text-slate-400 hover:text-indigo-400 transition-colors">Enterprise</a></li>
              <li><a href="#signup" className="text-slate-400 hover:text-indigo-400 transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Company</h4>
            <ul className="flex flex-col gap-4">
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('About Us page coming soon!'); }} className="text-slate-400 hover:text-indigo-400 transition-colors">About Us</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('We are hiring! Check back later.'); }} className="text-slate-400 hover:text-indigo-400 transition-colors">Careers</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Our blog is launching soon!'); }} className="text-slate-400 hover:text-indigo-400 transition-colors">Blog</a></li>
              <li><a href="mailto:hello@projectmanager.io" className="text-slate-400 hover:text-indigo-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Subscribe</h4>
            <p className="text-slate-400 text-sm mb-4">Get the latest updates and tips for productivity.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com" 
                className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 w-full"
              />
              <button 
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 py-2 text-sm font-bold transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Project Manager SaaS. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" onClick={(e) => { e.preventDefault(); alert('Privacy Policy'); }} className="text-slate-500 text-xs hover:text-slate-300">Privacy Policy</a>
            <a href="#" onClick={(e) => { e.preventDefault(); alert('Terms of Service'); }} className="text-slate-500 text-xs hover:text-slate-300">Terms of Service</a>
            <a href="#" onClick={(e) => { e.preventDefault(); alert('Cookie Policy'); }} className="text-slate-500 text-xs hover:text-slate-300">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

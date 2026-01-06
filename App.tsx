
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import KanbanDemo from './components/KanbanDemo';
import Footer from './components/Footer';
import { ArrowRight, Code, Shield, Zap } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Trusted By Section */}
        <section className="py-12 border-y border-slate-900 bg-slate-950">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-slate-500 text-sm font-bold uppercase tracking-[0.2em] mb-8">
              Trusted by innovative engineering teams worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
              <div className="text-2xl font-black text-slate-300">LINEAR</div>
              <div className="text-2xl font-black text-slate-300">VERCEL</div>
              <div className="text-2xl font-black text-slate-300">NOTION</div>
              <div className="text-2xl font-black text-slate-300">CLERK</div>
              <div className="text-2xl font-black text-slate-300">STRIPE</div>
            </div>
          </div>
        </section>

        <Features />
        
        <KanbanDemo />

        {/* Developer Credibility Section */}
        <section id="why" className="py-24 px-6 overflow-hidden relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[120px] -z-10"></div>
          
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white leading-tight">
                  Engineered for Performance and Reliability.
                </h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-2xl bg-indigo-600/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Zero Latency Experience</h4>
                      <p className="text-slate-400">Optimized state management ensures all interactions are instantaneous, regardless of project complexity.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-2xl bg-emerald-600/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                      <Shield className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Enterprise-Grade Security</h4>
                      <p className="text-slate-400">Your data is encrypted end-to-end. We follow industry best practices to keep your proprietary roadmap safe.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                      <Code className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Open API First</h4>
                      <p className="text-slate-400">Integrate your existing workflow seamlessly with our robust API and developer SDKs.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="glass rounded-3xl p-8 border-indigo-500/20 glow">
                  <pre className="text-sm font-mono text-indigo-300 overflow-x-auto">
                    <code>{`// Initialize Project Context
const app = new ProjectManager({
  team: 'Founders',
  sync: 'real-time',
  security: 'enterprise'
});

// Create a high-velocity workflow
const sprint = app.createSprint({
  name: 'Q3 Launch',
  capacity: 'infinite'
});

// Drag and drop success
sprint.on('taskMove', (task) => {
  celebrate();
  notifyTeam(task.owner);
});`}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="signup" className="py-24 px-6">
          <div className="max-w-5xl mx-auto rounded-[3rem] bg-indigo-600 p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-indigo-600/40">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
                Build Better Projects, Faster.
              </h2>
              <p className="text-indigo-100 text-xl mb-12 max-w-2xl mx-auto">
                Join thousands of teams who have reclaimed their focus and transformed their productivity with Project Manager.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-2xl font-black text-lg hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 group"
                >
                  Explore the Demo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => window.location.href = 'mailto:sales@projectmanager.io'}
                  className="w-full sm:w-auto px-10 py-5 bg-indigo-700 text-white rounded-2xl font-black text-lg hover:bg-indigo-800 transition-all"
                >
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;

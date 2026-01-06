
import React, { useState } from 'react';
import { MoreHorizontal, Plus, User, Clock } from 'lucide-react';
import { MOCK_TASKS } from '../constants';
import { Status, Priority } from '../types';

const KanbanDemo: React.FC = () => {
  const columns = [Status.TODO, Status.IN_PROGRESS, Status.DONE];

  const handleAction = (label: string) => {
    alert(`${label} feature is part of our full platform. Sign up to try it!`);
    document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="demo" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Experience Fluidity</h2>
            <p className="text-slate-400 text-lg">See how simple project tracking can actually be.</p>
          </div>
          <button 
            onClick={() => handleAction('Create Task')}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-500 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create Task
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map(status => (
            <div key={status} className="bg-slate-950/50 rounded-3xl border border-slate-800 p-4 h-full min-h-[500px]">
              <div className="flex items-center justify-between mb-6 px-2">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-slate-200">{status}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-medium">
                    {MOCK_TASKS.filter(t => t.status === status).length}
                  </span>
                </div>
                <button 
                  onClick={() => handleAction('Column Settings')}
                  className="text-slate-500 hover:text-slate-300"
                >
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                {MOCK_TASKS.filter(t => t.status === status).map(task => (
                  <div 
                    key={task.id} 
                    className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all cursor-grab active:cursor-grabbing shadow-sm hover:shadow-xl group"
                    onClick={() => handleAction(`Edit ${task.title}`)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                        task.priority === Priority.HIGH ? 'bg-red-500/10 text-red-500' :
                        task.priority === Priority.MEDIUM ? 'bg-yellow-500/10 text-yellow-500' :
                        'bg-emerald-500/10 text-emerald-500'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                    <h4 className="font-semibold text-slate-100 mb-2 group-hover:text-indigo-400 transition-colors">{task.title}</h4>
                    <p className="text-sm text-slate-400 mb-4 line-clamp-2">{task.description}</p>
                    
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800">
                      <div className="flex items-center gap-2">
                        <img src={task.assignee.avatar} className="w-6 h-6 rounded-full border border-slate-700" alt={task.assignee.name} />
                        <span className="text-xs text-slate-500">{task.assignee.name}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-500">
                        <Clock className="w-3 h-3" />
                        <span className="text-[10px]">2d</span>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button 
                  onClick={() => handleAction('Add Card')}
                  className="w-full py-3 border-2 border-dashed border-slate-800 rounded-2xl text-slate-500 hover:text-slate-300 hover:border-slate-600 transition-all text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Card
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KanbanDemo;

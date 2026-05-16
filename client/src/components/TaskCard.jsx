import React from 'react';
import { Calendar, MoreVertical, MessageSquare, Paperclip } from 'lucide-react';

const TaskCard = ({ task, onClick }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High Priority': return 'bg-red-100 text-red-600';
      case 'Medium Priority': return 'bg-orange-100 text-orange-600';
      case 'Low Priority': return 'bg-green-100 text-green-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const getTagColor = (tag) => {
    switch (tag) {
      case 'Feature': return 'bg-blue-100 text-blue-600';
      case 'Bug': return 'bg-purple-100 text-purple-600';
      case 'Web App Redesign': return 'bg-indigo-100 text-indigo-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div 
      onClick={() => onClick(task)}
      className="task-card group animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="flex justify-between items-start mb-3">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${getTagColor(task.tag)}`}>
          {task.tag}
        </span>
        <button className="text-slate-400 hover:text-slate-600 transition-colors">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      <h3 className="font-bold text-slate-800 mb-1 line-clamp-2 group-hover:text-primary transition-colors">
        {task.name}
      </h3>
      <p className="text-xs text-slate-500 mb-4">{task.category}</p>

      <div className="flex items-center gap-4 mb-4">
        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md ${getPriorityColor(task.priority)}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
          <span className="text-[10px] font-bold">{task.priority}</span>
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          <Calendar className="w-3 h-3" />
          <span className="text-[10px] font-medium">{task.date}</span>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
          <span>Progress</span>
          <span>{task.progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500" 
            style={{ width: `${task.progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-50">
        <div className="flex -space-x-2">
          {task.assignees?.map((avatar, i) => (
            <div key={i} className="w-7 h-7 rounded-full border-2 border-white overflow-hidden ring-1 ring-slate-100">
              <img src={avatar} alt="Assignee" className="w-full h-full object-cover" />
            </div>
          ))}
          <button className="w-7 h-7 rounded-full border-2 border-white bg-slate-50 flex items-center justify-center text-[10px] font-bold text-slate-400 hover:bg-slate-100 transition-colors">
            +
          </button>
        </div>
        
        <div className="flex items-center gap-3 text-slate-400">
          <div className="flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold">4</span>
          </div>
          <div className="flex items-center gap-1">
            <Paperclip className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold">2</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

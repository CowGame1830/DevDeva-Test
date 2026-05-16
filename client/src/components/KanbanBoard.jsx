import React from 'react';
import TaskCard from './TaskCard';

const KanbanBoard = ({ tasks, onTaskClick }) => {
  const columns = [
    { id: 'To Do', title: 'To Do', color: 'bg-slate-500' },
    { id: 'In Progress', title: 'In Progress', color: 'bg-blue-500' },
    { id: 'Done', title: 'Done', color: 'bg-green-500' },
  ];

  const getTasksByStatus = (status) => tasks.filter(t => t.status === status);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {columns.map(col => (
        <div key={col.id} className="flex flex-col gap-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <span className={`w-2 h-2 rounded-full ${col.color}`}></span>
              <h3 className="font-bold text-slate-700">{col.title}</h3>
              <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                {getTasksByStatus(col.id).length}
              </span>
            </div>
            <button className="text-slate-400 hover:text-slate-600">
              <span className="text-xl">+</span>
            </button>
          </div>
          
          <div className="kanban-column min-h-[600px] border-dashed border-2 border-slate-200 bg-slate-50/30">
            {getTasksByStatus(col.id).length > 0 ? (
              getTasksByStatus(col.id).map(task => (
                <TaskCard key={task.id} task={task} onClick={onTaskClick} />
              ))
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-300 gap-2">
                <div className="w-12 h-12 border-2 border-dashed border-slate-200 rounded-2xl" />
                <p className="text-xs font-medium">No tasks yet</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;

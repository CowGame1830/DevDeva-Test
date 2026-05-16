import React from 'react';
import { Search, X, ChevronDown, Plus } from 'lucide-react';

const SearchBar = ({ 
  searchValue, setSearchValue, 
  priorityFilter, setPriorityFilter, 
  statusFilter, setStatusFilter, 
  onClear, onNewTask 
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-8">
      <div className="relative flex-1 group w-full">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
        <input 
          type="text" 
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search task name, priority, or status..." 
          className="w-full pl-12 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all font-medium"
        />
        {searchValue && (
          <button onClick={() => setSearchValue('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex gap-3 w-full md:w-auto">
        <select 
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="flex-1 md:flex-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 focus:outline-none focus:border-primary transition-all cursor-pointer min-w-[150px]"
        >
          <option>All Priorities</option>
          <option>High Priority</option>
          <option>Medium Priority</option>
          <option>Low Priority</option>
        </select>

        <select 
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="flex-1 md:flex-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 focus:outline-none focus:border-primary transition-all cursor-pointer min-w-[140px]"
        >
          <option value="All">Status: All</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        <button 
          onClick={onClear}
          className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 hover:border-red-100 transition-all active:scale-95"
          title="Clear all filters"
        >
          <X className="w-5 h-5" />
        </button>

        <button 
          onClick={onNewTask}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-blue-600 shadow-lg shadow-primary/20 transition-all active:scale-95 whitespace-nowrap ml-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">New Task</span>
        </button>
      </div>
    </div>
  );
};

export default SearchBar;

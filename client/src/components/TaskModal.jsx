import React, { useState, useEffect } from 'react';
import { X, Calendar, Tag, Layers, BarChart, Users, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

const AVAILABLE_AVATARS = [
  'https://i.pravatar.cc/150?u=1',
  'https://i.pravatar.cc/150?u=2',
  'https://i.pravatar.cc/150?u=3',
  'https://i.pravatar.cc/150?u=4',
  'https://i.pravatar.cc/150?u=5',
  'https://i.pravatar.cc/150?u=6',
];

const TaskModal = ({ isOpen, onClose, task, onSave, mode = 'view' }) => {
  const [formData, setFormData] = useState({
    name: '',
    tag: 'Feature',
    category: 'Web App Redesign',
    priority: 'Medium Priority',
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    status: 'To Do',
    progress: 0,
    assignees: ['https://i.pravatar.cc/150?u=1']
  });

  useEffect(() => {
    if (task) {
      setFormData(task);
    } else {
      setFormData({
        name: '',
        tag: 'Feature',
        category: 'Web App Redesign',
        priority: 'Medium Priority',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        status: 'To Do',
        progress: 0,
        assignees: ['https://i.pravatar.cc/150?u=1']
      });
    }
  }, [task, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: name === 'progress' ? parseInt(value, 10) : value 
    }));
  };

  const toggleAssignee = (avatar) => {
    setFormData(prev => {
      const current = prev.assignees || [];
      const updated = current.includes(avatar)
        ? current.filter(a => a !== avatar)
        : [...current, avatar];
      return { ...prev, assignees: updated };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  const isEditMode = mode === 'create' || mode === 'edit';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="flex justify-between items-center p-6 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-800">
              {mode === 'create' ? 'Create New Task' : mode === 'edit' ? 'Edit Task' : 'Task Details'}
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-5 h-5 text-slate-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Task Name</label>
                {isEditMode ? (
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="What needs to be done?"
                    className="w-full text-lg font-bold text-slate-800 border-b border-slate-200 focus:border-primary focus:ring-0 px-0 py-1 transition-colors placeholder:text-slate-300"
                    required
                  />
                ) : (
                  <p className="text-lg font-bold text-slate-800">{formData.name}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Category</label>
                {isEditMode ? (
                  <input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="e.g. Web App Redesign"
                    className="w-full text-lg font-bold text-slate-800 border-b border-slate-200 focus:border-primary focus:ring-0 px-0 py-1 transition-colors placeholder:text-slate-300"
                  />
                ) : (
                  <p className="text-lg font-bold text-slate-800">{formData.category || 'N/A'}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Tag className="w-4 h-4 text-slate-400" />
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Tag</p>
                    {isEditMode ? (
                      <select name="tag" value={formData.tag} onChange={handleChange} className="w-full text-sm font-semibold border-none p-0 focus:ring-0 cursor-pointer">
                        <option>Feature</option>
                        <option>Bug</option>
                        <option>Optimization</option>
                      </select>
                    ) : <p className="text-sm font-semibold text-slate-700">{formData.tag}</p>}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Date</p>
                    {isEditMode ? (
                      <input
                        type="text"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        placeholder="e.g. Oct 12"
                        className="w-full text-sm font-semibold border-none p-0 focus:ring-0 cursor-pointer text-slate-700"
                      />
                    ) : (
                      <p className="text-sm font-semibold text-slate-700">{formData.date}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-slate-400" />
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Status</p>
                    {isEditMode ? (
                      <select name="status" value={formData.status} onChange={handleChange} className="w-full text-sm font-semibold border-none p-0 focus:ring-0 cursor-pointer">
                        <option>To Do</option>
                        <option>In Progress</option>
                        <option>Done</option>
                      </select>
                    ) : <p className="text-sm font-semibold text-slate-700">{formData.status}</p>}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Layers className="w-4 h-4 text-slate-400" />
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Priority</p>
                    {isEditMode ? (
                      <select name="priority" value={formData.priority} onChange={handleChange} className="w-full text-sm font-semibold border-none p-0 focus:ring-0 cursor-pointer">
                        <option>Low Priority</option>
                        <option>Medium Priority</option>
                        <option>High Priority</option>
                      </select>
                    ) : <p className="text-sm font-semibold text-slate-700">{formData.priority}</p>}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <BarChart className="w-4 h-4 text-slate-400" />
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Progress</p>
                    {isEditMode ? (
                      <input
                        type="range" name="progress" min="0" max="100"
                        value={formData.progress} onChange={handleChange}
                        className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${formData.progress}%` }} />
                        </div>
                        <span className="text-xs font-bold text-slate-500">{formData.progress}%</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-slate-400" />
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Assignees</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {isEditMode ? (
                        AVAILABLE_AVATARS.map((avatar) => {
                          const isSelected = formData.assignees?.includes(avatar);
                          return (
                            <button
                              key={avatar}
                              type="button"
                              onClick={() => toggleAssignee(avatar)}
                              className={`relative w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                                isSelected 
                                  ? 'border-primary ring-2 ring-primary/20 scale-110 z-10' 
                                  : 'border-transparent grayscale opacity-50 hover:opacity-100 hover:grayscale-0'
                              }`}
                            >
                              <img src={avatar} className="w-full h-full rounded-full" alt="" />
                              {isSelected && (
                                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-primary rounded-full border-2 border-white flex items-center justify-center">
                                  <Check className="w-2 h-2 text-white stroke-[3]" />
                                </div>
                              )}
                            </button>
                          );
                        })
                      ) : (
                        <div className="flex -space-x-2">
                          {formData.assignees?.map((a, i) => (
                            <img key={i} src={a} className="w-6 h-6 rounded-full border-2 border-white" alt="" />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
              {mode !== 'create' && (
                <button 
                  type="button"
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this task?')) {
                      onSave(formData, 'delete');
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl font-bold text-red-500 hover:bg-red-50 transition-colors text-sm"
                >
                  Delete Task
                </button>
              )}
              <div className="flex gap-3 ml-auto">
                <button 
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-colors"
                >
                  {isEditMode ? 'Cancel' : 'Close'}
                </button>
                {isEditMode ? (
                  <button 
                    type="submit"
                    className="px-8 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-blue-600 shadow-lg shadow-primary/20 transition-all active:scale-95"
                  >
                    {mode === 'create' ? 'Create Task' : 'Save Changes'}
                  </button>
                ) : (
                  <button 
                    type="button"
                    onClick={() => onSave(formData, 'edit')}
                    className="px-8 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-blue-600 shadow-lg shadow-primary/20 transition-all"
                  >
                    Update
                  </button>
                )}
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TaskModal;

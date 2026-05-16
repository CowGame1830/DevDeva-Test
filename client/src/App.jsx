import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import KanbanBoard from './components/KanbanBoard';
import Pagination from './components/Pagination';
import DailyGraph from './components/DailyGraph';
import TaskModal from './components/TaskModal';
import { fetchTasks, createTask, updateTask, deleteTask } from './api/taskApi';
import { fetchGraphData } from './api/graphApi';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tasks, setTasks] = useState([]);
  const [totalTasks, setTotalTasks] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All Priorities');
  const [statusFilter, setStatusFilter] = useState('All');
  const [graphData, setGraphData] = useState([]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTask, setModalTask] = useState(null);
  const [modalMode, setModalMode] = useState('view');

  const loadTasks = async () => {
    try {
      const data = await fetchTasks({
        search: searchValue,
        priority: priorityFilter,
        status: statusFilter,
        page: currentPage,
        limit: 6
      });
      setTasks(data.tasks);
      setTotalTasks(data.total);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    }
  };

  const loadGraph = async () => {
    try {
      const data = await fetchGraphData();
      setGraphData(data);
    } catch (err) {
      console.error("Failed to fetch graph data", err);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [searchValue, priorityFilter, statusFilter, currentPage]);

  useEffect(() => {
    if (activeTab === 'dashboard') loadGraph();
  }, [activeTab]);

  const handleClearFilters = () => {
    setSearchValue('');
    setPriorityFilter('All Priorities');
    setStatusFilter('All');
    setCurrentPage(1);
  };

  const handleOpenCreateModal = () => {
    setModalTask(null);
    setModalMode('create');
    setIsModalOpen(true);
  };

  const handleOpenViewModal = (task) => {
    setModalTask(task);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const handleSaveTask = async (taskData, overrideMode) => {
    const mode = overrideMode || modalMode;
    try {
      if (mode === 'create') {
        await createTask(taskData);
      } else if (mode === 'delete') {
        await deleteTask(taskData.id);
      } else if (mode === 'edit' || mode === 'view') {
        // If coming from 'view' click, we set mode to edit in modal
        if (overrideMode === 'edit') {
          setModalMode('edit');
          return;
        }
        await updateTask(taskData.id, taskData);
      }
      await loadTasks();
      setIsModalOpen(false);
    } catch (err) {
      console.error("Failed to handle task action", err);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header title={activeTab === 'dashboard' ? 'Project Overview' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} />

        <main className="flex-1 overflow-y-auto p-8">
          {activeTab === 'dashboard' ? (
            <div className="max-w-7xl mx-auto space-y-12">
              <section>
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Task Dashboard</h2>
                    <p className="text-slate-500 mt-1">Manage and track your team tasks efficiently.</p>
                  </div>
                </div>

                <SearchBar
                  searchValue={searchValue}
                  setSearchValue={setSearchValue}
                  priorityFilter={priorityFilter}
                  setPriorityFilter={setPriorityFilter}
                  statusFilter={statusFilter}
                  setStatusFilter={setStatusFilter}
                  onClear={handleClearFilters}
                  onNewTask={handleOpenCreateModal}
                />

                <KanbanBoard tasks={tasks} onTaskClick={handleOpenViewModal} />

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </section>

              <section className="pb-12">
                <DailyGraph data={graphData} />
              </section>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
              <div className="w-20 h-20 bg-slate-100 rounded-3xl mb-4 flex items-center justify-center">
                <span className="text-4xl">🏗️</span>
              </div>
              <h2 className="text-xl font-bold text-slate-600">Coming Soon</h2>
              <p>The {activeTab} page is under construction.</p>
            </div>
          )}
        </main>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        task={modalTask}
        mode={modalMode}
        onSave={handleSaveTask}
      />
    </div>
  );
}

export default App;

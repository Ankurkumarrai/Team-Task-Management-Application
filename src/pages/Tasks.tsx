import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { storage } from '../services/storage';
import { TaskStatus, Priority } from '../types';
import { Plus, Search, Filter, Calendar, Trash2, Bell, BellRing, XCircle } from 'lucide-react';
import { format } from 'date-fns';

export const Tasks = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const projectIdParam = searchParams.get('projectId');
  
  const { user } = useAuth();
  const [tasks, setTasks] = useState(storage.getTasks());
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'ALL'>('ALL');
  const [showModal, setShowModal] = useState(false);
  
  const projects = useMemo(() => storage.getProjects(), []);
  const users = useMemo(() => storage.getUsers(), []);
  const isAdmin = user?.role === 'ADMIN';

  const activeProject = useMemo(() => 
    projects.find(p => p.id === projectIdParam), 
  [projects, projectIdParam]);

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    projectId: projectIdParam || projects[0]?.id || '',
    assignedTo: users[0]?.id || '',
    priority: 'MEDIUM' as Priority,
    deadline: format(new Date(), 'yyyy-MM-dd'),
  });

  const filteredTasks = useMemo(() => {
    let result = tasks;
    
    // Filter by project if parameter exists
    if (projectIdParam) {
      result = result.filter(t => t.projectId === projectIdParam);
    }

    if (!isAdmin) {
      result = result.filter(t => t.assignedTo === user?.id);
    }

    if (statusFilter !== 'ALL') {
      result = result.filter(t => t.status === statusFilter);
    }

    if (searchTerm) {
      result = result.filter(t => 
        t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return result;
  }, [tasks, isAdmin, user?.id, statusFilter, searchTerm, projectIdParam]);

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const task = storage.addTask({
      ...newTask,
      status: 'TODO',
      creatorId: user.id,
      createdAt: new Date().toISOString(),
      deadline: new Date(newTask.deadline).toISOString(),
    });

    setTasks([...tasks, task]);
    setShowModal(false);
  };

  const handleUpdateStatus = (taskId: string, status: TaskStatus) => {
    const updatedTask = storage.updateTask(taskId, { status });
    setTasks(tasks.map(t => t.id === taskId ? updatedTask : t));
  };

  const handleDeleteTask = (taskId: string) => {
    storage.deleteTask(taskId);
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const handleSendAlert = (taskId: string, currentAlert: boolean) => {
    const updatedTask = storage.updateTask(taskId, { isAlerted: !currentAlert });
    setTasks(tasks.map(t => t.id === taskId ? updatedTask : t));
    if (!currentAlert) {
      alert("Alert sent to the team member!");
    }
  };

  return (
    <div className="space-y-6">
      {projectIdParam && activeProject && (
        <div className="bg-indigo-600 text-white p-4 rounded-xl flex items-center justify-between shadow-lg animate-in slide-in-from-top duration-300">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Filter size={20} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-80">Filtering by Project</p>
              <h2 className="text-lg font-extrabold">{activeProject.name}</h2>
            </div>
          </div>
          <button 
            onClick={() => setSearchParams({})}
            className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-colors font-bold text-sm"
          >
            <XCircle size={18} />
            <span>Clear Filter</span>
          </button>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
          <p className="text-slate-500">
            {isAdmin ? 'Manage and assign tasks to your team.' : 'View and update your assigned tasks.'}
          </p>
        </div>
        
        {isAdmin && (
          <button 
            onClick={() => setShowModal(true)}
            className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            <Plus size={20} />
            <span>Create Task</span>
          </button>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter size={18} className="text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="ALL">All Status</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Task</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Project</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Assignee</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Deadline</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredTasks.map((task) => {
                const project = projects.find(p => p.id === task.projectId);
                const assignee = users.find(u => u.id === task.assignedTo);
                
                return (
                  <tr key={task.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="max-w-xs">
                        <p className="text-sm font-semibold text-slate-900 truncate">{task.title}</p>
                        <p className="text-xs text-slate-500 line-clamp-1">{task.description}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                        {project?.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <img src={assignee?.avatar} alt="" className="w-6 h-6 rounded-full" />
                        <span className="text-sm text-slate-600">{assignee?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${
                        task.priority === 'HIGH' ? 'bg-red-50 text-red-700' :
                        task.priority === 'MEDIUM' ? 'bg-amber-50 text-amber-700' :
                        'bg-green-50 text-green-700'
                      }`}>
                        {task.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-sm text-slate-600">
                        <Calendar size={14} className="mr-1.5" />
                        {format(new Date(task.deadline), 'MMM d, yyyy')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className={`w-1.5 h-1.5 rounded-full mr-2 ${
                          task.status === 'DONE' ? 'bg-green-500' :
                          task.status === 'IN_PROGRESS' ? 'bg-blue-500' : 'bg-slate-400'
                        }`} />
                        <select
                          value={task.status}
                          onChange={(e) => handleUpdateStatus(task.id, e.target.value as TaskStatus)}
                          className={`text-xs font-bold px-2 py-1.5 rounded-lg border cursor-pointer outline-none appearance-none hover:bg-white transition-all ${
                            task.status === 'DONE' ? 'bg-green-50 text-green-700 border-green-200' :
                            task.status === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          <option value="TODO">TO DO</option>
                          <option value="IN_PROGRESS">IN PROGRESS</option>
                          <option value="DONE">DONE</option>
                        </select>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1">
                        {isAdmin && (
                          <button 
                            onClick={() => handleSendAlert(task.id, !!task.isAlerted)}
                            title={task.isAlerted ? "Cancel Alert" : "Send Urgent Alert"}
                            className={`p-1.5 rounded-md transition-all ${
                              task.isAlerted 
                                ? 'text-rose-600 bg-rose-50 animate-pulse' 
                                : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
                            }`}
                          >
                            {task.isAlerted ? <BellRing size={18} /> : <Bell size={18} />}
                          </button>
                        )}
                        {!isAdmin && task.isAlerted && (
                          <div className="p-1.5 text-rose-600 animate-bounce" title="Urgent Action Required!">
                            <BellRing size={18} />
                          </div>
                        )}
                        {isAdmin && (
                          <button 
                            onClick={() => handleDeleteTask(task.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredTasks.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    No tasks found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto py-12">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 my-auto">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Create New Task</h2>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g. Design Logo"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Project</label>
                  <select
                    value={newTask.projectId}
                    onChange={(e) => setNewTask({ ...newTask, projectId: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Assign To</label>
                  <select
                    value={newTask.assignedTo}
                    onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    {users.map(u => (
                      <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as Priority })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Deadline</label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={newTask.deadline}
                      onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                      className="w-full px-3 py-2 border-2 border-indigo-100 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-indigo-50/30"
                    />
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

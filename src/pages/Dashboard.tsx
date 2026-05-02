import { useAuth } from '../context/AuthContext';
import { storage } from '../services/storage';
import { 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  Users,
  TrendingUp
} from 'lucide-react';
import { format } from 'date-fns';

export const Dashboard = () => {
  const { user } = useAuth();
  const tasks = storage.getTasks();
  const projects = storage.getProjects();
  const users = storage.getUsers();

  const isAdmin = user?.role === 'ADMIN';
  const myTasks = isAdmin ? tasks : tasks.filter(t => t.assignedTo === user?.id);
  
  const stats = [
    { 
      label: 'Active Projects', 
      value: projects.length, 
      icon: Briefcase, 
      color: 'bg-gradient-to-br from-blue-500 to-indigo-600' 
    },
    { 
      label: isAdmin ? 'Team Throughput' : 'Personal Tasks', 
      value: myTasks.length, 
      icon: CheckCircle2, 
      color: 'bg-gradient-to-br from-emerald-500 to-teal-600' 
    },
    { 
      label: 'In Progress', 
      value: myTasks.filter(t => t.status === 'IN_PROGRESS').length, 
      icon: Clock, 
      color: 'bg-gradient-to-br from-amber-500 to-orange-600' 
    },
    { 
      label: 'Critical Priority', 
      value: myTasks.filter(t => t.priority === 'HIGH' && t.status !== 'DONE').length, 
      icon: AlertTriangle, 
      color: 'bg-gradient-to-br from-rose-500 to-red-600' 
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user?.name}!</h1>
        <p className="text-slate-500">Here's what's happening with your projects today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="text-white" size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Recent Tasks</h2>
              <TrendingUp className="text-slate-400" size={20} />
            </div>
            <div className="divide-y divide-slate-100">
              {myTasks.slice(0, 5).map((task) => {
                const project = projects.find(p => p.id === task.projectId);
                return (
                  <div key={task.id} className="p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-2 h-2 rounded-full ${
                          task.priority === 'HIGH' ? 'bg-red-500' : 
                          task.priority === 'MEDIUM' ? 'bg-amber-500' : 'bg-green-500'
                        }`} />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{task.title}</p>
                          <p className="text-xs text-slate-500">{project?.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                          task.status === 'DONE' ? 'bg-green-100 text-green-700' :
                          task.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-700' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {task.status.replace('_', ' ')}
                        </span>
                        <p className="text-[10px] text-slate-400 mt-1">
                          Due {format(new Date(task.deadline), 'MMM d')}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
              {myTasks.length === 0 && (
                <div className="p-8 text-center text-slate-500">
                  No tasks found.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <Users className="mr-2 text-indigo-500" size={20} />
              Team Members
            </h2>
            <div className="space-y-4">
              {users.map((u) => (
                <div key={u.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">{u.name}</p>
                      <p className="text-xs text-slate-500 capitalize">{u.role.toLowerCase()}</p>
                    </div>
                  </div>
                  <div className={`w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

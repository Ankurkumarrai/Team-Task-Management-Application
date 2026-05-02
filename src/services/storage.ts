import { User, Project, Task } from '../types';
import { MOCK_USERS, MOCK_PROJECTS, MOCK_TASKS } from './mockData';

const STORAGE_KEYS = {
  USERS: 'taskly_users',
  PROJECTS: 'taskly_projects',
  TASKS: 'taskly_tasks',
  AUTH: 'taskly_auth',
};

class StorageService {
  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(MOCK_USERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(MOCK_PROJECTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.TASKS)) {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(MOCK_TASKS));
    }
  }

  constructor() {
    this.init();
  }

  // Users
  getUsers(): User[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  }

  getUserById(id: string): User | undefined {
    return this.getUsers().find(u => u.id === id);
  }

  addUser(user: Omit<User, 'id'> & { password?: string }): User {
    const users = this.getUsers();
    
    // Ensure email is unique
    if (users.some(u => u.email.toLowerCase() === user.email.toLowerCase())) {
      throw new Error('User with this email already exists.');
    }

    const newUser = { 
      ...user, 
      id: Math.random().toString(36).substr(2, 9),
      avatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name.trim()}`
    };
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return newUser;
  }

  updateUser(id: string, updates: Partial<User & { password?: string }>): void {
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
  }

  deleteUser(id: string): void {
    const users = this.getUsers();
    const filtered = users.filter(u => u.id !== id);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(filtered));
    
    // Cleanup tasks assigned to this user
    const tasks = this.getTasks();
    const updatedTasks = tasks.map(t => t.assignedTo === id ? { ...t, assignedTo: '1' } : t);
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(updatedTasks));
  }

  // Projects
  getProjects(): Project[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || '[]');
  }

  addProject(project: Omit<Project, 'id'>): Project {
    const projects = this.getProjects();
    const newProject = { ...project, id: Math.random().toString(36).substr(2, 9) };
    projects.push(newProject);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    return newProject;
  }

  // Tasks
  getTasks(): Task[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS) || '[]');
  }

  getTasksByProjectId(projectId: string): Task[] {
    return this.getTasks().filter(t => t.projectId === projectId);
  }

  addTask(task: Omit<Task, 'id'>): Task {
    const tasks = this.getTasks();
    const newTask = { ...task, id: Math.random().toString(36).substr(2, 9) };
    tasks.push(newTask);
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    return newTask;
  }

  updateTask(taskId: string, updates: Partial<Task>): Task {
    const tasks = this.getTasks();
    const index = tasks.findIndex(t => t.id === taskId);
    if (index === -1) throw new Error('Task not found');
    tasks[index] = { ...tasks[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    return tasks[index];
  }

  deleteTask(taskId: string): void {
    const tasks = this.getTasks();
    const filtered = tasks.filter(t => t.id !== taskId);
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(filtered));
  }
}

export const storage = new StorageService();

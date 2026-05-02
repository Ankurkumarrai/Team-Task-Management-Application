export type Role = 'ADMIN' | 'MEMBER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  projectId: string;
  assignedTo: string; // User ID
  creatorId: string; // User ID
  deadline: string;
  createdAt: string;
  isAlerted?: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  managerId: string; // User ID
  teamMembers: string[]; // User IDs
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

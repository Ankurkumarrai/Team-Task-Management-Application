import { User, Project, Task } from '../types';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'System Admin',
    email: 'admin@taskly.com',
    role: 'ADMIN',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
  },
  {
    id: '2',
    name: 'Ankur',
    email: 'ankur@taskly.com',
    role: 'MEMBER',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ankur',
  },
  {
    id: '3',
    name: 'Akash',
    email: 'akash@taskly.com',
    role: 'MEMBER',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Akash',
  },
  {
    id: '4',
    name: 'Chandrakant',
    email: 'chandrakant@taskly.com',
    role: 'MEMBER',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chandrakant',
  },
  {
    id: '5',
    name: 'Binish',
    email: 'binish@taskly.com',
    role: 'MEMBER',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Binish',
  },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Corporate Website',
    description: 'Developing a modern home website for our main brand.',
    managerId: '1',
    teamMembers: ['1', '2', '3', '4', '5'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'p2',
    name: 'Mobile Ecosystem',
    description: 'Full-scale app development for iOS and Android platforms.',
    managerId: '1',
    teamMembers: ['1', '2', '4'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'p3',
    name: 'Blockchain Ledger',
    description: 'Implementing decentralized blockchain technology for secure transactions.',
    managerId: '1',
    teamMembers: ['1', '3', '5'],
    createdAt: new Date().toISOString(),
  },
];

export const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Make Home Website Design',
    description: 'Crafting a stunning UI/UX for the company landing page.',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    projectId: 'p1',
    assignedTo: '2', // Ankur
    creatorId: '1',
    deadline: new Date(Date.now() + 86400000 * 3).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: 't2',
    title: 'Mobile App Development',
    description: 'Building the core architecture for the new mobile application.',
    status: 'TODO',
    priority: 'HIGH',
    projectId: 'p2',
    assignedTo: '4', // Chandrakant
    creatorId: '1',
    deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: 't3',
    title: 'Blockchain Smart Contracts',
    description: 'Developing and auditing smart contracts for the ledger system.',
    status: 'TODO',
    priority: 'MEDIUM',
    projectId: 'p3',
    assignedTo: '3', // Akash
    creatorId: '1',
    deadline: new Date(Date.now() + 86400000 * 10).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: 't4',
    title: 'App API Integration',
    description: 'Connecting the mobile app with our cloud backend services.',
    status: 'DONE',
    priority: 'MEDIUM',
    projectId: 'p2',
    assignedTo: '5', // Binish
    creatorId: '1',
    deadline: new Date(Date.now() - 86400000 * 2).toISOString(),
    createdAt: new Date().toISOString(),
  },
];

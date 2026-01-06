
// Fix: Import React to resolve 'Cannot find namespace React' for React.ReactNode
import React from 'react';

export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export enum Status {
  TODO = 'To Do',
  IN_PROGRESS = 'In Progress',
  DONE = 'Done'
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assignee: {
    name: string;
    avatar: string;
  };
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}
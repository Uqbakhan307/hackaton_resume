// Authentication utilities using LocalStorage

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  jobTitle: string;
  skills: string;
  summary: string;
  createdAt: string;
  updatedAt: string;
}

const USERS_KEY = 'resume_builder_users';
const CURRENT_USER_KEY = 'resume_builder_current_user';
const RESUMES_KEY = 'resume_builder_resumes';

// Generate unique ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// User Management
export const getUsers = (): User[] => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveUsers = (users: User[]): void => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const registerUser = (name: string, email: string, password: string): { success: boolean; message: string } => {
  const users = getUsers();
  
  if (users.find(u => u.email === email)) {
    return { success: false, message: 'Email already registered' };
  }

  const newUser: User = {
    id: generateId(),
    name,
    email,
    password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);
  
  return { success: true, message: 'Registration successful' };
};

export const loginUser = (email: string, password: string): { success: boolean; message: string; user?: User } => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return { success: false, message: 'Invalid email or password' };
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  return { success: true, message: 'Login successful', user };
};

export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const logoutUser = (): void => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

// Resume Management
export const getResumes = (): Resume[] => {
  const resumes = localStorage.getItem(RESUMES_KEY);
  return resumes ? JSON.parse(resumes) : [];
};

export const saveResumes = (resumes: Resume[]): void => {
  localStorage.setItem(RESUMES_KEY, JSON.stringify(resumes));
};

export const getUserResumes = (userId: string): Resume[] => {
  const resumes = getResumes();
  return resumes.filter(r => r.userId === userId);
};

export const createResume = (userId: string, title: string, jobTitle: string, skills: string, summary: string): Resume => {
  const resumes = getResumes();
  
  const newResume: Resume = {
    id: generateId(),
    userId,
    title,
    jobTitle,
    skills,
    summary,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  resumes.push(newResume);
  saveResumes(resumes);
  
  return newResume;
};

export const updateResume = (id: string, updates: Partial<Resume>): Resume | null => {
  const resumes = getResumes();
  const index = resumes.findIndex(r => r.id === id);
  
  if (index === -1) return null;

  resumes[index] = {
    ...resumes[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };

  saveResumes(resumes);
  return resumes[index];
};

export const deleteResume = (id: string): boolean => {
  const resumes = getResumes();
  const filtered = resumes.filter(r => r.id !== id);
  
  if (filtered.length === resumes.length) return false;
  
  saveResumes(filtered);
  return true;
};

export const getResumeById = (id: string): Resume | null => {
  const resumes = getResumes();
  return resumes.find(r => r.id === id) || null;
};

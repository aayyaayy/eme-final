import { User } from '@/types';

const USER_KEY = 'hawza_user';

export function getUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export function setUser(user: User): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function logout(): void {
  localStorage.removeItem(USER_KEY);
}

export function isLoggedIn(): boolean {
  return !!getUser();
}

export function mockLogin(email: string, password: string): User | null {
  if (!email || !password) return null;
  const user: User = {
    id: 'u-' + Date.now(),
    name: email.split('@')[0],
    email,
    role: 'student',
    level: 'intermediate',
    joinedAt: new Date().toISOString(),
    bio: 'طالب في الحوزة العلمية الرقمية',
  };
  setUser(user);
  return user;
}

export function mockRegister(name: string, email: string, password: string, role: User['role']): User {
  const user: User = {
    id: 'u-' + Date.now(),
    name,
    email,
    role,
    level: 'beginner',
    joinedAt: new Date().toISOString(),
    bio: '',
  };
  setUser(user);
  return user;
}

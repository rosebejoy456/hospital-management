import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'doctor' | 'nurse' | 'receptionist' | 'pharmacist' | 'lab_tech' | 'patient';
  avatar?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  private readonly MOCK_USERS: { credentials: LoginCredentials; user: User; token: string }[] = [
    {
      credentials: { email: 'admin@quantum.health', password: 'admin123' },
      user: { id: 1, name: 'Dr. Alex Quantum', email: 'admin@quantum.health', role: 'admin' },
      token: 'mock-jwt-admin-token-xyz'
    },
    {
      credentials: { email: 'doctor@quantum.health', password: 'doctor123' },
      user: { id: 2, name: 'Dr. Sarah Chen', email: 'doctor@quantum.health', role: 'doctor' },
      token: 'mock-jwt-doctor-token-xyz'
    },
    {
      credentials: { email: 'nurse@quantum.health', password: 'nurse123' },
      user: { id: 3, name: 'Nurse Maria Santos', email: 'nurse@quantum.health', role: 'nurse' },
      token: 'mock-jwt-nurse-token-xyz'
    },
    {
      credentials: { email: 'patient@quantum.health', password: 'patient123' },
      user: { id: 4, name: 'John Doe', email: 'patient@quantum.health', role: 'patient' },
      token: 'mock-jwt-patient-token-xyz'
    }
  ];

  constructor(private router: Router) {
    const stored = localStorage.getItem('qhos_user');
    if (stored) {
      this.currentUserSubject.next(JSON.parse(stored));
    }
  }

  login(credentials: LoginCredentials): Promise<{ success: boolean; message?: string }> {
    return new Promise(resolve => {
      setTimeout(() => {
        const match = this.MOCK_USERS.find(
          u => u.credentials.email === credentials.email && u.credentials.password === credentials.password
        );
        if (match) {
          localStorage.setItem('qhos_token', match.token);
          localStorage.setItem('qhos_user', JSON.stringify(match.user));
          this.currentUserSubject.next(match.user);
          resolve({ success: true });
        } else {
          resolve({ success: false, message: 'Invalid credentials. Try admin@quantum.health / admin123' });
        }
      }, 1500);
    });
  }

  logout(): void {
    localStorage.removeItem('qhos_token');
    localStorage.removeItem('qhos_user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('qhos_token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
}

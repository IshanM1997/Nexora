import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type UserRole = 'admin' | 'user' | null;

export interface AuthUser {
  name: string;
  role: UserRole;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSubject = new BehaviorSubject<AuthUser | null>(null);
  user$: Observable<AuthUser | null> = this.userSubject.asObservable();

  get currentUser(): AuthUser | null { return this.userSubject.value; }
  get isLoggedIn(): boolean          { return !!this.userSubject.value; }
  get isAdmin(): boolean             { return this.userSubject.value?.role === 'admin'; }

  loginAsUser(): void  { this.userSubject.next({ name: 'Jane User',  role: 'user'  }); }
  loginAsAdmin(): void { this.userSubject.next({ name: 'Admin Alex', role: 'admin' }); }
  logout(): void       { this.userSubject.next(null); }
}

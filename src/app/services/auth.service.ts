import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

export interface User {
  id: number;
  username: string;
  email: string;
  phone: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  // Mock database de usuários
  private users: Array<User & { password: string }> = [
    { id: 1, username: 'admin', email: 'admin@gestao.com', phone: '51999999999', password: 'admin123' }
  ];

  constructor() {
    // Verificar se há usuário salvo no localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUserSubject.next(JSON.parse(savedUser));
    }
  }

  login(username: string, password: string): Observable<{ success: boolean; message?: string; user?: User }> {
    const user = this.users.find(u => u.username === username && u.password === password);
    
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      this.currentUserSubject.next(userWithoutPassword);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      
      return of({ 
        success: true, 
        user: userWithoutPassword 
      }).pipe(delay(500));
    }
    
    return of({ 
      success: false, 
      message: 'Usuário ou senha inválidos' 
    }).pipe(delay(500));
  }

  register(username: string, email: string, phone: string, password: string): Observable<{ success: boolean; message: string }> {
    // Verificar se usuário já existe
    const userExists = this.users.find(u => u.username === username || u.email === email);
    
    if (userExists) {
      return of({ 
        success: false, 
        message: 'Usuário ou e-mail já cadastrado' 
      }).pipe(delay(500));
    }
    
    // Criar novo usuário
    const newUser = {
      id: this.users.length + 1,
      username,
      email,
      phone,
      password
    };
    
    this.users.push(newUser);
    
    return of({ 
      success: true, 
      message: 'Usuário cadastrado com sucesso!' 
    }).pipe(delay(500));
  }

  resetPassword(email: string, newPassword: string): Observable<{ success: boolean; message: string }> {
    const user = this.users.find(u => u.email === email);
    
    if (user) {
      user.password = newPassword;
      return of({ 
        success: true, 
        message: 'Senha alterada com sucesso!' 
      }).pipe(delay(500));
    }
    
    return of({ 
      success: false, 
      message: 'E-mail não encontrado' 
    }).pipe(delay(500));
  }

  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
}

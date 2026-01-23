import { Injectable } from '@angular/core';
import { User } from '../models/user-model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  // Guardamos el usuario actual en una variable simple en lugar de BehaviorSubject
  private currentUser: User | null = null;
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
    }
  }

  // Login real usando Promesas
 async login(email: string, password: string): Promise<User> {
  try {
    // Petición al backend real
    const res = await this.http.post<any>(`${this.apiUrl}/login`, { email, password }).toPromise();
    
    // Si el backend devuelve un array (como se ve en tu consola), tomamos el primero
    const user = Array.isArray(res) ? res[0] : res;

    if (user && user.id) {
      localStorage.setItem('user', JSON.stringify(user));
      this.currentUser = user;
      return user;
    } else {
      throw new Error('Usuario no encontrado');
    }
  } catch (error) {
    console.error('Error en login:', error);
    throw error;
  }
}

  // Método para obtener el usuario actual de forma síncrona
  getUser(): User | null {
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUser = null;
  }
}
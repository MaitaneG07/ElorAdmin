import { Injectable } from '@angular/core';
import { User } from '../models/user-model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {


 
  private apiUrl = 'http://localhost:3000'; 

  constructor() {} // Quitamos el HttpClient para no usar RxJS

  // Obtener usuarios
  async obtenerTodos(): Promise<any> {
    const response = await fetch(`${this.apiUrl}/users`);
    return await response.json();
  }

  async obtenerPorId(id: number): Promise<any> {
    const response = await fetch(`${this.apiUrl}/users/${id}`);
    if (!response.ok) {
      throw new Error('Error al obtener usuario');
    }
    return await response.json();
  }

  // Borrar usuario
  async borrar(id: number): Promise<any> {
    await fetch(`${this.apiUrl}/users/${id}`, { method: 'DELETE' });
  }

   async obterHorarios(id: number): Promise<any> {
    // Importante: añadimos /api delante porque así está en tu server.js
    const response = await fetch(`${this.apiUrl}/api/horarios/${id}`);
    if (!response.ok) throw new Error('Error al obtener horarios');
    return await response.json();
  }

  // ACTUALIZAR (El que necesitabas)
  async actualizar(id: number, datos: any): Promise<any> {
    const response = await fetch(`${this.apiUrl}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    if (!response.ok) throw new Error('Error al actualizar');
    return await response.json();
  }

  // Guardar nuevo
  async guardar(nuevoAdmin: User): Promise<any> {
    const adminConClave = { ...nuevoAdmin, password: '123456' };
    const response = await fetch(`${this.apiUrl}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(adminConClave)
    });
    return await response.json();
  }
}
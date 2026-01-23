import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Data {

  constructor(private http: HttpClient) {}

  // Estos métodos leerán tus archivos JSON o tu futura API
  getEstadisticas() {
    return {
      totalAlumnos: 450,    // Datos de prueba basándonos en tu SQL
      totalProfesores: 85,
      totalReunionesHoy: 12
    };
  }
}


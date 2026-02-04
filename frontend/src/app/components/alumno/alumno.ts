import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UsuarioService } from '../../services/usuarios';

@Component({
  selector: 'app-alumno',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alumno.html',
  styleUrl: './alumno.css'
})
export class AlumnoComponent implements OnInit {
  alumno: any = null;
  cargando: boolean = true;
  mostrarHorarios: boolean = false;
  horarios: any[] = [];
  cargandoHorarios: boolean = false;

  // Días y sesiones para la tabla de horarios
  diasSemana = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES'];
  sesiones = [1, 2, 3, 4, 5, 6];

  constructor(
    private usuarioService: UsuarioService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarDatosAlumno();
  }

  async cargarDatosAlumno() {
    const userData = localStorage.getItem('user');
    
    if (userData) {
      const user = JSON.parse(userData);
      
      try {
        this.alumno = await this.usuarioService.obtenerPorId(user.id);
        this.cargando = false;
        this.cdr.detectChanges();
      } catch (error) {
        console.error('Error al cargar datos del alumno:', error);
        this.alumno = user;
        this.cargando = false;
        this.cdr.detectChanges();
      }
    } else {
      console.error('No hay datos de usuario en localStorage');
      this.cargando = false;
      this.cdr.detectChanges();
    }
  }

  async toggleHorarios() {
    this.mostrarHorarios = !this.mostrarHorarios;
    
    // Si vamos a mostrar horarios y aún no los hemos cargado
    if (this.mostrarHorarios && this.horarios.length === 0) {
      await this.cargarHorarios();
    }
    
    this.cdr.detectChanges();
  }

  async cargarHorarios() {
    this.cargandoHorarios = true;
    this.cdr.detectChanges();
    
    try {
      const response = await fetch(`http://localhost:3000/api/horarios/alumno/${this.alumno.id}`);
      this.horarios = await response.json();
      console.log('Horarios del alumno:', this.horarios);
    } catch (error) {
      console.error('Error al cargar horarios:', error);
    } finally {
      this.cargandoHorarios = false;
      this.cdr.detectChanges();
    }
  }

  obtenerClase(dia: string, hora: number): any {
    return this.horarios.find(h => h.dia === dia && h.hora === hora);
  }

  obtenerIniciales(): string {
    if (!this.alumno) return '??';
    const nombre = this.alumno.nombre?.[0] || '';
    const apellido = this.alumno.apellidos?.[0] || '';
    return (nombre + apellido).toUpperCase();
  }

  formatearFecha(fecha: string): string {
    if (!fecha) return 'No disponible';
    const date = new Date(fecha);
    return date.toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }
}
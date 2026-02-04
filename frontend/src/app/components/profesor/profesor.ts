import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 1. IMPORTANTE: Necesario para [(ngModel)]
import { UsuarioService } from '../../services/usuarios';
import { TranslatePipe } from "../../pipe/translate-pipe";

@Component({
  selector: 'app-profesor',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe], // 2. AÑADIDO FormsModule aquí
  templateUrl: './profesor.html',
  styleUrls: ['./profesor.css']
})
export class Profesor implements OnInit {


  // Variables para el buscador
  listaTodosUsuarios: any[] = [];
  usuariosFiltrados: any[] = [];
  filtroBusqueda: string = ''; // Esta es la que usa el input
  filtroTipoUser: string = 'todos';
  usuarioSeleccionado: any = null; // Variable para el modal
  mostrarModal: boolean = false;

  // Datos del usuario logueado
  user: any = null;
  horarios: any[] = [];
  cargando: boolean = true;
  
  // Configuración de la tabla de horarios
  diasSemana = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES'];
  sesiones = [1, 2, 3, 4, 5, 6]; 

  constructor(
    private userService: UsuarioService, 
    private cdRef: ChangeDetectorRef
  ) {}

  async ngOnInit(): Promise<void> {
    this.cargando = true;
    
    // 1. Obtener usuario del localStorage
    let userData = localStorage.getItem('user'); 
    
    if (!userData) {
      await new Promise(resolve => setTimeout(resolve, 100));
      userData = localStorage.getItem('user');
    }

    if (userData) {
      this.user = JSON.parse(userData);
      
      // 2. Cargar datos según el rol (Tipo 3: Profesor, Tipo 4: Alumno)
      // Ambos suelen tener horario y acceso al directorio
      const promesas = [];
      
      if (this.user.tipo_id == 3 || this.user.tipo_id == '3' || this.user.tipo_id == 4 || this.user.tipo_id == '4') {
        promesas.push(this.cargarHorarios(this.user.id));
        promesas.push(this.cargarListaDirectorio());
      }
      
      // Esperamos a que todas las cargas finalicen
      await Promise.all(promesas);
    }
    
    this.cargando = false;
    this.cdRef.detectChanges(); 
  }

  async cargarListaDirectorio() {
    try {
      const users = await this.userService.obtenerTodos();
      // Filtramos para que no aparezca el usuario logueado en la lista (opcional)
      this.listaTodosUsuarios = users.filter((u: any) => 
        (u.tipo_id == 3 || u.tipo_id == 4) && u.id !== this.user?.id
      );
      this.usuariosFiltrados = [...this.listaTodosUsuarios];
    } catch (error) {
      console.error("Error al cargar el directorio", error);
    }
  }

  async cargarHorarios(id: number) {
    try {
      const res = await this.userService.obterHorarios(id);
      this.horarios = [...res];
      console.log("Horarios cargados:", this.horarios);
    } catch (e) {
      console.error("Error al cargar horarios:", e);
    }
  }

  // Lógica del buscador
  buscarUsuarios() {
    if (!this.filtroBusqueda.trim() && this.filtroTipoUser === 'todos') {
      this.usuariosFiltrados = [...this.listaTodosUsuarios];
      return;
    }

    this.usuariosFiltrados = this.listaTodosUsuarios.filter(u => {
      const nombreCompleto = `${u.nombre} ${u.apellidos}`.toLowerCase();
      const coincideNombre = nombreCompleto.includes(this.filtroBusqueda.toLowerCase());
      
      const coincideTipo = this.filtroTipoUser === 'todos' || 
                           u.tipo_id.toString() === this.filtroTipoUser;
      
      return coincideNombre && coincideTipo;
    });
  }

  obtenerClase(dia: string, hora: number) {
    return this.horarios.find(h => h.dia === dia && h.hora === hora);
  }

  contactarUser(u: any) {
    this.usuarioSeleccionado = u;
    this.mostrarModal = true;
    this.cdRef.detectChanges();
  }

  cerrarModal() {
  this.mostrarModal = false;
  this.usuarioSeleccionado = null;
}
}
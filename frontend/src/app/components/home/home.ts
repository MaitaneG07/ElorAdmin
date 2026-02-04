import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { User } from '../../models/user-model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../../services/usuarios';
import { ChangeDetectorRef } from '@angular/core'; // 1. Importa esto
import { Profesor } from '../profesor/profesor';
import { AlumnoComponent } from '../alumno/alumno';
import { TranslatePipe } from "../../pipe/translate-pipe";



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, Profesor, AlumnoComponent, TranslatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit { // Aquí se exige el ngOnInit

 
  user: User | null = null;
  administradores: User[] = []; 
  mostrarForm = false;
  protected readonly String = String;
  mostrarBuscar: boolean = false;
  textoBusqueda: string = '';
  

  nuevoAdmin: Partial<User> = {
    nombre: '',
    apellidos: '',
    email: '',
    tipo_id: '4' 
  };


    admin: any;
    adminAEditar: any = null;


  

  constructor(
    private usuarioService: UsuarioService, // Usamos tu servicio
    private router: Router,
    private cdr: ChangeDetectorRef,
    
  ) {}

  // ESTA ES LA FUNCIÓN QUE FALTABA O ESTABA MAL ESCRITA
  ngOnInit(): void {
    const data = localStorage.getItem('user');
    if (data) {
      const parsedUser = JSON.parse(data);
      this.user = {
        ...parsedUser,
        tipo_id: String(parsedUser.tipo_id)
      } as User;

      // Solo cargamos la lista si es God (1) o Admin (2)
      if (this.user.tipo_id === '1' || this.user.tipo_id === '2') {
        this.cargarUsuariosBD();
      }
    }
 }

 prepararEdicion(admin: any) {
  // Creamos una copia para no modificar la tabla en tiempo real hasta guardar
  this.adminAEditar = { ...admin };
}

 async guardarEdicion() {
    if (!this.adminAEditar) return;

    try {
      // Llamamos al método que usa fetch
      await this.usuarioService.actualizar(this.adminAEditar.id, this.adminAEditar);
      
      this.adminAEditar = null; // Cerramos el modal
      alert("Usuario actualizado correctamente");
      
      // Recargamos la lista (asumo que tienes esta función)
      this.cargarUsuariosBD(); 
    } catch (error) {
      console.error("Error:", error);
      alert("No se pudo guardar");
    }
  }

 
 
 async cargarUsuariosBD() {
  try {
    const res: any = await this.usuarioService.obtenerTodos();
    console.log("1. Lo que llega del Service:", res); // Mira si aquí ves el tipo_id

    if (res) {
      this.administradores = res.map((u: any) => {
        // Log individual para ver si el campo existe en la fila
        console.log(`Usuario: ${u.nombre}, ID_Tipo:`, u.tipo_id); 
        
        return {
          ...u,
          // Forzamos a string. Si u.tipo_id es undefined, pondrá '0'
          tipo_id: u.tipo_id !== undefined && u.tipo_id !== null ? String(u.tipo_id).trim() : '0'
        };
      });
      
      console.log("2. Array final procesado:", this.administradores);
      this.cdr.detectChanges();
    }
  } catch (err) {
    console.error("Error crítico:", err);
  }
}

  async guardarAdmin() {
    if (this.nuevoAdmin.nombre && this.nuevoAdmin.email) {
      try {
        // Llamamos a la lógica de tu servicio
        await this.usuarioService.guardar(this.nuevoAdmin as User);
        await this.cargarUsuariosBD(); // Recarga automática
        this.nuevoAdmin = { nombre: '', apellidos: '', email: '', tipo_id: '4' };
        this.mostrarForm = false;
        alert('Usuario guardado correctamente.');
      } catch (error) {
        console.error('Error al guardar:', error);
      }
    }
  }

 async borrarAdmin(id: number) {
  const adminABorrar = this.administradores.find(a => a.id === id);

  // Verificamos el valor real
  if (adminABorrar?.tipo_id === '1') {
    alert("Acción bloqueada: No puedes eliminar a un usuario God.");
    return;
  }

  if (confirm('¿Seguro que quieres eliminar este usuario?')) {
    try {
      await this.usuarioService.borrar(id);
      this.cargarUsuariosBD();
    } catch (error) {
      console.error(error);
    }
  }
}

  logout() {
    localStorage.removeItem('user');
    this.user = null;
    this.router.navigate(['/login']); // Redirección corregida
  }
}


import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth'; // Usamos tu nueva clase Auth ajustada

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  usuario = { email: '', password: '' };
  errorMessage: any;

  // Cambiamos UsuarioService por Auth
  constructor(private authService: Auth, private router: Router) {}

  async onSubmit() {
    console.log("Enviando a login:", this.usuario);
    
    try {
      // Llamamos al nuevo método login que ya devuelve el usuario real de la DB
      // No hace falta comprobar Array.isArray porque el servicio ya devuelve el objeto directo
      const res = await this.authService.login(this.usuario.email, this.usuario.password);
      
      console.log("Respuesta del servidor:", res);

      if (res && res.id !== undefined) {
        // El guardado en localStorage ya lo hace tu servicio Auth, pero lo mantenemos por si acaso
        alert('Bienvenido ' + (res.nombre || res.email)); 
        
        // Redirigimos al Inicio. Allí el ngOnInit reconocerá el tipo_id (1,2,3,4)
        this.router.navigate(['/home']); 
      } else {
        alert('Credenciales incorrectas en la base de datos eduelorrieta');
      }
    } catch (err) {
      console.error("Error de conexión con el backend:", err);
      alert('No se pudo conectar con el servidor Node.js o credenciales incorrectas');
    }
  }
}
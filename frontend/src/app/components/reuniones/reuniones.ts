import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit , inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuarios';
import { TranslateService } from '@ngx-translate/core';
import { TranslatePipe } from "../../pipe/translate-pipe";


declare var L: any;

interface CentroEducativo {
  NOM: string; DTITUC: string; DTERRE: string; DMUNIC: string;
  DOMI: string; LATITUD: string; LONGITUD: string;
}

@Component({
  selector: 'app-reuniones',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './reuniones.html',
  styleUrl: './reuniones.css',
})
export class Reuniones implements OnInit {
 nuevaReunion = {
  alumno_id: '',
  fecha: '',
  hora: '',
  observaciones: ''
};

listaDias= ["schedule.days.mon","schedule.days.tue","schedule.days.wed","schedule.days.thu","schedule.days.fri"];
listaAlumnos: any[] = []; // Array donde guardaremos los alumnos de la DB


mitranslate: TranslateService = inject(TranslateService)
//podemos utilizar el constructor o injectar el servicio
translatetext(lang: string) {
  console.log('traduciendo');
this.mitranslate.use(lang);
}


  map: any;
  marker: any;
  centroSeleccionado: any = null;
  user: any;
  cargando: boolean = true;

  // Datos
  centros: CentroEducativo[] = [];
  centrosFiltrados: CentroEducativo[] = [];
  reunionesProfesor: any[] = [];

  // Filtros y paginación
  titularidades: string[] = [];
  territorios: string[] = [];
  municipios: string[] = [];
  filtroTituc = ''; filtroTerre = ''; filtroMunic = '';
  paginaActual: number = 1; itemsPorPagina: number = 10;
  mostrarFormularioCrear: boolean = false;

 

  constructor(
    public translateService: TranslateService,
    private http: HttpClient, 
    private cdr: ChangeDetectorRef,
    private usuarioService: UsuarioService
  ) {}

  async ngOnInit() {
  // 1. Recuperar usuario del localStorage
  const userData = localStorage.getItem('user');
  if (userData) {
    this.user = JSON.parse(userData);
  }

  // 2. Lógica de carga según el tipo de usuario
  if (this.user?.tipo_id == 3 || this.user?.tipo_id == '3') {
    // TIPO 3 (Profesor): Carga reuniones, alumnos Y centros educativos
    await this.cargarReuniones();
    await this.cargarAlumnos();
    this.cargarCentrosJSON(); // ← AÑADIR ESTA LÍNEA
    
  } else if (this.user?.tipo_id == 4 || this.user?.tipo_id == '4') {
    // TIPO 4 (Alumno): Solo carga reuniones
    await this.cargarReuniones();
    
  } else {
    // Admin/God: Solo carga centros educativos
    this.cargarCentrosJSON();
  }

  this.cargando = false;
  this.cdr.detectChanges();
}
  async cargarAlumnos() {
  try {
    // Usamos el servicio que ya tienes para obtener todos los usuarios
    const usuarios = await this.usuarioService.obtenerTodos();
    
    // Filtramos para quedarnos solo con los de tipo_id 4 (Alumnos)
    // También podrías ordenarlos alfabéticamente
    this.listaAlumnos = usuarios
      .filter((u: any) => u.tipo_id == 4 || u.tipo_id == '4')
      .sort((a: any, b: any) => a.nombre.localeCompare(b.nombre));
      
    console.log("Alumnos cargados para el desplegable:", this.listaAlumnos);
  } catch (error) {
    console.error("Error al cargar alumnos:", error);
  }
}

  
  async cargarReuniones() {
  if (!this.user || !this.user.id) {
    console.warn("No hay ID de usuario para cargar reuniones");
    return;
  }

  try {
    const response = await fetch(`http://localhost:3000/api/reuniones/profesor/${this.user.id}`);
    
    if (response.ok) {
      const datos = await response.json();
      
      // IMPORTANTE: Asignamos ANTES de forzar la detección de cambios
      this.reunionesProfesor = [...datos];
      
      console.log('Reuniones recibidas del servidor:', this.reunionesProfesor);
      
      // Forzamos la detección de cambios DESPUÉS de asignar
      this.cdr.detectChanges();
    } else {
      console.error('Error en la respuesta del servidor:', response.statusText);
    }
  } catch (error) {
    console.error('Error de red al cargar reuniones:', error);
  }
}


  async verDetalles(centro: CentroEducativo) {
    // 1. Asignamos el centro. Esto activa el @if en el HTML y crea el div 'mapa-leaflet'
    this.centroSeleccionado = centro;

    // 2. Extraemos y parseamos las coordenadas
    // Nota: Según tu configuración, LONGITUD es Latitud y LATITUD es Longitud
    const lat = parseFloat(centro.LONGITUD);
    const lng = parseFloat(centro.LATITUD);

    if (isNaN(lat) || isNaN(lng)) {
      console.error("Error: Coordenadas no válidas para", centro.NOM);
      return;
    }

    // 3. Forzamos a Angular a detectar el cambio para que el HTML se actualice
    this.cdr.detectChanges();

    // 4. Pausa asíncrona: Esperamos 50ms para asegurar que el DOM ha renderizado el div del mapa
    // Sin este await, Leaflet daría el error: "Map container not found"
    await new Promise(resolve => setTimeout(resolve, 50));

    // 5. Llamamos a la lógica de inicialización del mapa
    this.inicializarMapa(lat, lng, centro.NOM);
  }

  // Método auxiliar para la lógica de Leaflet
  private inicializarMapa(lat: number, lng: number, nombre: string) {
    // Si ya existe una instancia del mapa, la destruimos para evitar conflictos
    if (this.map) {
      this.map.remove();
    }

    // Inicializamos el mapa en el elemento 'mapa-leaflet'
    this.map = L.map('mapa-leaflet').setView([lat, lng], 16);

    // Añadimos la capa de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);

    // Añadimos el marcador con un popup descriptivo
    this.marker = L.marker([lat, lng])
      .addTo(this.map)
      .bindPopup(`<b>${nombre}</b>`)
      .openPopup();

    // Re-calculamos el tamaño del mapa para evitar errores de renderizado (cuadros grises)
    setTimeout(() => {
      this.map.invalidateSize();
    }, 100);
  }


  async cargarReunionesProfesor() {
    try {
      // Llamada al endpoint de reuniones del backend
      const res = await fetch(`http://localhost:3000/api/reuniones/profesor/${this.user.id}`);
      this.reunionesProfesor = await res.json();
    } catch (e) {
      console.error("Error cargando reuniones:", e);
    }
  }

  cargarCentrosJSON() {
    this.http.get<{ CENTROS: CentroEducativo[] }>('assets/data/centros.json').subscribe({
      next: (res) => {
        this.centros = res.CENTROS;
        this.centrosFiltrados = [...this.centros];
        this.titularidades = [...new Set(this.centros.map(c => c.DTITUC))];
        this.cdr.detectChanges();
      }
    });
  }

  async crearReunion() {
  // Validación básica
  if (!this.nuevaReunion.alumno_id || !this.nuevaReunion.fecha || !this.nuevaReunion.hora) {
    alert('Por favor, completa todos los campos obligatorios');
    return;
  }

  try {
    const datosReunion = {
      profesor_id: this.user.id,
      alumno_id: this.nuevaReunion.alumno_id,
      fecha: this.nuevaReunion.fecha,
      hora: this.nuevaReunion.hora,
      observaciones: this.nuevaReunion.observaciones || '',
      estado: 'pendiente'
    };

    const response = await fetch('http://localhost:3000/api/reuniones', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datosReunion)
    });

    if (response.ok) {
      const resultado = await response.json();
      console.log('Reunión creada exitosamente:', resultado);
      
      // Resetear el formulario
      this.nuevaReunion = {
        alumno_id: '',
        fecha: '',
        hora: '',
        observaciones: ''
      };
      
      // Ocultar el formulario
      this.mostrarFormularioCrear = false;
      
      // Recargar reuniones
      await this.cargarReuniones();
      
      // Mensaje de éxito
      alert('✅ Reunión creada correctamente');
      
    } else {
      const error = await response.json();
      console.error('Error del servidor:', error);
      alert('❌ Error al crear la reunión: ' + (error.message || 'Error desconocido'));
    }
    
  } catch (error) {
    console.error('Error de red al crear reunión:', error);
    alert('❌ Error de conexión. Verifica que el servidor esté activo.');
  }
}


  aplicarFiltros() {
    this.centrosFiltrados = this.centros.filter(c => {
      return (this.filtroTituc === '' || c.DTITUC === this.filtroTituc) &&
             (this.filtroTerre === '' || c.DTERRE === this.filtroTerre) &&
             (this.filtroMunic === '' || c.DMUNIC === this.filtroMunic);
    });
    this.territorios = [...new Set(this.centrosFiltrados.map(c => c.DTERRE))];
    this.municipios = [...new Set(this.centrosFiltrados.map(c => c.DMUNIC))];
    this.paginaActual = 1;
    this.cdr.detectChanges();
  }

  cambiarPagina(p: number) { this.paginaActual = p; }

  get totalPaginas(): number { return Math.ceil(this.centrosFiltrados.length / this.itemsPorPagina); }
}
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Translations {
  [key: string]: string;
}

@Injectable({
  providedIn: 'root'
})
export class TranslateService {
  private currentLanguage = new BehaviorSubject<string>('es');
  public currentLanguage$ = this.currentLanguage.asObservable();

  private translations: { [lang: string]: Translations } = {
    es: {
      // Navbar
      'navbar.home': 'Inicio',
      'navbar.reuniones': 'Reuniones',
      'navbar.logout': 'Cerrar Sesión',
      'navbar.language': 'Idioma',
      
      // Home
      'home.welcome': 'Bienvenido',
      'home.teacher_panel': 'Panel del Profesor',
      'home.student_profile': 'Perfil de Estudiante',
      'home.name': 'Nombre',
      'home.surname': 'Apellido',
      'home.email': 'Email',
      'home.dni': 'DNI',
      'home.loading': 'Cargando panel...',

      //god-Admin
      'home.total_students':'Total estudiantes',
      'home.total_teachers':'Total profesores',
      'home.meetings_today':'Reuniones hoy',
      'home.gestion':'Gestion Administradores-God',
      'home.anyadir':'Añadir',
      'home.buscar':'Buscar',

      //tabla admin-god
      'table.nombre':'Nombre',
      'table.role':'Rol',
      'table.email':'Email',
      'table.actions':'Acciones',
      'table.eliminate':'Eliminar',
      'table.edit':'Editar',

      
      // Horarios
      'schedule.weekly': 'Mi Horario Semanal',
      'schedule.session': 'SESIÓN',
      'schedule.monday': 'LUNES',
      'schedule.tuesday': 'MARTES',
      'schedule.wednesday': 'MIÉRCOLES',
      'schedule.thursday': 'JUEVES',
      'schedule.friday': 'VIERNES',
      

      'schedule.no_schedules': 'No tienes horarios asignados',
      'schedule.view': 'Ver Horarios',
      'schedule.hide': 'Ocultar Horarios',
      'schedule.loading': 'Cargando horarios...',
      'schedule.directorioUser': 'Directorio de Usuarios',

      
      // Alumno
      'student.welcome': 'Bienvenido',
      'student.profile': 'Perfil de Estudiante',
      'teacher.profile': 'Perfil de Profesor',
      'student.personal_info': 'Información Personal',
      'student.academic_info': 'Información Académica',
      'student.email': 'Correo Electrónico',
      'student.username': 'Usuario',
      'student.dni': 'DNI',
      'student.address': 'Dirección',
      'student.phone1': 'Teléfono Principal',
      'student.phone2': 'Teléfono Secundario',
      'student.center': 'Centro Educativo',
      'student.registration_date': 'Fecha de Registro',
      'student.last_update': 'Última Actualización',
      'student.user_id': 'ID de Usuario',
      'student.not_available': 'No disponible',
      'student.loading': 'Cargando información del alumno...',
      'student.no_info': 'No se encontró información del alumno',
      'student.login_again': 'Por favor, inicia sesión nuevamente.',
      'student.buscador': 'Buscar por nombre o apellido',
      
      
      
      // Reuniones
      'meetings.title': 'Mi Agenda de Reuniones',
      'meetings.new': 'Nueva Reunión',
      'meetings.cancel': 'Cancelar',
      'meetings.create': 'Programar nueva cita con alumno',
      'meetings.select_student': 'Seleccionar Alumno',
      'meetings.select_student_placeholder': 'Escoge un alumno...',
      'meetings.date': 'Fecha',
      'meetings.time': 'Hora',
      'meetings.save': 'Guardar Cita',
      'meetings.observation': 'Observaciones',
      'meetings.observations': 'Observaciones / Temas a tratar',
      'meetings.observations_placeholder': 'Ej: Revisión de proyecto final...',
      'meetings.person': 'Persona Relacionada',
      'meetings.status': 'Estado',
      'meetings.student': 'Alumno',
      'meetings.teacher': 'Profesor',
      'meetings.pending': 'PENDIENTE',
      'meetings.accepted': 'ACEPTADA',
      'meetings.no_meetings': 'No hay reuniones en el historial',
      'meetings.no_notes': 'Sin notas adicionales',
      
      // Centros
      'centers.search': 'Buscador de Centros Educativos',
      'centers.ownership': 'Titularidad',
      'centers.all_types': 'Todos los tipos...',
      'centers.territory': 'Territorio',
      'centers.select_territory': 'Seleccione territorio...',
      'centers.municipality': 'Municipio',
      'centers.select_municipality': 'Seleccione municipio...',
      'centers.name': 'Nombre del Centro',
      'centers.actions': 'Acciones',
      'centers.view_details': 'Ver Detalles',
      'centers.page': 'Página',
      'centers.of': 'de',
      'centers.previous': 'Anterior',
      'centers.next': 'Siguiente',
      'centers.loading': 'Cargando centros...',
      
      // Común
      'common.close': 'Cerrar',
      'common.save': 'Guardar',
      'common.edit': 'Editar',
      'common.delete': 'Eliminar',
      'common.search': 'Buscar',
      'common.filter': 'Filtrar',
      'common.all': 'Todos',
      'common.yes': 'Sí',
      'common.no': 'No'
    },
    
    eu: {
      // Navbar
      'navbar.home': 'Hasiera',
      'navbar.reuniones': 'Bilerak',
      'navbar.logout': 'Saioa Itxi',
      'navbar.language': 'Hizkuntza',
      
      // Home
      'home.welcome': 'Ongi etorri',
      'home.teacher_panel': 'Irakaslearen Panela',
      'home.student_profile': 'Ikaslearen Profila',
      'home.name': 'Izena',
      'home.surname': 'Abizena',
      'home.email': 'Posta',
      'home.dni': 'NANa',
      'home.loading': 'Panela kargatzen...',

      //god-Admin
      'home.total_students':'Ikasle guztira',
      'home.total_teachers':'Irakasleak guztira',
      'home.meetings_today':'Bilerak gaur',
      'home.gestion':'Administratzailearen Kudeaketa-Jainkoa',
      'home.anyadir':'Gehitu',
      'home.buscar':'Bilatu',

      //tabla admin-god
      'table.nombre':'Izena',
      'table.role':'Rol',
      'table.email':'Email',
      'table.actions':'Ekintzak',
      'table.eliminate':'Ezabatu',
      'table.edit':'Editatu',
      
      // Horarios
      'schedule.weekly': 'Nire Asteko Ordutegia',
      'schedule.session': 'SAIOA',
      'schedule.monday': 'ASTELEHENA',
      'schedule.tuesday': 'ASTEARTEA',
      'schedule.wednesday': 'ASTEAZKENA',
      'schedule.thursday': 'OSTEGUNA',
      'schedule.friday': 'OSTIRALA',
      'schedule.no_schedules': 'Ez daukazu ordutegi esleitutik',
      'schedule.view': 'Ordutegia Ikusi',
      'schedule.hide': 'Ordutegia Ezkutatu',
      'schedule.loading': 'Ordutegia kargatzen...',
      'schedule.directorioUser':'Erabiltzaileen Direktorioa',
      
      // Alumno
      'student.welcome': 'Ongi etorri',
      'student.profile': 'Ikaslearen Profila',
      'teacher.profile': 'Maisuren Profilar',
      'student.personal_info': 'Informazio Pertsonala',
      'student.academic_info': 'Informazio Akademikoa',
      'student.email': 'Helbide Elektronikoa',
      'student.username': 'Erabiltzailea',
      'student.dni': 'DNI',
      'student.address': 'Helbidea',
      'student.phone1': 'Telefono Nagusia',
      'student.phone2': 'Bigarren Telefonoa',
      'student.center': 'Ikastetxea',
      'student.registration_date': 'Erregistro Data',
      'student.last_update': 'Azken Eguneraketa',
      'student.user_id': 'Erabiltzaile IDa',
      'student.not_available': 'Ez dago eskuragarri',
      'student.loading': 'Ikaslearen informazioa kargatzen...',
      'student.no_info': 'Ez da ikaslearen informaziorik aurkitu',
      'student.login_again': 'Mesedez, hasi saioa berriz.',
      'student.buscador':'Bilatu izena edo abizena',
      
      // Reuniones
      'meetings.title': 'Nire Bileren Agenda',
      'meetings.new': 'Bilera Berria',
      'meetings.cancel': 'Ezeztatu',
      'meetings.create': 'Ikaslearekin hitzordu berria programatu',
      'meetings.select_student': 'Ikaslea Aukeratu',
      'meetings.select_student_placeholder': 'Ikasle bat aukeratu...',
      'meetings.date': 'Data',
      'meetings.time': 'Ordua',
      'meetings.save': 'Hitzordua Gorde',
      'meetings.observation': 'Observaciones',
      'meetings.observations': 'Oharrak / Tratatzeko gaiak',
      'meetings.observations_placeholder': 'Adib: Azken proiektuaren berrikuspena...',
      'meetings.person': 'Erlazionatutako Pertsona',
      'meetings.status': 'Egoera',
      'meetings.student': 'Ikaslea',
      'meetings.teacher': 'Irakaslea',
      'meetings.pending': 'ZAIN',
      'meetings.accepted': 'ONARTUA',
      'meetings.no_meetings': 'Ez dago bilerarikhistorialean',
      'meetings.no_notes': 'Ohar gehigarririk gabe',
      
      // Centros
      'centers.search': 'Ikastetxeen Bilatzailea',
      'centers.ownership': 'Titulartasuna',
      'centers.all_types': 'Mota guztiak...',
      'centers.territory': 'Lurraldea',
      'centers.select_territory': 'Lurraldea hautatu...',
      'centers.municipality': 'Udalerria',
      'centers.select_municipality': 'Udalerria hautatu...',
      'centers.name': 'Ikastetxearen Izena',
      'centers.actions': 'Ekintzak',
      'centers.view_details': 'Xehetasunak Ikusi',
      'centers.page': 'Orrialdea',
      'centers.of': '/',
      'centers.previous': 'Aurrekoa',
      'centers.next': 'Hurrengoa',
      'centers.loading': 'Ikastetxeak kargatzen...',
      
      // Común
      'common.close': 'Itxi',
      'common.save': 'Gorde',
      'common.edit': 'Editatu',
      'common.delete': 'Ezabatu',
      'common.search': 'Bilatu',
      'common.filter': 'Iragazi',
      'common.all': 'Guztiak',
      'common.yes': 'Bai',
      'common.no': 'Ez'
    },
    
    en: {
      // Navbar
      'navbar.home': 'Home',
      'navbar.reuniones': 'Meetings',
      'navbar.logout': 'Logout',
      'navbar.language': 'Language',
      
      // Home
      'home.welcome': 'Welcome',
      'home.teacher_panel': 'Teacher Panel',
      'home.student_profile': 'Student Profile',
      'home.name': 'Name',
      'home.surname': 'Surname',
      'home.email': 'Email',
      'home.dni': 'ID',
      'home.loading': 'Loading panel...',

      //god-Admin
      'home.total_students':'Total students',
      'home.total_teachers':'Total teachers',
      'home.meetings_today':'Meeting today',
      'home.gestion':'Administrator Management-God',
      'home.anyadir':'Add',
      'home.buscar':'Look up',


      //tabla admin-god
      'table.nombre':'Name',
      'table.role':'role',
      'table.mail':'mail',
      'table.actions':'Actions',
      'table.eliminate':'Eliminate',
      'table.edit':'Edit',
      
      
      
      // Horarios
      'schedule.weekly': 'My Weekly Schedule',
      'schedule.session': 'SESSION',
      'schedule.monday': 'MONDAY',
      'schedule.tuesday': 'TUESDAY',
      'schedule.wednesday': 'WEDNESDAY',
      'schedule.thursday': 'THURSDAY',
      'schedule.friday': 'FRIDAY',
      'schedule.no_schedules': 'You have no assigned schedules',
      'schedule.view': 'View Schedule',
      'schedule.hide': 'Hide Schedule',
      'schedule.loading': 'Loading schedule...',
      'schedule.directorioUser':'User Directory',
      
      // Alumno
      'student.welcome': 'Welcome',
      'student.profile': 'Student Profile',
      'teacher.profile': 'Teacher Profile',
      'student.personal_info': 'Personal Information',
      'student.academic_info': 'Academic Information',
      'student.email': 'Email Address',
      'student.username': 'Username',
      'student.dni': 'ID',
      'student.address': 'Address',
      'student.phone1': 'Main Phone',
      'student.phone2': 'Secondary Phone',
      'student.center': 'Educational Center',
      'student.registration_date': 'Registration Date',
      'student.last_update': 'Last Update',
      'student.user_id': 'User ID',
      'student.not_available': 'Not available',
      'student.loading': 'Loading student information...',
      'student.no_info': 'Student information not found',
      'student.login_again': 'Please log in again.',
      'student.buscador':'Search by name or surname',

      
      // Reuniones
      'meetings.title': 'My Meetings Schedule',
      'meetings.new': 'New Meeting',
      'meetings.cancel': 'Cancel',
      'meetings.create': 'Schedule new appointment with student',
      'meetings.select_student': 'Select Student',
      'meetings.select_student_placeholder': 'Choose a student...',
      'meetings.date': 'Date',
      'meetings.time': 'Time',
      'meetings.save': 'Save Appointment',
      'meetings.observation': 'Observaciones',
      'meetings.observations': 'Observations / Topics to discuss',
      'meetings.observations_placeholder': 'E.g.: Final project review...',
      'meetings.person': 'Related Person',
      'meetings.status': 'Status',
      'meetings.student': 'Student',
      'meetings.teacher': 'Teacher',
      'meetings.pending': 'PENDING',
      'meetings.accepted': 'ACCEPTED',
      'meetings.no_meetings': 'No meetings in history',
      'meetings.no_notes': 'No additional notes',
      
      // Centros
      'centers.search': 'Educational Centers Search',
      'centers.ownership': 'Ownership',
      'centers.all_types': 'All types...',
      'centers.territory': 'Territory',
      'centers.select_territory': 'Select territory...',
      'centers.municipality': 'Municipality',
      'centers.select_municipality': 'Select municipality...',
      'centers.name': 'Center Name',
      'centers.actions': 'Actions',
      'centers.view_details': 'View Details',
      'centers.page': 'Page',
      'centers.of': 'of',
      'centers.previous': 'Previous',
      'centers.next': 'Next',
      'centers.loading': 'Loading centers...',
      
      // Común
      'common.close': 'Close',
      'common.save': 'Save',
      'common.edit': 'Edit',
      'common.delete': 'Delete',
      'common.search': 'Search',
      'common.filter': 'Filter',
      'common.all': 'All',
      'common.yes': 'Yes',
      'common.no': 'No'
    }
  };

  constructor() {
    // Cargar idioma del localStorage o usar español por defecto
    const savedLang = localStorage.getItem('language') || 'es';
    this.currentLanguage.next(savedLang);
  }

  setLanguage(lang: string) {
    if (this.translations[lang]) {
      this.currentLanguage.next(lang);
      localStorage.setItem('language', lang);
    }
  }

  getCurrentLanguage(): string {
    return this.currentLanguage.value;
  }

  translate(key: string): string {
    const lang = this.currentLanguage.value;
    return this.translations[lang][key] || key;
  }

  // Método helper para usar en templates
  get(key: string): string {
    return this.translate(key);
  }
}
export interface User {
  id: number;
  nombre: string;
  apellidos: string;
  email: string;
  password?: string; // El ? significa que es opcional
  tipo_id: '1' | '2' | '3' | '4';
}

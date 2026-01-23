import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth);
  const router=inject(Router);
  if (authService.isLoggedIn()) {
  return true;
  }else {
    // Si no está logueado, forzamos que se quede/vaya al login
    router.navigate(['/login']);
    return false;
  }
};

import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.estConnecte()) {
    return true; // Accès autorisé
  }

  // Redirection vers /login si non connecté
  console.log('Guard : accès refusé — redirection vers /login');
  return router.createUrlTree(['/login']);
};
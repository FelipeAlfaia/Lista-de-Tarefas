
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {

  const authService = inject(AuthService);
  const router = inject(Router);

  // Verificar se o usuario esta autenticado
  if (authService.isAuthenticated()) {
    return true;
  }

  // Limpar uma eventual sessao expirada
  authService.logout();

  // Redirecionar para a tela de login
  return router.createUrlTree(['/login']);
};

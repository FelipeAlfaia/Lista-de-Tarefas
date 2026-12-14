import { inject } from '@angular/core';

import {
  HttpInterceptorFn,
  HttpErrorResponse
} from '@angular/common/http';

import { Router } from '@angular/router';

import { catchError, throwError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  if (!req.url.startsWith(`${environment.apiUrl}/`)) {
    return next(req);
  }

  if (
    req.url.startsWith(`${environment.apiUrl}/auth/`) ||
    (req.method === 'GET' && req.url === `${environment.apiUrl}/health`)
  ) {
    return next(req);
  }

  const token = authService.getToken();

  if (!token) {

    authService.logout();

    router.navigate(['/login'], {
      replaceUrl: true
    });

    return throwError(() => new HttpErrorResponse({
      status: 401,
      statusText: 'Sessão expirada',
      url: req.url
    }));

  }

  const authReq = req.clone({

    setHeaders: {
      Authorization: `Bearer ${token}`
    }

  });

  return next(authReq).pipe(

    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {

        const tokenAtual = authService.getToken();

        if (tokenAtual === token || tokenAtual === null) {

          authService.logout();

          router.navigate(['/login'], {
            replaceUrl: true
          });

        }

      }

      return throwError(() => error);

    })

  );

};
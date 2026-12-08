import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  if (!req.url.startsWith('http://localhost:8080/api/')) {
    return next(req);
  }

  const credenciais = btoa('admin:ifpa2026');

  return next(req.clone({
    setHeaders: {
      Authorization: `Basic ${credenciais}`
    }
  }));
};
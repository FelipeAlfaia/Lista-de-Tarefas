import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  if (!req.url.startsWith('https://lista-tarefas-api-ru3e.onrender.com/api/')) {
    return next(req);
  }

  const credenciais = btoa('admin:ifpa2026');

  const authReq = req.clone({
    setHeaders: {
      Authorization: `Basic ${credenciais}`
    }
  });

  return next(authReq);
};
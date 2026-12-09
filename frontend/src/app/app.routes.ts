
import { Routes } from '@angular/router';

import { Login } from './components/login/login';
import { Cadastro } from './components/cadastro/cadastro';
import { Tarefas } from './components/tarefas/tarefas';

import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'tarefas',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'cadastro',
    component: Cadastro
  },

  {
    path: 'tarefas',
    component: Tarefas,
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: 'tarefas'
  }

];

import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../../environments/environment';

import {
  LoginRequest,
  CadastroRequest,
  AuthResponse,
  Usuario
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/auth`;

  private readonly storageKey = 'agenda_auth';

  private sessao = signal<AuthResponse | null>(
    this.recuperarSessao()
  );

  // Realizar login
  login(dados: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      dados
    ).pipe(
      tap(resposta => this.salvarSessao(resposta))
    );
  }

  // Cadastrar novo usuario
  cadastrar(dados: CadastroRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/cadastro`,
      dados
    ).pipe(
      tap(resposta => this.salvarSessao(resposta))
    );
  }

  // Salvar sessao
  private salvarSessao(resposta: AuthResponse): void {
    sessionStorage.setItem(
      this.storageKey,
      JSON.stringify(resposta)
    );

    this.sessao.set(resposta);
  }

  // Recuperar sessao
  private recuperarSessao(): AuthResponse | null {
    const dados = sessionStorage.getItem(this.storageKey);

    if (!dados) {
      return null;
    }

    try {
      return JSON.parse(dados) as AuthResponse;
    } catch {
      sessionStorage.removeItem(this.storageKey);
      return null;
    }
  }

  // Obter token JWT
  getToken(): string | null {
    const token = this.sessao()?.token;

    if (!token) {
      return null;
    }

    try {
      const parte = token.split('.')[1];

      const base64 = parte
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const payload = JSON.parse(atob(base64));

      if (
        typeof payload.exp !== 'number' ||
        payload.exp * 1000 <= Date.now()
      ) {
        return null;
      }

      return token;

    } catch {
      return null;
    }
  }

  // Obter usuario autenticado
  getUsuario(): Usuario | null {
    const sessao = this.sessao();

    if (!sessao || !this.getToken()) {
      return null;
    }

    return {
      id: sessao.id,
      nome: sessao.nome,
      email: sessao.email
    };
  }

  // Verificar autenticacao
  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }

  // Encerrar sessao
  logout(): void {
    sessionStorage.removeItem(this.storageKey);
    this.sessao.set(null);
  }
}
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../../environments/environment';

import {
  LoginRequest,
  CadastroRequest,
  AuthResponse,
  Usuario,
  AtualizarUsuarioRequest,
  AlterarSenhaRequest
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/auth`;

  private readonly usuarioUrl = `${environment.apiUrl}/usuarios/me`;

  private readonly storageKey = 'agenda_auth';

  private sessao = signal<AuthResponse | null>(
    this.recuperarSessao()
  );

  login(dados: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      dados
    ).pipe(
      tap(resposta => this.salvarSessao(resposta))
    );
  }

  cadastrar(dados: CadastroRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/cadastro`,
      dados
    ).pipe(
      tap(resposta => this.salvarSessao(resposta))
    );
  }

  consultarPerfil(): Observable<Usuario> {
    const token = this.getToken();

    return this.http.get<Usuario>(
      this.usuarioUrl
    ).pipe(
      tap(usuario => this.atualizarSessao(usuario, token))
    );
  }

  atualizarPerfil(
    dados: AtualizarUsuarioRequest
  ): Observable<Usuario> {
    const token = this.getToken();

    return this.http.put<Usuario>(
      this.usuarioUrl,
      dados
    ).pipe(
      tap(usuario => this.atualizarSessao(usuario, token))
    );
  }

  alterarSenha(
    dados: AlterarSenhaRequest
  ): Observable<void> {
    return this.http.put<void>(
      `${this.usuarioUrl}/senha`,
      dados
    );
  }

  private atualizarSessao(
    usuario: Usuario,
    token: string | null
  ): void {
    const sessaoAtual = this.sessao();

    if (
      !sessaoAtual ||
      !token ||
      sessaoAtual.token !== token ||
      sessaoAtual.id !== usuario.id
    ) {
      return;
    }

    this.salvarSessao({
      ...sessaoAtual,
      nome: usuario.nome,
      email: usuario.email
    });
  }

  private salvarSessao(resposta: AuthResponse): void {
    sessionStorage.setItem(
      this.storageKey,
      JSON.stringify(resposta)
    );

    this.sessao.set(resposta);
  }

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

  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }

  logout(): void {
    sessionStorage.removeItem(this.storageKey);
    this.sessao.set(null);
  }
}
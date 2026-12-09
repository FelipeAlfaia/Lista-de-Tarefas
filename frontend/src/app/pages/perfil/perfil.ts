import {
  Component,
  OnInit,
  inject,
  signal,
  DestroyRef
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';

import { AuthService } from '../../services/auth.service';
import { Usuario } from '../../models/auth.model';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss'
})
export class Perfil implements OnInit {

  private authService = inject(AuthService);
  private destroyRef = inject(DestroyRef);

  usuario = signal<Usuario | null>(null);

  carregando = signal(true);
  salvandoPerfil = signal(false);
  salvandoSenha = signal(false);

  erroCarregamento = signal('');

  sucessoPerfil = signal('');
  erroPerfil = signal('');

  sucessoSenha = signal('');
  erroSenha = signal('');

  mostrarSenhaPerfil = signal(false);
  mostrarSenhaAtual = signal(false);
  mostrarNovaSenha = signal(false);
  mostrarConfirmacao = signal(false);

  nome = '';
  email = '';
  senhaPerfil = '';

  senhaAtual = '';
  novaSenha = '';
  confirmarSenha = '';

  ngOnInit(): void {
    this.carregarPerfil();
  }

  carregarPerfil(): void {
    this.carregando.set(true);
    this.erroCarregamento.set('');

    this.authService.consultarPerfil().pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.carregando.set(false))
    ).subscribe({
      next: usuario => {
        this.usuario.set(usuario);
        this.nome = usuario.nome;
        this.email = usuario.email;
      },
      error: () => {
        this.erroCarregamento.set(
          'Não foi possível carregar seu perfil. Tente novamente.'
        );
      }
    });
  }

  get iniciais(): string {
  const nome = this.usuario()?.nome?.trim();

  if (!nome) {
    return 'U';
  }

  const partes = nome.split(/\s+/);

  if (partes.length === 1) {
    return partes[0].slice(0, 2).toUpperCase();
  }

  return (
    partes[0].charAt(0) +
    partes[partes.length - 1].charAt(0)
  ).toUpperCase();
}

  get alteracoesPendentes(): boolean {
    const usuario = this.usuario();

    if (!usuario) {
      return false;
    }

    return (
      this.nome.trim() !== usuario.nome ||
      this.email.trim().toLowerCase() !== usuario.email
    );
  }

  salvarPerfil(): void {
    if (
      this.salvandoPerfil() ||
      this.salvandoSenha() ||
      !this.usuario()
    ) {
      return;
    }

    this.erroPerfil.set('');
    this.sucessoPerfil.set('');

    const nome = this.nome.trim();
    const email = this.email.trim().toLowerCase();

    if (!nome || nome.length > 100) {
      this.erroPerfil.set(
        'Informe um nome válido de até 100 caracteres.'
      );
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 150
    ) {
      this.erroPerfil.set('Informe um e-mail válido.');
      return;
    }

    if (!this.alteracoesPendentes) {
      this.erroPerfil.set('Nenhuma alteração foi realizada.');
      return;
    }

    if (!this.senhaPerfil.trim()) {
      this.erroPerfil.set('Informe sua senha atual.');
      return;
    }

    this.salvandoPerfil.set(true);

    this.authService.atualizarPerfil({
      nome,
      email,
      senhaAtual: this.senhaPerfil
    }).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.salvandoPerfil.set(false))
    ).subscribe({
      next: usuario => {
        this.usuario.set(usuario);
        this.nome = usuario.nome;
        this.email = usuario.email;
        this.senhaPerfil = '';
        this.mostrarSenhaPerfil.set(false);

        this.sucessoPerfil.set(
          'Perfil atualizado com sucesso!'
        );
      },
      error: (erro: HttpErrorResponse) => {
        if (erro.status === 409) {
          this.erroPerfil.set('Este e-mail já está cadastrado.');
        } else if (erro.status === 403) {
          this.erroPerfil.set('A senha atual está incorreta.');
        } else if (erro.status === 400) {
          this.erroPerfil.set('Verifique os dados informados.');
        } else {
          this.erroPerfil.set(
            'Não foi possível atualizar seu perfil.'
          );
        }
      }
    });
  }

  alterarSenha(): void {
    if (
      this.salvandoSenha() ||
      this.salvandoPerfil() ||
      !this.usuario()
    ) {
      return;
    }

    this.erroSenha.set('');
    this.sucessoSenha.set('');

    if (!this.senhaAtual.trim()) {
      this.erroSenha.set('Informe sua senha atual.');
      return;
    }

    if (
      this.novaSenha.length < 8 ||
      !this.novaSenha.trim()
    ) {
      this.erroSenha.set(
        'A nova senha deve possuir pelo menos 8 caracteres.'
      );
      return;
    }

    if (
      new TextEncoder().encode(this.novaSenha).length > 72
    ) {
      this.erroSenha.set(
        'A nova senha deve possuir até 72 bytes.'
      );
      return;
    }

    if (this.novaSenha === this.senhaAtual) {
      this.erroSenha.set(
        'A nova senha deve ser diferente da atual.'
      );
      return;
    }

    if (this.novaSenha !== this.confirmarSenha) {
      this.erroSenha.set('As senhas não coincidem.');
      return;
    }

    this.salvandoSenha.set(true);

    this.authService.alterarSenha({
      senhaAtual: this.senhaAtual,
      novaSenha: this.novaSenha
    }).pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.salvandoSenha.set(false))
    ).subscribe({
      next: () => {
        this.senhaAtual = '';
        this.novaSenha = '';
        this.confirmarSenha = '';
        this.senhaPerfil = '';

        this.mostrarSenhaAtual.set(false);
        this.mostrarNovaSenha.set(false);
        this.mostrarConfirmacao.set(false);
        this.mostrarSenhaPerfil.set(false);

        this.sucessoSenha.set(
          'Senha alterada com sucesso!'
        );
      },
      error: (erro: HttpErrorResponse) => {
        if (erro.status === 403) {
          this.erroSenha.set('A senha atual está incorreta.');
        } else if (erro.status === 400) {
          this.erroSenha.set(
            'A nova senha não atende aos requisitos.'
          );
        } else {
          this.erroSenha.set(
            'Não foi possível alterar sua senha.'
          );
        }
      }
    });
  }

  cancelarAlteracoes(): void {
    const usuario = this.usuario();

    if (!usuario || this.salvandoPerfil()) {
      return;
    }

    this.nome = usuario.nome;
    this.email = usuario.email;
    this.senhaPerfil = '';

    this.mostrarSenhaPerfil.set(false);
    this.erroPerfil.set('');
    this.sucessoPerfil.set('');
  }
}
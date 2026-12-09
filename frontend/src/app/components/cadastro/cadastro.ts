
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss'
})
export class Cadastro {

  private authService = inject(AuthService);
  private router = inject(Router);

  nome = '';
  email = '';
  senha = '';
  confirmarSenha = '';

  carregando = signal(false);
  mensagemErro = signal('');
  mostrarSenha = signal(false);

  alternarSenha(): void {
    this.mostrarSenha.update(valor => !valor);
  }

  cadastrar(): void {

    if (this.carregando()) {
      return;
    }

    this.mensagemErro.set('');

    // Validar campos obrigatorios
    if (
      !this.nome.trim() ||
      !this.email.trim() ||
      !this.senha ||
      !this.confirmarSenha
    ) {
      this.mensagemErro.set(
        'Preencha todos os campos.'
      );
      return;
    }

    // Validar tamanho do nome e email
    if (
      this.nome.trim().length > 100 ||
      this.email.trim().length > 150
    ) {
      this.mensagemErro.set(
        'Nome ou e-mail excede o tamanho permitido.'
      );
      return;
    }

    // Validar email
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(this.email.trim())) {
      this.mensagemErro.set(
        'Informe um e-mail válido.'
      );
      return;
    }

    // Validar tamanho da senha
    if (this.senha.length < 8) {
      this.mensagemErro.set(
        'A senha deve possuir pelo menos 8 caracteres.'
      );
      return;
    }

    if (new TextEncoder().encode(this.senha).length > 72) {
      this.mensagemErro.set(
        'A senha excede o tamanho máximo permitido.'
      );
      return;
    }

    // Confirmar senha
    if (this.senha !== this.confirmarSenha) {
      this.mensagemErro.set(
        'As senhas não coincidem.'
      );
      return;
    }

    this.carregando.set(true);

    this.authService.cadastrar({
      nome: this.nome.trim(),
      email: this.email.trim(),
      senha: this.senha
    }).pipe(
      finalize(() => this.carregando.set(false))
    ).subscribe({

      next: () => {
        this.senha = '';
        this.confirmarSenha = '';

        this.router.navigate(['/tarefas']);
      },

      error: (erro: HttpErrorResponse) => {

        if (erro.status === 409) {
          this.mensagemErro.set(
            'Este e-mail já está cadastrado.'
          );
        } else if (erro.status === 400) {
          this.mensagemErro.set(
            'Verifique os dados informados.'
          );
        } else if (erro.status === 0) {
          this.mensagemErro.set(
            'Não foi possível conectar ao servidor.'
          );
        } else {
          this.mensagemErro.set(
            'Não foi possível criar a conta. Tente novamente.'
          );
        }

      }

    });
  }
}

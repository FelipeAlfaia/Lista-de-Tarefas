
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';

import { AuthService } from '../../services/auth.service';
import { HealthService } from '../../services/health.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  private authService = inject(AuthService);
  private router = inject(Router);
  readonly healthService = inject(HealthService);

  email = '';
  senha = '';

  carregando = signal(false);
  mensagemErro = signal('');
  mostrarSenha = signal(false);

  alternarSenha(): void {
    this.mostrarSenha.update(valor => !valor);
  }

  entrar(): void {

    if (this.carregando()) {
      return;
    }

    this.mensagemErro.set('');

    if (!this.email.trim() || !this.senha) {
      this.mensagemErro.set(
        'Preencha todos os campos.'
      );
      return;
    }

    this.carregando.set(true);

    this.authService.login({
      email: this.email.trim(),
      senha: this.senha
    }).pipe(
      finalize(() => this.carregando.set(false))
    ).subscribe({

      next: () => {
        this.senha = '';
        this.router.navigate(['/tarefas']);
      },

      error: (erro: HttpErrorResponse) => {

        if (erro.status === 401) {
          this.mensagemErro.set(
            'E-mail ou senha incorretos.'
          );
        } else if (erro.status === 0) {
          this.mensagemErro.set(
            'Nao foi possivel conectar ao servidor.'
          );
        } else {
          this.mensagemErro.set(
            'Ocorreu um erro. Tente novamente.'
          );
        }

      }

    });
  }
}

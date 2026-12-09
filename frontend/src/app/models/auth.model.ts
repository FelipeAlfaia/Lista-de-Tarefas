export interface LoginRequest {
    email: string;
    senha: string;
}

export interface CadastroRequest {
    nome: string;
    email: string;
    senha: string;
}

export interface AuthResponse {
    id: number;
    nome: string;
    email: string;
    token: string;
}

export interface Usuario {
    id: number;
    nome: string;
    email: string;
}

export interface AtualizarUsuarioRequest {
    nome: string;
    email: string;
    senhaAtual: string;
}

export interface AlterarSenhaRequest {
    senhaAtual: string;
    novaSenha: string;
}
package br.edu.ifpa.listaapi.dto;

public record UsuarioResponse(
        Long id,
        String nome,
        String email
) {
}
package br.edu.ifpa.listaapi.dto;

public record AuthResponse(

        Long id,
        String nome,
        String email,
        String token

) {}
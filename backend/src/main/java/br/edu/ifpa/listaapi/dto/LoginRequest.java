package br.edu.ifpa.listaapi.dto;

import jakarta.validation.constraints.*;

public record LoginRequest(

        @NotBlank
        @Email
        @Size(max = 150)
        String email,

        @NotBlank
        String senha

) {}
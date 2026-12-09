package br.edu.ifpa.listaapi.controller;

import br.edu.ifpa.listaapi.dto.AlterarSenhaRequest;
import br.edu.ifpa.listaapi.dto.AtualizarUsuarioRequest;
import br.edu.ifpa.listaapi.dto.UsuarioResponse;
import br.edu.ifpa.listaapi.service.UsuarioService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioService usuarioService;

    @GetMapping("/me")
    public UsuarioResponse consultarPerfil(
            @AuthenticationPrincipal Jwt jwt
    ) {
        return usuarioService.consultarPerfil(
                extrairUsuarioId(jwt)
        );
    }

    @PutMapping("/me")
    public UsuarioResponse atualizarPerfil(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody AtualizarUsuarioRequest request
    ) {
        return usuarioService.atualizarPerfil(
                extrairUsuarioId(jwt),
                request
        );
    }

    @PutMapping("/me/senha")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void alterarSenha(
            @AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody AlterarSenhaRequest request
    ) {
        usuarioService.alterarSenha(
                extrairUsuarioId(jwt),
                request
        );
    }

    private Long extrairUsuarioId(Jwt jwt) {
        if (jwt == null || jwt.getSubject() == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Token inválido"
            );
        }

        try {
            Long usuarioId = Long.parseLong(jwt.getSubject());

            if (usuarioId <= 0) {
                throw new NumberFormatException();
            }

            return usuarioId;

        } catch (NumberFormatException e) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Usuário inválido"
            );
        }
    }
}

package br.edu.ifpa.listaapi.controller;

import br.edu.ifpa.listaapi.dto.AuthResponse;
import br.edu.ifpa.listaapi.dto.CadastroRequest;
import br.edu.ifpa.listaapi.dto.LoginRequest;
import br.edu.ifpa.listaapi.service.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/cadastro")
    public ResponseEntity<AuthResponse> cadastrar(
            @Valid @RequestBody CadastroRequest request
    ) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(authService.cadastrar(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request
    ) {

        return ResponseEntity.ok(
                authService.login(request)
        );
    }
}

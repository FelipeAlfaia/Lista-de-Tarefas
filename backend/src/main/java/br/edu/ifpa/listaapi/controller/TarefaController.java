
package br.edu.ifpa.listaapi.controller;

import br.edu.ifpa.listaapi.model.Tarefa;
import br.edu.ifpa.listaapi.service.TarefaService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/tarefas")
@RequiredArgsConstructor
public class TarefaController {

    private final TarefaService tarefaService;

    @GetMapping
    public List<Tarefa> listar(
            @AuthenticationPrincipal Jwt jwt
    ) {
        return tarefaService.listar(
                obterUsuarioId(jwt)
        );
    }

    @GetMapping("/{id}")
    public Tarefa buscarPorId(
            @PathVariable Long id,
            @AuthenticationPrincipal Jwt jwt
    ) {
        return tarefaService.buscarPorId(
                id,
                obterUsuarioId(jwt)
        );
    }

    @PostMapping
    public ResponseEntity<Tarefa> salvar(
            @Valid @RequestBody Tarefa tarefa,
            @AuthenticationPrincipal Jwt jwt
    ) {
        Tarefa novaTarefa = tarefaService.salvar(
                tarefa,
                obterUsuarioId(jwt)
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(novaTarefa);
    }

    @PutMapping("/{id}")
    public Tarefa atualizar(
            @PathVariable Long id,
            @Valid @RequestBody Tarefa tarefa,
            @AuthenticationPrincipal Jwt jwt
    ) {
        return tarefaService.atualizar(
                id,
                tarefa,
                obterUsuarioId(jwt)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(
            @PathVariable Long id,
            @AuthenticationPrincipal Jwt jwt
    ) {
        tarefaService.excluir(
                id,
                obterUsuarioId(jwt)
        );

        return ResponseEntity.noContent().build();
    }

    private Long obterUsuarioId(Jwt jwt) {

        if (jwt == null || jwt.getSubject() == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Usuário não autenticado."
            );
        }

        try {
            Long id = Long.valueOf(jwt.getSubject());

            if (id <= 0) {
                throw new NumberFormatException();
            }

            return id;

        } catch (NumberFormatException e) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Token inválido."
            );
        }
    }
}

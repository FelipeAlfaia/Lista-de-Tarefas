
package br.edu.ifpa.listaapi.service;

import br.edu.ifpa.listaapi.dto.CadastroRequest;
import br.edu.ifpa.listaapi.dto.LoginRequest;
import br.edu.ifpa.listaapi.dto.AuthResponse;
import br.edu.ifpa.listaapi.model.Usuario;
import br.edu.ifpa.listaapi.repository.UsuarioRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.util.Locale;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResponse cadastrar(CadastroRequest request) {

        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (usuarioRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "E-mail já cadastrado."
            );
        }

        if (request.senha()
                .getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A senha excede o limite de 72 bytes."
            );
        }

        Usuario usuario = new Usuario();

        usuario.setNome(request.nome().trim());
        usuario.setEmail(email);
        usuario.setSenhaHash(
                passwordEncoder.encode(request.senha())
        );

        try {
            usuario = usuarioRepository.saveAndFlush(usuario);
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Não foi possível cadastrar o usuário."
            );
        }

        return gerarResposta(usuario);
    }

    public AuthResponse login(LoginRequest request) {

        long inicioTotal = System.nanoTime();

        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (request.senha()
                .getBytes(StandardCharsets.UTF_8).length > 72) {
            throw credenciaisInvalidas();
        }

        long inicioBanco = System.nanoTime();

        Usuario usuario = usuarioRepository
                .findByEmail(email)
                .orElseThrow(this::credenciaisInvalidas);

        long tempoBanco = (System.nanoTime() - inicioBanco) / 1_000_000;

        long inicioBCrypt = System.nanoTime();

        boolean senhaValida = passwordEncoder.matches(
                request.senha(),
                usuario.getSenhaHash()
        );

        long tempoBCrypt = (System.nanoTime() - inicioBCrypt) / 1_000_000;

        if (!senhaValida) {
            throw credenciaisInvalidas();
        }

        long inicioJWT = System.nanoTime();

        AuthResponse resposta = gerarResposta(usuario);

        long tempoJWT = (System.nanoTime() - inicioJWT) / 1_000_000;

        long tempoTotal = (System.nanoTime() - inicioTotal) / 1_000_000;

        log.info(
                "LOGIN PERFORMANCE | Banco: {} ms | BCrypt: {} ms | JWT: {} ms | Total: {} ms",
                tempoBanco,
                tempoBCrypt,
                tempoJWT,
                tempoTotal
        );

        return resposta;
    }

    private AuthResponse gerarResposta(Usuario usuario) {

        String token = jwtService.gerarToken(usuario);

        return new AuthResponse(
                usuario.getId(),
                usuario.getNome(),
                usuario.getEmail(),
                token
        );
    }

    private ResponseStatusException credenciaisInvalidas() {

        return new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "E-mail ou senha inválidos."
        );
    }
}

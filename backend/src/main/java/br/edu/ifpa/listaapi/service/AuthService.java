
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

@Service
@RequiredArgsConstructor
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

        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (request.senha()
                .getBytes(StandardCharsets.UTF_8).length > 72) {
            throw credenciaisInvalidas();
        }

        Usuario usuario = usuarioRepository
                .findByEmail(email)
                .orElseThrow(this::credenciaisInvalidas);

        if (!passwordEncoder.matches(
                request.senha(),
                usuario.getSenhaHash()
        )) {
            throw credenciaisInvalidas();
        }

        return gerarResposta(usuario);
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

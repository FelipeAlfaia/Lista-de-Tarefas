package br.edu.ifpa.listaapi.service;

import br.edu.ifpa.listaapi.dto.AlterarSenhaRequest;
import br.edu.ifpa.listaapi.dto.AtualizarUsuarioRequest;
import br.edu.ifpa.listaapi.dto.UsuarioResponse;
import br.edu.ifpa.listaapi.model.Usuario;
import br.edu.ifpa.listaapi.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional(readOnly = true)
    public UsuarioResponse consultarPerfil(Long usuarioId) {
        Usuario usuario = buscarUsuario(usuarioId);
        return converterResposta(usuario);
    }

    @Transactional
    public UsuarioResponse atualizarPerfil(
            Long usuarioId,
            AtualizarUsuarioRequest request
    ) {
        Usuario usuario = buscarUsuario(usuarioId);

        validarSenhaAtual(usuario, request.senhaAtual());

        String email = request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (!email.equals(usuario.getEmail())
                && usuarioRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "E-mail já cadastrado"
            );
        }

        usuario.setNome(request.nome().trim());
        usuario.setEmail(email);

        try {
            usuarioRepository.saveAndFlush(usuario);
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "E-mail já cadastrado"
            );
        }

        return converterResposta(usuario);
    }

    @Transactional
    public void alterarSenha(
            Long usuarioId,
            AlterarSenhaRequest request
    ) {
        Usuario usuario = buscarUsuario(usuarioId);

        validarSenhaAtual(usuario, request.senhaAtual());

        if (request.novaSenha()
                .getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A nova senha deve possuir até 72 bytes"
            );
        }

        if (passwordEncoder.matches(
                request.novaSenha(),
                usuario.getSenhaHash()
        )) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A nova senha deve ser diferente da atual"
            );
        }

        usuario.setSenhaHash(
                passwordEncoder.encode(request.novaSenha())
        );

        usuarioRepository.save(usuario);
    }

    private Usuario buscarUsuario(Long usuarioId) {
        return usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Usuário não encontrado"
                ));
    }

    private void validarSenhaAtual(
            Usuario usuario,
            String senhaAtual
    ) {
        if (senhaAtual.getBytes(StandardCharsets.UTF_8).length > 72
                || !passwordEncoder.matches(
                senhaAtual,
                usuario.getSenhaHash()
        )) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Senha atual incorreta"
            );
        }
    }

    private UsuarioResponse converterResposta(Usuario usuario) {
        return new UsuarioResponse(
                usuario.getId(),
                usuario.getNome(),
                usuario.getEmail()
        );
    }
}
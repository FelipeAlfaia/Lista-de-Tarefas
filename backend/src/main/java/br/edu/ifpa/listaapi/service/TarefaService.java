
package br.edu.ifpa.listaapi.service;

import br.edu.ifpa.listaapi.model.Tarefa;
import br.edu.ifpa.listaapi.model.Usuario;
import br.edu.ifpa.listaapi.repository.TarefaRepository;
import br.edu.ifpa.listaapi.repository.UsuarioRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TarefaService {

    private final TarefaRepository tarefaRepository;
    private final UsuarioRepository usuarioRepository;

    // Listar tarefas do usuario autenticado
    public List<Tarefa> listar(Long usuarioId) {

        return tarefaRepository.findAllByUsuario_Id(usuarioId);
    }

    // Buscar uma tarefa do usuario autenticado
    public Tarefa buscarPorId(Long id, Long usuarioId) {

        return tarefaRepository
                .findByIdAndUsuario_Id(id, usuarioId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Tarefa não encontrada."
                ));
    }

    // Criar uma tarefa vinculada ao usuario
    @Transactional
    public Tarefa salvar(Tarefa tarefa, Long usuarioId) {

        Usuario usuario = usuarioRepository
                .findById(usuarioId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Usuário não encontrado."
                ));

        tarefa.setId(null);
        tarefa.setUsuario(usuario);

        return tarefaRepository.save(tarefa);
    }

    // Atualizar somente uma tarefa do proprio usuario
    @Transactional
    public Tarefa atualizar(
            Long id,
            Tarefa dados,
            Long usuarioId
    ) {

        Tarefa tarefa = buscarPorId(id, usuarioId);

        tarefa.setTitle(dados.getTitle());
        tarefa.setDescription(dados.getDescription());
        tarefa.setCategory(dados.getCategory());
        tarefa.setPriority(dados.getPriority());
        tarefa.setDueDate(dados.getDueDate());
        tarefa.setCompleted(dados.getCompleted());

        return tarefaRepository.save(tarefa);
    }

    // Excluir somente uma tarefa do proprio usuario
    @Transactional
    public void excluir(Long id, Long usuarioId) {

        Tarefa tarefa = buscarPorId(id, usuarioId);

        tarefaRepository.delete(tarefa);
    }
}

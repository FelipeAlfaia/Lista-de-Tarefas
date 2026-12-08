package br.edu.ifpa.listaapi.service;

import br.edu.ifpa.listaapi.model.Tarefa;
import br.edu.ifpa.listaapi.repository.TarefaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TarefaService {

    private final TarefaRepository repository;

    public List<Tarefa> listar() {
        return repository.findAll();
    }

    public Tarefa buscarPorId(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Tarefa não encontrada"));
    }

    public Tarefa salvar(Tarefa tarefa) {
        tarefa.setId(null);
        return repository.save(tarefa);
    }

    public Tarefa atualizar(Long id, Tarefa dados) {
        Tarefa tarefa = buscarPorId(id);

        tarefa.setTitle(dados.getTitle());
        tarefa.setDescription(dados.getDescription());
        tarefa.setCategory(dados.getCategory());
        tarefa.setPriority(dados.getPriority());
        tarefa.setDueDate(dados.getDueDate());
        tarefa.setCompleted(dados.getCompleted());

        return repository.save(tarefa);
    }

    public void excluir(Long id) {
        buscarPorId(id);
        repository.deleteById(id);
    }
}
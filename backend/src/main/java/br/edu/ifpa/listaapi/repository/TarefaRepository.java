package br.edu.ifpa.listaapi.repository;

import br.edu.ifpa.listaapi.model.Tarefa;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TarefaRepository extends JpaRepository<Tarefa, Long> {

    List<Tarefa> findAllByUsuario_Id(Long usuarioId);

    Optional<Tarefa> findByIdAndUsuario_Id(
            Long id, Long usuarioId
    );
}
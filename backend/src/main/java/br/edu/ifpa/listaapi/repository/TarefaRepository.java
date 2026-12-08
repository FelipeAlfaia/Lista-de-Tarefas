package br.edu.ifpa.listaapi.repository;

import br.edu.ifpa.listaapi.model.Tarefa;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TarefaRepository extends JpaRepository<Tarefa, Long> {

}

-- Criar tabela para preservar as tarefas antigas
CREATE TABLE tarefa_arquivada (
                                  id BIGINT PRIMARY KEY,
                                  title VARCHAR(150) NOT NULL,
                                  description TEXT,
                                  category VARCHAR(50) NOT NULL,
                                  priority VARCHAR(10) NOT NULL,
                                  due_date DATE NOT NULL,
                                  completed BOOLEAN NOT NULL,
                                  arquivada_em TIMESTAMP WITH TIME ZONE
                                      NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Copiar as tarefas sem proprietario
INSERT INTO tarefa_arquivada (
    id,
    title,
    description,
    category,
    priority,
    due_date,
    completed
)
SELECT
    id,
    title,
    description,
    category,
    priority,
    due_date,
    completed
FROM tarefa
WHERE usuario_id IS NULL;

-- Remover da tabela principal os registros arquivados
DELETE FROM tarefa
WHERE usuario_id IS NULL;

-- Tornar obrigatorio o proprietario de cada tarefa
ALTER TABLE tarefa
    ALTER COLUMN usuario_id SET NOT NULL;

CREATE TABLE usuario (
                         id BIGSERIAL PRIMARY KEY,
                         nome VARCHAR(100) NOT NULL,
                         email VARCHAR(150) NOT NULL UNIQUE,
                         senha_hash VARCHAR(255) NOT NULL
);

ALTER TABLE tarefa
    ADD COLUMN usuario_id BIGINT;

ALTER TABLE tarefa
    ADD CONSTRAINT fk_tarefa_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuario(id);

CREATE INDEX idx_tarefa_usuario
    ON tarefa(usuario_id);
CREATE TABLE tarefa (
                        id          BIGSERIAL PRIMARY KEY,
                        title       VARCHAR(150) NOT NULL,
                        description TEXT,
                        category    VARCHAR(50) NOT NULL,
                        priority    VARCHAR(10) NOT NULL,
                        due_date    DATE NOT NULL,
                        completed   BOOLEAN NOT NULL DEFAULT FALSE
);
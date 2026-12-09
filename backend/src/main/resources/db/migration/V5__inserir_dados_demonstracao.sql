WITH usuario_demo AS (
INSERT INTO usuario (nome, email, senha_hash)
VALUES (
    'Demonstração TaskFlow',
    'demonstracao@ifpa.example',
    '${demo_password_hash}'
    )
    RETURNING id
    )
INSERT INTO tarefa (
    title,
    description,
    category,
    priority,
    due_date,
    completed,
    usuario_id
)
SELECT
    dados.title,
    dados.description,
    dados.category,
    dados.priority,
    dados.due_date,
    dados.completed,
    usuario_demo.id
FROM usuario_demo
         CROSS JOIN (
    VALUES
        (
            'Estudar para a prova de matemática',
            'Revisar funções, geometria e análise combinatória.',
            'Estudos',
            'alta',
            CURRENT_DATE + 2,
            FALSE
        ),
        (
            'Revisar conteúdos de programação',
            'Revisar Angular, Java e banco de dados.',
            'Estudos',
            'media',
            CURRENT_DATE - 1,
            TRUE
        ),
        (
            'Finalizar apresentação do TaskFlow',
            'Preparar a demonstração e organizar as falas da equipe.',
            'Trabalhos',
            'alta',
            CURRENT_DATE + 5,
            FALSE
        ),
        (
            'Atualizar documentação do projeto',
            'Revisar o README e documentar as funcionalidades.',
            'Trabalhos',
            'media',
            CURRENT_DATE,
            TRUE
        ),
        (
            'Organizar rotina semanal',
            'Planejar os horários de estudo e compromissos.',
            'Pessoal',
            'baixa',
            CURRENT_DATE + 7,
            FALSE
        ),
        (
            'Praticar atividade física',
            'Realizar uma atividade física durante a semana.',
            'Pessoal',
            'baixa',
            CURRENT_DATE - 2,
            TRUE
        )
) AS dados (
            title,
            description,
            category,
            priority,
            due_date,
            completed
    );
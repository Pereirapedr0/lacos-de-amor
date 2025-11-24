-- Adicionar campos de gênero e raça à tabela pacientes
ALTER TABLE pacientes 
ADD COLUMN genero text,
ADD COLUMN raca text;

-- Adicionar índice para melhor performance nas buscas
CREATE INDEX idx_pacientes_nome ON pacientes(nome);
CREATE INDEX idx_funcionarios_nome ON funcionarios(nome);
CREATE INDEX idx_estoque_nome ON estoque(nome);
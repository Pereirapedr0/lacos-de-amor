-- Criar tabela de pacientes
CREATE TABLE IF NOT EXISTS public.pacientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  cpf TEXT UNIQUE NOT NULL,
  data_nascimento DATE NOT NULL,
  telefone TEXT NOT NULL,
  email TEXT,
  endereco TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Criar tabela de prontuários
CREATE TABLE IF NOT EXISTS public.prontuarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paciente_id UUID NOT NULL REFERENCES public.pacientes(id) ON DELETE CASCADE,
  data_consulta TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  queixa_principal TEXT,
  historia_clinica TEXT,
  diagnostico TEXT,
  prescricao TEXT,
  observacoes TEXT,
  medico_responsavel TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Criar tabela de funcionários
CREATE TABLE IF NOT EXISTS public.funcionarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  cpf TEXT UNIQUE NOT NULL,
  cargo TEXT NOT NULL,
  especialidade TEXT,
  telefone TEXT NOT NULL,
  email TEXT,
  horario_entrada TIME,
  horario_saida TIME,
  status TEXT DEFAULT 'ativo' CHECK (status IN ('ativo', 'inativo', 'ferias')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Criar tabela de escala de trabalho
CREATE TABLE IF NOT EXISTS public.escalas_trabalho (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  funcionario_id UUID NOT NULL REFERENCES public.funcionarios(id) ON DELETE CASCADE,
  data DATE NOT NULL,
  turno TEXT NOT NULL CHECK (turno IN ('manha', 'tarde', 'noite', 'plantao')),
  horario_inicio TIME NOT NULL,
  horario_fim TIME NOT NULL,
  observacoes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Criar tabela de estoque
CREATE TABLE IF NOT EXISTS public.estoque (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  categoria TEXT NOT NULL,
  quantidade INTEGER NOT NULL DEFAULT 0,
  quantidade_minima INTEGER NOT NULL DEFAULT 10,
  unidade_medida TEXT NOT NULL,
  localizacao TEXT,
  observacoes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Criar tabela de empréstimos de materiais
CREATE TABLE IF NOT EXISTS public.emprestimos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_estoque_id UUID NOT NULL REFERENCES public.estoque(id) ON DELETE CASCADE,
  funcionario_id UUID NOT NULL REFERENCES public.funcionarios(id),
  quantidade INTEGER NOT NULL,
  data_emprestimo TIMESTAMP WITH TIME ZONE DEFAULT now(),
  data_devolucao_prevista DATE NOT NULL,
  data_devolucao_real DATE,
  status TEXT DEFAULT 'emprestado' CHECK (status IN ('emprestado', 'devolvido', 'atrasado')),
  observacoes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Criar tabela de agendamentos
CREATE TABLE IF NOT EXISTS public.agendamentos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paciente_id UUID NOT NULL REFERENCES public.pacientes(id) ON DELETE CASCADE,
  funcionario_id UUID NOT NULL REFERENCES public.funcionarios(id),
  data_consulta TIMESTAMP WITH TIME ZONE NOT NULL,
  especialidade TEXT NOT NULL,
  status TEXT DEFAULT 'pendente' CHECK (status IN ('pendente', 'confirmado', 'realizado', 'cancelado')),
  observacoes TEXT,
  lembrete_enviado BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Habilitar Row Level Security
ALTER TABLE public.pacientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prontuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.funcionarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.escalas_trabalho ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.estoque ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.emprestimos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agendamentos ENABLE ROW LEVEL SECURITY;

-- Políticas RLS (temporariamente abertas para desenvolvimento - devem ser ajustadas com autenticação)
CREATE POLICY "Permitir leitura de pacientes" ON public.pacientes FOR SELECT USING (true);
CREATE POLICY "Permitir inserção de pacientes" ON public.pacientes FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir atualização de pacientes" ON public.pacientes FOR UPDATE USING (true);
CREATE POLICY "Permitir exclusão de pacientes" ON public.pacientes FOR DELETE USING (true);

CREATE POLICY "Permitir leitura de prontuários" ON public.prontuarios FOR SELECT USING (true);
CREATE POLICY "Permitir inserção de prontuários" ON public.prontuarios FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir atualização de prontuários" ON public.prontuarios FOR UPDATE USING (true);

CREATE POLICY "Permitir leitura de funcionários" ON public.funcionarios FOR SELECT USING (true);
CREATE POLICY "Permitir inserção de funcionários" ON public.funcionarios FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir atualização de funcionários" ON public.funcionarios FOR UPDATE USING (true);
CREATE POLICY "Permitir exclusão de funcionários" ON public.funcionarios FOR DELETE USING (true);

CREATE POLICY "Permitir leitura de escalas" ON public.escalas_trabalho FOR SELECT USING (true);
CREATE POLICY "Permitir inserção de escalas" ON public.escalas_trabalho FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir atualização de escalas" ON public.escalas_trabalho FOR UPDATE USING (true);
CREATE POLICY "Permitir exclusão de escalas" ON public.escalas_trabalho FOR DELETE USING (true);

CREATE POLICY "Permitir leitura de estoque" ON public.estoque FOR SELECT USING (true);
CREATE POLICY "Permitir inserção de estoque" ON public.estoque FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir atualização de estoque" ON public.estoque FOR UPDATE USING (true);
CREATE POLICY "Permitir exclusão de estoque" ON public.estoque FOR DELETE USING (true);

CREATE POLICY "Permitir leitura de empréstimos" ON public.emprestimos FOR SELECT USING (true);
CREATE POLICY "Permitir inserção de empréstimos" ON public.emprestimos FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir atualização de empréstimos" ON public.emprestimos FOR UPDATE USING (true);

CREATE POLICY "Permitir leitura de agendamentos" ON public.agendamentos FOR SELECT USING (true);
CREATE POLICY "Permitir inserção de agendamentos" ON public.agendamentos FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir atualização de agendamentos" ON public.agendamentos FOR UPDATE USING (true);
CREATE POLICY "Permitir exclusão de agendamentos" ON public.agendamentos FOR DELETE USING (true);

-- Criar função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Criar triggers para atualizar updated_at
CREATE TRIGGER update_pacientes_updated_at
  BEFORE UPDATE ON public.pacientes
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_funcionarios_updated_at
  BEFORE UPDATE ON public.funcionarios
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_estoque_updated_at
  BEFORE UPDATE ON public.estoque
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_agendamentos_updated_at
  BEFORE UPDATE ON public.agendamentos
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Criar índices para melhorar performance
CREATE INDEX IF NOT EXISTS idx_pacientes_cpf ON public.pacientes(cpf);
CREATE INDEX IF NOT EXISTS idx_prontuarios_paciente ON public.prontuarios(paciente_id);
CREATE INDEX IF NOT EXISTS idx_funcionarios_cpf ON public.funcionarios(cpf);
CREATE INDEX IF NOT EXISTS idx_escalas_funcionario ON public.escalas_trabalho(funcionario_id);
CREATE INDEX IF NOT EXISTS idx_escalas_data ON public.escalas_trabalho(data);
CREATE INDEX IF NOT EXISTS idx_emprestimos_item ON public.emprestimos(item_estoque_id);
CREATE INDEX IF NOT EXISTS idx_emprestimos_funcionario ON public.emprestimos(funcionario_id);
CREATE INDEX IF NOT EXISTS idx_agendamentos_paciente ON public.agendamentos(paciente_id);
CREATE INDEX IF NOT EXISTS idx_agendamentos_funcionario ON public.agendamentos(funcionario_id);
CREATE INDEX IF NOT EXISTS idx_agendamentos_data ON public.agendamentos(data_consulta);

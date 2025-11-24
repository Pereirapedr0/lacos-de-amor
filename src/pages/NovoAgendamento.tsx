import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

export default function NovoAgendamento() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [pacientes, setPacientes] = useState<{ id: string; nome: string; cpf: string }[]>([]);
  const [funcionarios, setFuncionarios] = useState<{ id: string; nome: string; especialidade: string }[]>([]);
  const [formData, setFormData] = useState({
    paciente_id: "",
    funcionario_id: "",
    data_consulta: "",
    horario: "",
    especialidade: "",
    observacoes: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data: pacData, error: pacError } = await supabase
        .from("pacientes")
        .select("*")
        .order("nome");

      if (pacError) throw pacError;
      setPacientes(pacData || []);

      const { data: funcData, error: funcError } = await supabase
        .from("funcionarios")
        .select("*")
        .in("cargo", ["Médico", "Médica"])
        .eq("status", "ativo")
        .order("nome");

      if (funcError) throw funcError;
      setFuncionarios(funcData || []);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao carregar dados.";
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const dataConsulta = new Date(`${formData.data_consulta}T${formData.horario}:00`);

      const { error } = await supabase.from("agendamentos").insert([
        {
          paciente_id: formData.paciente_id,
          funcionario_id: formData.funcionario_id,
          data_consulta: dataConsulta.toISOString(),
          especialidade: formData.especialidade,
          observacoes: formData.observacoes,
          status: "confirmado",
        },
      ]);

      if (error) throw error;

      // Buscar dados do paciente para enviar mensagem
      const { data: pacienteData } = await supabase
        .from("pacientes")
        .select("nome, telefone")
        .eq("id", formData.paciente_id)
        .single();

      if (pacienteData && pacienteData.telefone) {
        // Chamar edge function para enviar mensagem de confirmação
        await supabase.functions.invoke("enviar-lembrete-whatsapp", {
          body: {
            telefone: pacienteData.telefone,
            nome: pacienteData.nome,
            data_consulta: formData.data_consulta,
            horario: formData.horario,
            tipo: "confirmacao",
          },
        });
      }

      toast({
        title: "Sucesso!",
        description: "Agendamento realizado e notificação enviada.",
      });
      navigate("/agendamentos");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao criar agendamento.";
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (field === "funcionario_id") {
      const funcionario = funcionarios.find((f) => f.id === value);
      if (funcionario?.especialidade) {
        setFormData((prev) => ({ ...prev, especialidade: funcionario.especialidade }));
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/agendamentos")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Novo Agendamento</h1>
          <p className="text-muted-foreground mt-1">Agende uma nova consulta</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dados do Agendamento</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="paciente_id">Paciente *</Label>
                <Select
                  value={formData.paciente_id}
                  onValueChange={(value) => handleChange("paciente_id", value)}
                >
                  <SelectTrigger id="paciente_id">
                    <SelectValue placeholder="Selecione o paciente" />
                  </SelectTrigger>
                  <SelectContent>
                    {pacientes.map((pac) => (
                      <SelectItem key={pac.id} value={pac.id}>
                        {pac.nome} - {pac.cpf}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="funcionario_id">Médico *</Label>
                <Select
                  value={formData.funcionario_id}
                  onValueChange={(value) => handleChange("funcionario_id", value)}
                >
                  <SelectTrigger id="funcionario_id">
                    <SelectValue placeholder="Selecione o médico" />
                  </SelectTrigger>
                  <SelectContent>
                    {funcionarios.map((func) => (
                      <SelectItem key={func.id} value={func.id}>
                        {func.nome} - {func.especialidade || "Geral"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="data_consulta">Data da Consulta *</Label>
                <Input
                  id="data_consulta"
                  type="date"
                  required
                  value={formData.data_consulta}
                  onChange={(e) => handleChange("data_consulta", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="horario">Horário *</Label>
                <Input
                  id="horario"
                  type="time"
                  required
                  value={formData.horario}
                  onChange={(e) => handleChange("horario", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="especialidade">Especialidade *</Label>
                <Input
                  id="especialidade"
                  required
                  value={formData.especialidade}
                  onChange={(e) => handleChange("especialidade", e.target.value)}
                  placeholder="Ex: Cardiologia, Pediatria"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="observacoes">Observações</Label>
                <Textarea
                  id="observacoes"
                  value={formData.observacoes}
                  onChange={(e) => handleChange("observacoes", e.target.value)}
                  placeholder="Informações adicionais sobre a consulta"
                />
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <Button type="button" variant="outline" onClick={() => navigate("/agendamentos")}>
                Cancelar
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Salvando..." : "Agendar Consulta"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

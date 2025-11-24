import { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Escala {
  id: string;
  data: string;
  horario_inicio: string;
  horario_fim: string;
  turno: string;
  observacoes: string | null;
}

export default function EscalaFuncionario() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [funcionario, setFuncionario] = useState<{ nome: string; cargo: string } | null>(null);
  const [escalas, setEscalas] = useState<Escala[]>([]);
  const [novaEscala, setNovaEscala] = useState({
    data: "",
    horario_inicio: "",
    horario_fim: "",
    turno: "",
    observacoes: "",
  });

  const loadData = useCallback(async () => {
    try {
      const { data: funcData, error: funcError } = await supabase
        .from("funcionarios")
        .select("*")
        .eq("id", id)
        .single();

      if (funcError) throw funcError;
      setFuncionario(funcData);

      const { data: escalasData, error: escalasError } = await supabase
        .from("escalas_trabalho")
        .select("*")
        .eq("funcionario_id", id)
        .order("data", { ascending: true });

      if (escalasError) throw escalasError;
      setEscalas(escalasData || []);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao carregar dados.";
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAddEscala = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { error } = await supabase.from("escalas_trabalho").insert([
        {
          funcionario_id: id,
          ...novaEscala,
        },
      ]);

      if (error) throw error;

      toast({
        title: "Sucesso!",
        description: "Escala adicionada com sucesso.",
      });

      setNovaEscala({
        data: "",
        horario_inicio: "",
        horario_fim: "",
        turno: "",
        observacoes: "",
      });
      loadData();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao adicionar escala.";
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleDeleteEscala = async (escalaId: string) => {
    try {
      const { error } = await supabase.from("escalas_trabalho").delete().eq("id", escalaId);

      if (error) throw error;

      toast({
        title: "Sucesso!",
        description: "Escala removida com sucesso.",
      });
      loadData();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao remover escala.";
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return <div className="p-6">Carregando...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/funcionarios")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Escala de Trabalho</h1>
          <p className="text-muted-foreground mt-1">
            {funcionario?.nome} - {funcionario?.cargo}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Adicionar Nova Escala</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddEscala} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="data">Data *</Label>
                <Input
                  id="data"
                  type="date"
                  required
                  value={novaEscala.data}
                  onChange={(e) => setNovaEscala({ ...novaEscala, data: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="horario_inicio">Horário Início *</Label>
                <Input
                  id="horario_inicio"
                  type="time"
                  required
                  value={novaEscala.horario_inicio}
                  onChange={(e) => setNovaEscala({ ...novaEscala, horario_inicio: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="horario_fim">Horário Fim *</Label>
                <Input
                  id="horario_fim"
                  type="time"
                  required
                  value={novaEscala.horario_fim}
                  onChange={(e) => setNovaEscala({ ...novaEscala, horario_fim: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="turno">Turno *</Label>
                <Select
                  value={novaEscala.turno}
                  onValueChange={(value) => setNovaEscala({ ...novaEscala, turno: value })}
                >
                  <SelectTrigger id="turno">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manhã">Manhã</SelectItem>
                    <SelectItem value="tarde">Tarde</SelectItem>
                    <SelectItem value="noite">Noite</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-4">
                <Label htmlFor="observacoes">Observações</Label>
                <Textarea
                  id="observacoes"
                  value={novaEscala.observacoes}
                  onChange={(e) => setNovaEscala({ ...novaEscala, observacoes: e.target.value })}
                  placeholder="Observações sobre esta escala"
                />
              </div>
            </div>

            <Button type="submit" className="gap-2">
              <Plus className="h-4 w-4" />
              Adicionar Escala
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Escalas Cadastradas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {escalas.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">Nenhuma escala cadastrada ainda.</p>
            ) : (
              escalas.map((escala) => (
                <div
                  key={escala.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div className="space-y-1">
                    <p className="font-semibold text-foreground">
                      {new Date(escala.data + "T00:00:00").toLocaleDateString("pt-BR")} - {escala.turno}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {escala.horario_inicio} às {escala.horario_fim}
                    </p>
                    {escala.observacoes && (
                      <p className="text-sm text-muted-foreground">{escala.observacoes}</p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteEscala(escala.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

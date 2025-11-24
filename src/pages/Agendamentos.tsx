import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Plus, Clock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Agendamento {
  id: string;
  data_consulta: string;
  status: string;
  especialidade: string;
  pacientes: { nome: string };
  funcionarios: { nome: string };
}

export default function Agendamentos() {
  const navigate = useNavigate();
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAgendamentos();
  }, []);

  const loadAgendamentos = async () => {
    try {
      const { data, error } = await supabase
        .from("agendamentos")
        .select(`
          *,
          pacientes (nome),
          funcionarios (nome)
        `)
        .order("data_consulta", { ascending: true });

      if (error) throw error;
      setAgendamentos(data || []);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao carregar agendamentos.";
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };



  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmado":
        return (
          <Badge variant="outline" className="border-success text-success">
            Confirmado
          </Badge>
        );
      case "pendente":
        return (
          <Badge className="border-warning bg-warning/10 text-warning">
            Pendente
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const isToday = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isTomorrow = (dateStr: string) => {
    const date = new Date(dateStr);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return (
      date.getDate() === tomorrow.getDate() &&
      date.getMonth() === tomorrow.getMonth() &&
      date.getFullYear() === tomorrow.getFullYear()
    );
  };

  const todayAgendamentos = agendamentos.filter((a) => isToday(a.data_consulta));
  const tomorrowAgendamentos = agendamentos.filter((a) => isTomorrow(a.data_consulta));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Agendamentos</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie as consultas agendadas e envie lembretes automáticos
          </p>
        </div>
        <Button className="gap-2" onClick={() => navigate("/agendamentos/novo")}>
          <Plus className="h-4 w-4" />
          Nova Consulta
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Hoje - 20/01/2025</h3>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-center text-muted-foreground py-8">Carregando...</p>
            ) : todayAgendamentos.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhum agendamento para hoje.
              </p>
            ) : (
              <div className="space-y-3">
                {todayAgendamentos.map((agendamento) => (
                  <div
                    key={agendamento.id}
                    className="rounded-lg border border-border p-4 transition-colors hover:bg-accent"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="font-semibold text-foreground">
                          {agendamento.pacientes?.nome}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {agendamento.funcionarios?.nome} - {agendamento.especialidade}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {formatTime(agendamento.data_consulta)}
                        </div>
                      </div>
                      {getStatusBadge(agendamento.status)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Amanhã - 21/01/2025</h3>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-center text-muted-foreground py-8">Carregando...</p>
            ) : tomorrowAgendamentos.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhum agendamento para amanhã.
              </p>
            ) : (
              <div className="space-y-3">
                {tomorrowAgendamentos.map((agendamento) => (
                  <div
                    key={agendamento.id}
                    className="rounded-lg border border-border p-4 transition-colors hover:bg-accent"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <p className="font-semibold text-foreground">
                          {agendamento.pacientes?.nome}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {agendamento.funcionarios?.nome} - {agendamento.especialidade}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {formatTime(agendamento.data_consulta)}
                        </div>
                      </div>
                      {getStatusBadge(agendamento.status)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

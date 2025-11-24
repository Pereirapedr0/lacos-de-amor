import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Paciente {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  data_nascimento: string;
}

export default function Pacientes() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPacientes();
  }, []);

  const loadPacientes = async () => {
    try {
      const { data, error } = await supabase
        .from("pacientes")
        .select("*")
        .order("nome");

      if (error) throw error;
      setPacientes(data || []);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao carregar pacientes.";
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredPacientes = pacientes.filter((paciente) =>
    paciente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paciente.cpf.includes(searchTerm) ||
    paciente.telefone.includes(searchTerm)
  );

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("pt-BR");
  };



  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Pacientes</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie os pacientes cadastrados no sistema
          </p>
        </div>
        <Button className="gap-2" onClick={() => navigate("/pacientes/novo")}>
          <Plus className="h-4 w-4" />
          Novo Paciente
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome, CPF ou telefone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center text-muted-foreground py-8">Carregando...</p>
          ) : filteredPacientes.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Nenhum paciente encontrado.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredPacientes.map((paciente) => (
                <div
                  key={paciente.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-accent"
                >
                  <div className="space-y-1">
                    <p className="font-semibold text-foreground">{paciente.nome}</p>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>CPF: {paciente.cpf}</span>
                      <span>Tel: {paciente.telefone}</span>
                      <span>Email: {paciente.email}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Data de nascimento</p>
                    <p className="font-medium text-foreground">
                      {formatDate(paciente.data_nascimento)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

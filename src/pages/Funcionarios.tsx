import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Funcionario {
  id: string;
  nome: string;
  cargo: string;
  especialidade: string;
  telefone: string;
  status: string;
}

export default function Funcionarios() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFuncionarios();
  }, []);

  const loadFuncionarios = async () => {
    try {
      const { data, error } = await supabase
        .from("funcionarios")
        .select("*")
        .order("nome");

      if (error) throw error;
      setFuncionarios(data || []);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao carregar funcionários.";
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredFuncionarios = funcionarios.filter((func) =>
    func.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    func.cargo.toLowerCase().includes(searchTerm.toLowerCase())
  );



  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Funcionários</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie os funcionários e suas escalas de trabalho
          </p>
        </div>
        <Button className="gap-2" onClick={() => navigate("/funcionarios/novo")}>
          <Plus className="h-4 w-4" />
          Novo Funcionário
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome ou cargo..."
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
          ) : filteredFuncionarios.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Nenhum funcionário encontrado.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredFuncionarios.map((funcionario) => (
                <div
                  key={funcionario.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-accent"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <p className="font-semibold text-foreground">{funcionario.nome}</p>
                      <Badge variant="secondary">{funcionario.cargo}</Badge>
                      <Badge
                        variant="outline"
                        className="border-success text-success"
                      >
                        {funcionario.status}
                      </Badge>
                    </div>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>Especialidade: {funcionario.especialidade}</span>
                      <span>Tel: {funcionario.telefone}</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/funcionarios/${funcionario.id}/escala`)}
                  >
                    Ver Escala
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

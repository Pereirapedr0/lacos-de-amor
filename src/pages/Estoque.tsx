import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface EstoqueItem {
  id: string;
  nome: string;
  categoria: string;
  quantidade: number;
  quantidade_minima: number;
  unidade_medida: string;
}

export default function Estoque() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [itens, setItens] = useState<EstoqueItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItens();
  }, []);

  const loadItens = async () => {
    try {
      const { data, error } = await supabase
        .from("estoque")
        .select("*")
        .order("nome");

      if (error) throw error;
      setItens(data || []);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao carregar estoque.";
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredItens = itens.filter((item) =>
    item.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getItemStatus = (item: EstoqueItem) => {
    if (item.quantidade === 0) return "critico";
    if (item.quantidade <= item.quantidade_minima) return "baixo";
    return "ok";
  };



  const getStatusBadge = (status: string) => {
    switch (status) {
      case "critico":
        return (
          <Badge variant="destructive" className="gap-1">
            <AlertTriangle className="h-3 w-3" />
            Crítico
          </Badge>
        );
      case "baixo":
        return (
          <Badge className="gap-1 border-warning bg-warning/10 text-warning">
            <AlertTriangle className="h-3 w-3" />
            Baixo
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="border-success text-success">
            Normal
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Estoque</h1>
          <p className="text-muted-foreground mt-1">
            Controle de insumos, medicamentos e equipamentos
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate("/estoque/novo-emprestimo")}>
            Registrar Empréstimo
          </Button>
          <Button className="gap-2" onClick={() => navigate("/estoque/novo")}>
            <Plus className="h-4 w-4" />
            Adicionar Item
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome ou categoria..."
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
          ) : filteredItens.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Nenhum item encontrado.
            </p>
          ) : (
            <div className="space-y-4">
              {filteredItens.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-accent"
                >
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-3">
                      <p className="font-semibold text-foreground">{item.nome}</p>
                      {getStatusBadge(getItemStatus(item))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Categoria: {item.categoria}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">
                      {item.quantidade}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {item.unidade_medida} (mín: {item.quantidade_minima})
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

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

export default function NovoEmprestimo() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [itensEstoque, setItensEstoque] = useState<{ id: string; nome: string; quantidade: number; unidade_medida: string }[]>([]);
  const [funcionarios, setFuncionarios] = useState<{ id: string; nome: string; cargo: string }[]>([]);
  const [formData, setFormData] = useState({
    item_estoque_id: "",
    funcionario_id: "",
    quantidade: "",
    data_devolucao_prevista: "",
    observacoes: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data: itensData, error: itensError } = await supabase
        .from("estoque")
        .select("*")
        .order("nome");

      if (itensError) throw itensError;
      setItensEstoque(itensData || []);

      const { data: funcData, error: funcError } = await supabase
        .from("funcionarios")
        .select("*")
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
      const itemSelecionado = itensEstoque.find((item) => item.id === formData.item_estoque_id);

      if (itemSelecionado && parseInt(formData.quantidade) > itemSelecionado.quantidade) {
        throw new Error("Quantidade solicitada maior que a disponível em estoque");
      }

      const { error: emprestimoError } = await supabase.from("emprestimos").insert([
        {
          ...formData,
          quantidade: parseInt(formData.quantidade),
        },
      ]);

      if (emprestimoError) throw emprestimoError;

      const novaQuantidade = itemSelecionado.quantidade - parseInt(formData.quantidade);
      const { error: estoqueError } = await supabase
        .from("estoque")
        .update({ quantidade: novaQuantidade })
        .eq("id", formData.item_estoque_id);

      if (estoqueError) throw estoqueError;

      toast({
        title: "Sucesso!",
        description: "Empréstimo registrado com sucesso.",
      });
      navigate("/estoque");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao registrar empréstimo.";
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
  };

  const itemSelecionado = itensEstoque.find((item) => item.id === formData.item_estoque_id);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/estoque")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Registrar Empréstimo</h1>
          <p className="text-muted-foreground mt-1">Registre um novo empréstimo de material</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dados do Empréstimo</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="item_estoque_id">Item *</Label>
                <Select
                  value={formData.item_estoque_id}
                  onValueChange={(value) => handleChange("item_estoque_id", value)}
                >
                  <SelectTrigger id="item_estoque_id">
                    <SelectValue placeholder="Selecione o item" />
                  </SelectTrigger>
                  <SelectContent>
                    {itensEstoque.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.nome} (Disponível: {item.quantidade} {item.unidade_medida})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="funcionario_id">Funcionário *</Label>
                <Select
                  value={formData.funcionario_id}
                  onValueChange={(value) => handleChange("funcionario_id", value)}
                >
                  <SelectTrigger id="funcionario_id">
                    <SelectValue placeholder="Selecione o funcionário" />
                  </SelectTrigger>
                  <SelectContent>
                    {funcionarios.map((func) => (
                      <SelectItem key={func.id} value={func.id}>
                        {func.nome} - {func.cargo}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantidade">Quantidade *</Label>
                <Input
                  id="quantidade"
                  type="number"
                  required
                  min="1"
                  max={itemSelecionado?.quantidade || 999999}
                  value={formData.quantidade}
                  onChange={(e) => handleChange("quantidade", e.target.value)}
                  placeholder="0"
                />
                {itemSelecionado && (
                  <p className="text-sm text-muted-foreground">
                    Disponível: {itemSelecionado.quantidade} {itemSelecionado.unidade_medida}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="data_devolucao_prevista">Data de Devolução Prevista *</Label>
                <Input
                  id="data_devolucao_prevista"
                  type="date"
                  required
                  value={formData.data_devolucao_prevista}
                  onChange={(e) => handleChange("data_devolucao_prevista", e.target.value)}
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="observacoes">Observações</Label>
                <Textarea
                  id="observacoes"
                  value={formData.observacoes}
                  onChange={(e) => handleChange("observacoes", e.target.value)}
                  placeholder="Informações adicionais sobre o empréstimo"
                />
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <Button type="button" variant="outline" onClick={() => navigate("/estoque")}>
                Cancelar
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Salvando..." : "Registrar Empréstimo"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

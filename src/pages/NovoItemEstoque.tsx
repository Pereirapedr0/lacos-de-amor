import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

export default function NovoItemEstoque() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    categoria: "",
    quantidade: "",
    quantidade_minima: "",
    unidade_medida: "",
    localizacao: "",
    observacoes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from("estoque").insert([
        {
          ...formData,
          quantidade: parseInt(formData.quantidade),
          quantidade_minima: parseInt(formData.quantidade_minima),
        },
      ]);

      if (error) throw error;

      toast({
        title: "Sucesso!",
        description: "Item adicionado ao estoque com sucesso.",
      });
      navigate("/estoque");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro ao adicionar item.";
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

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/estoque")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Adicionar Item ao Estoque</h1>
          <p className="text-muted-foreground mt-1">Cadastre um novo item no estoque</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dados do Item</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome do Item *</Label>
                <Input
                  id="nome"
                  required
                  value={formData.nome}
                  onChange={(e) => handleChange("nome", e.target.value)}
                  placeholder="Nome do item"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="categoria">Categoria *</Label>
                <Input
                  id="categoria"
                  required
                  value={formData.categoria}
                  onChange={(e) => handleChange("categoria", e.target.value)}
                  placeholder="Ex: Material Descartável, EPI, Medicamento"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantidade">Quantidade Atual *</Label>
                <Input
                  id="quantidade"
                  type="number"
                  required
                  min="0"
                  value={formData.quantidade}
                  onChange={(e) => handleChange("quantidade", e.target.value)}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantidade_minima">Quantidade Mínima *</Label>
                <Input
                  id="quantidade_minima"
                  type="number"
                  required
                  min="0"
                  value={formData.quantidade_minima}
                  onChange={(e) => handleChange("quantidade_minima", e.target.value)}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="unidade_medida">Unidade de Medida *</Label>
                <Input
                  id="unidade_medida"
                  required
                  value={formData.unidade_medida}
                  onChange={(e) => handleChange("unidade_medida", e.target.value)}
                  placeholder="Ex: unidades, caixas, pacotes"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="localizacao">Localização</Label>
                <Input
                  id="localizacao"
                  value={formData.localizacao}
                  onChange={(e) => handleChange("localizacao", e.target.value)}
                  placeholder="Ex: Armário 1, Prateleira 2"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="observacoes">Observações</Label>
                <Textarea
                  id="observacoes"
                  value={formData.observacoes}
                  onChange={(e) => handleChange("observacoes", e.target.value)}
                  placeholder="Informações adicionais sobre o item"
                />
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <Button type="button" variant="outline" onClick={() => navigate("/estoque")}>
                Cancelar
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Salvando..." : "Adicionar Item"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

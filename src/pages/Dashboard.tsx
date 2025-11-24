import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCog, Package, Calendar } from "lucide-react";

const stats = [
  {
    name: "Total de Pacientes",
    value: "245",
    icon: Users,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    name: "Funcionários Ativos",
    value: "18",
    icon: UserCog,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    name: "Itens em Estoque",
    value: "432",
    icon: Package,
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    name: "Consultas Hoje",
    value: "12",
    icon: Calendar,
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Visão geral do sistema de gestão da clínica
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.name}
              </CardTitle>
              <div className={cn(stat.bgColor, "rounded-lg p-2")}>
                <stat.icon className={cn("h-5 w-5", stat.color)} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Próximas Consultas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div>
                  <p className="font-medium text-foreground">João Silva</p>
                  <p className="text-sm text-muted-foreground">09:00 - Dr. Maria</p>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  Hoje
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div>
                  <p className="font-medium text-foreground">Ana Santos</p>
                  <p className="text-sm text-muted-foreground">10:30 - Dr. Carlos</p>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  Hoje
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alertas de Estoque</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div>
                  <p className="font-medium text-foreground">Luvas Cirúrgicas</p>
                  <p className="text-sm text-muted-foreground">15 unidades restantes</p>
                </div>
                <span className="rounded-full bg-warning/10 px-3 py-1 text-xs font-medium text-warning">
                  Baixo
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div>
                  <p className="font-medium text-foreground">Máscaras N95</p>
                  <p className="text-sm text-muted-foreground">8 unidades restantes</p>
                </div>
                <span className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">
                  Crítico
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

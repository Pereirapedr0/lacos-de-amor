import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Pacientes from "./pages/Pacientes";
import NovoPaciente from "./pages/NovoPaciente";
import Funcionarios from "./pages/Funcionarios";
import NovoFuncionario from "./pages/NovoFuncionario";
import EscalaFuncionario from "./pages/EscalaFuncionario";
import Estoque from "./pages/Estoque";
import NovoItemEstoque from "./pages/NovoItemEstoque";
import NovoEmprestimo from "./pages/NovoEmprestimo";
import Agendamentos from "./pages/Agendamentos";
import NovoAgendamento from "./pages/NovoAgendamento";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Dashboard /></Layout>} />
          <Route path="/pacientes" element={<Layout><Pacientes /></Layout>} />
          <Route path="/pacientes/novo" element={<Layout><NovoPaciente /></Layout>} />
          <Route path="/funcionarios" element={<Layout><Funcionarios /></Layout>} />
          <Route path="/funcionarios/novo" element={<Layout><NovoFuncionario /></Layout>} />
          <Route path="/funcionarios/:id/escala" element={<Layout><EscalaFuncionario /></Layout>} />
          <Route path="/estoque" element={<Layout><Estoque /></Layout>} />
          <Route path="/estoque/novo" element={<Layout><NovoItemEstoque /></Layout>} />
          <Route path="/estoque/novo-emprestimo" element={<Layout><NovoEmprestimo /></Layout>} />
          <Route path="/agendamentos" element={<Layout><Agendamentos /></Layout>} />
          <Route path="/agendamentos/novo" element={<Layout><NovoAgendamento /></Layout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

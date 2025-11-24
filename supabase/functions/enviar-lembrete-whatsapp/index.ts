//import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface LembreteRequest {
  telefone: string;
  nome: string;
  data_consulta: string;
  horario: string;
  tipo: "confirmacao" | "lembrete";
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { telefone, nome, data_consulta, horario, tipo }: LembreteRequest = await req.json();

    const dataFormatada = new Date(data_consulta).toLocaleDateString("pt-BR");

    let mensagem = "";
    if (tipo === "confirmacao") {
      mensagem = `Olá ${nome}! Sua consulta foi agendada para ${dataFormatada} às ${horario}. Aguardamos você! 🏥`;
    } else {
      mensagem = `Olá ${nome}! Lembramos que sua consulta é hoje, ${dataFormatada}, às ${horario}. Não se esqueça! 🏥`;
    }

    // Formatar telefone para WhatsApp (remover caracteres especiais)
    const telefoneFormatado = telefone.replace(/\D/g, "");

    // Aqui você pode integrar com uma API de WhatsApp como Twilio, WhatsApp Business API, etc.
    // Por enquanto, vamos apenas logar a mensagem
    console.log(`Enviando mensagem para ${telefoneFormatado}: ${mensagem}`);

    // Exemplo de integração com API de WhatsApp (descomente e configure com suas credenciais)
    /*
    const WHATSAPP_API_URL = Deno.env.get("WHATSAPP_API_URL");
    const WHATSAPP_API_TOKEN = Deno.env.get("WHATSAPP_API_TOKEN");

    const response = await fetch(WHATSAPP_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${WHATSAPP_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: telefoneFormatado,
        message: mensagem,
      }),
    });

    if (!response.ok) {
      throw new Error("Erro ao enviar mensagem via WhatsApp");
    }
    */

    return new Response(
      JSON.stringify({
        success: true,
        message: "Mensagem enviada com sucesso",
        preview: mensagem
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Erro ao enviar lembrete:", error);
    return new Response(
      JSON.stringify({
        error: errorMessage,
        success: false
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

//serve(handler);

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      agendamentos: {
        Row: {
          created_at: string | null
          data_consulta: string
          especialidade: string
          funcionario_id: string
          id: string
          lembrete_enviado: boolean | null
          observacoes: string | null
          paciente_id: string
          status: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          data_consulta: string
          especialidade: string
          funcionario_id: string
          id?: string
          lembrete_enviado?: boolean | null
          observacoes?: string | null
          paciente_id: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          data_consulta?: string
          especialidade?: string
          funcionario_id?: string
          id?: string
          lembrete_enviado?: boolean | null
          observacoes?: string | null
          paciente_id?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agendamentos_funcionario_id_fkey"
            columns: ["funcionario_id"]
            isOneToOne: false
            referencedRelation: "funcionarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agendamentos_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
        ]
      }
      emprestimos: {
        Row: {
          created_at: string | null
          data_devolucao_prevista: string
          data_devolucao_real: string | null
          data_emprestimo: string | null
          funcionario_id: string
          id: string
          item_estoque_id: string
          observacoes: string | null
          quantidade: number
          status: string | null
        }
        Insert: {
          created_at?: string | null
          data_devolucao_prevista: string
          data_devolucao_real?: string | null
          data_emprestimo?: string | null
          funcionario_id: string
          id?: string
          item_estoque_id: string
          observacoes?: string | null
          quantidade: number
          status?: string | null
        }
        Update: {
          created_at?: string | null
          data_devolucao_prevista?: string
          data_devolucao_real?: string | null
          data_emprestimo?: string | null
          funcionario_id?: string
          id?: string
          item_estoque_id?: string
          observacoes?: string | null
          quantidade?: number
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emprestimos_funcionario_id_fkey"
            columns: ["funcionario_id"]
            isOneToOne: false
            referencedRelation: "funcionarios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emprestimos_item_estoque_id_fkey"
            columns: ["item_estoque_id"]
            isOneToOne: false
            referencedRelation: "estoque"
            referencedColumns: ["id"]
          },
        ]
      }
      escalas_trabalho: {
        Row: {
          created_at: string | null
          data: string
          funcionario_id: string
          horario_fim: string
          horario_inicio: string
          id: string
          observacoes: string | null
          turno: string
        }
        Insert: {
          created_at?: string | null
          data: string
          funcionario_id: string
          horario_fim: string
          horario_inicio: string
          id?: string
          observacoes?: string | null
          turno: string
        }
        Update: {
          created_at?: string | null
          data?: string
          funcionario_id?: string
          horario_fim?: string
          horario_inicio?: string
          id?: string
          observacoes?: string | null
          turno?: string
        }
        Relationships: [
          {
            foreignKeyName: "escalas_trabalho_funcionario_id_fkey"
            columns: ["funcionario_id"]
            isOneToOne: false
            referencedRelation: "funcionarios"
            referencedColumns: ["id"]
          },
        ]
      }
      estoque: {
        Row: {
          categoria: string
          created_at: string | null
          id: string
          localizacao: string | null
          nome: string
          observacoes: string | null
          quantidade: number
          quantidade_minima: number
          unidade_medida: string
          updated_at: string | null
        }
        Insert: {
          categoria: string
          created_at?: string | null
          id?: string
          localizacao?: string | null
          nome: string
          observacoes?: string | null
          quantidade?: number
          quantidade_minima?: number
          unidade_medida: string
          updated_at?: string | null
        }
        Update: {
          categoria?: string
          created_at?: string | null
          id?: string
          localizacao?: string | null
          nome?: string
          observacoes?: string | null
          quantidade?: number
          quantidade_minima?: number
          unidade_medida?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      funcionarios: {
        Row: {
          cargo: string
          cpf: string
          created_at: string | null
          email: string | null
          especialidade: string | null
          horario_entrada: string | null
          horario_saida: string | null
          id: string
          nome: string
          status: string | null
          telefone: string
          updated_at: string | null
        }
        Insert: {
          cargo: string
          cpf: string
          created_at?: string | null
          email?: string | null
          especialidade?: string | null
          horario_entrada?: string | null
          horario_saida?: string | null
          id?: string
          nome: string
          status?: string | null
          telefone: string
          updated_at?: string | null
        }
        Update: {
          cargo?: string
          cpf?: string
          created_at?: string | null
          email?: string | null
          especialidade?: string | null
          horario_entrada?: string | null
          horario_saida?: string | null
          id?: string
          nome?: string
          status?: string | null
          telefone?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      pacientes: {
        Row: {
          cpf: string
          created_at: string | null
          data_nascimento: string
          email: string | null
          endereco: string | null
          genero: string | null
          id: string
          nome: string
          raca: string | null
          telefone: string
          updated_at: string | null
        }
        Insert: {
          cpf: string
          created_at?: string | null
          data_nascimento: string
          email?: string | null
          endereco?: string | null
          genero?: string | null
          id?: string
          nome: string
          raca?: string | null
          telefone: string
          updated_at?: string | null
        }
        Update: {
          cpf?: string
          created_at?: string | null
          data_nascimento?: string
          email?: string | null
          endereco?: string | null
          genero?: string | null
          id?: string
          nome?: string
          raca?: string | null
          telefone?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      prontuarios: {
        Row: {
          created_at: string | null
          data_consulta: string
          diagnostico: string | null
          historia_clinica: string | null
          id: string
          medico_responsavel: string
          observacoes: string | null
          paciente_id: string
          prescricao: string | null
          queixa_principal: string | null
        }
        Insert: {
          created_at?: string | null
          data_consulta?: string
          diagnostico?: string | null
          historia_clinica?: string | null
          id?: string
          medico_responsavel: string
          observacoes?: string | null
          paciente_id: string
          prescricao?: string | null
          queixa_principal?: string | null
        }
        Update: {
          created_at?: string | null
          data_consulta?: string
          diagnostico?: string | null
          historia_clinica?: string | null
          id?: string
          medico_responsavel?: string
          observacoes?: string | null
          paciente_id?: string
          prescricao?: string | null
          queixa_principal?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prontuarios_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

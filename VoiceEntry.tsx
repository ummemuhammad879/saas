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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      beam_details: {
        Row: {
          beam_on_loom: number | null
          created_at: string
          id: string
          report_id: string
          sized_at_factory: number | null
          total_beams: number | null
          without_sizing: number | null
        }
        Insert: {
          beam_on_loom?: number | null
          created_at?: string
          id?: string
          report_id: string
          sized_at_factory?: number | null
          total_beams?: number | null
          without_sizing?: number | null
        }
        Update: {
          beam_on_loom?: number | null
          created_at?: string
          id?: string
          report_id?: string
          sized_at_factory?: number | null
          total_beams?: number | null
          without_sizing?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "beam_details_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "production_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      beam_register: {
        Row: {
          beam_number: string | null
          beam_on_loom: number | null
          created_at: string
          date: string
          fabric_type: string | null
          id: string
          notes: string | null
          sized_at_factory: number | null
          status: string | null
          total_ends: number | null
          updated_at: string
          warp_count: string | null
          without_sizing: number | null
        }
        Insert: {
          beam_number?: string | null
          beam_on_loom?: number | null
          created_at?: string
          date?: string
          fabric_type?: string | null
          id?: string
          notes?: string | null
          sized_at_factory?: number | null
          status?: string | null
          total_ends?: number | null
          updated_at?: string
          warp_count?: string | null
          without_sizing?: number | null
        }
        Update: {
          beam_number?: string | null
          beam_on_loom?: number | null
          created_at?: string
          date?: string
          fabric_type?: string | null
          id?: string
          notes?: string | null
          sized_at_factory?: number | null
          status?: string | null
          total_ends?: number | null
          updated_at?: string
          warp_count?: string | null
          without_sizing?: number | null
        }
        Relationships: []
      }
      efficiency_records: {
        Row: {
          created_at: string
          efficiency_percent: number | null
          expected_production: number | null
          id: string
          report_id: string
          total_production: number | null
          total_running_looms: number | null
        }
        Insert: {
          created_at?: string
          efficiency_percent?: number | null
          expected_production?: number | null
          id?: string
          report_id: string
          total_production?: number | null
          total_running_looms?: number | null
        }
        Update: {
          created_at?: string
          efficiency_percent?: number | null
          expected_production?: number | null
          id?: string
          report_id?: string
          total_production?: number | null
          total_running_looms?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "efficiency_records_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "production_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      production_entries: {
        Row: {
          confidence_scores: Json | null
          created_at: string
          fabric_type: string | null
          id: string
          is_verified: boolean | null
          loom_numbers: string | null
          previous_mtrs: number | null
          rejection_previous: number | null
          rejection_rej: number | null
          rejection_total: number | null
          report_id: string
          row_number: number
          running_looms: number | null
          stock_looms: number | null
          today_mtrs: number | null
          total_mtrs: number | null
          weft_count: number | null
          weft_type: string | null
        }
        Insert: {
          confidence_scores?: Json | null
          created_at?: string
          fabric_type?: string | null
          id?: string
          is_verified?: boolean | null
          loom_numbers?: string | null
          previous_mtrs?: number | null
          rejection_previous?: number | null
          rejection_rej?: number | null
          rejection_total?: number | null
          report_id: string
          row_number?: number
          running_looms?: number | null
          stock_looms?: number | null
          today_mtrs?: number | null
          total_mtrs?: number | null
          weft_count?: number | null
          weft_type?: string | null
        }
        Update: {
          confidence_scores?: Json | null
          created_at?: string
          fabric_type?: string | null
          id?: string
          is_verified?: boolean | null
          loom_numbers?: string | null
          previous_mtrs?: number | null
          rejection_previous?: number | null
          rejection_rej?: number | null
          rejection_total?: number | null
          report_id?: string
          row_number?: number
          running_looms?: number | null
          stock_looms?: number | null
          today_mtrs?: number | null
          total_mtrs?: number | null
          weft_count?: number | null
          weft_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "production_entries_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "production_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      production_reports: {
        Row: {
          created_at: string
          date: string
          id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          date?: string
          id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      spare_parts: {
        Row: {
          balance: number | null
          category: string | null
          created_at: string
          date: string
          id: string
          notes: string | null
          part_name: string
          part_number: string | null
          quantity_in: number | null
          quantity_out: number | null
          supplier: string | null
          unit: string | null
          updated_at: string
        }
        Insert: {
          balance?: number | null
          category?: string | null
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          part_name: string
          part_number?: string | null
          quantity_in?: number | null
          quantity_out?: number | null
          supplier?: string | null
          unit?: string | null
          updated_at?: string
        }
        Update: {
          balance?: number | null
          category?: string | null
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          part_name?: string
          part_number?: string | null
          quantity_in?: number | null
          quantity_out?: number | null
          supplier?: string | null
          unit?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      yarn_inventory: {
        Row: {
          balance_kg: number | null
          color: string | null
          created_at: string
          date: string
          id: string
          notes: string | null
          received_kg: number | null
          supplier: string | null
          updated_at: string
          used_kg: number | null
          yarn_count: string | null
          yarn_type: string | null
        }
        Insert: {
          balance_kg?: number | null
          color?: string | null
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          received_kg?: number | null
          supplier?: string | null
          updated_at?: string
          used_kg?: number | null
          yarn_count?: string | null
          yarn_type?: string | null
        }
        Update: {
          balance_kg?: number | null
          color?: string | null
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          received_kg?: number | null
          supplier?: string | null
          updated_at?: string
          used_kg?: number | null
          yarn_count?: string | null
          yarn_type?: string | null
        }
        Relationships: []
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

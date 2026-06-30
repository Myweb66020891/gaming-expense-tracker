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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      budgets: {
        Row: {
          budget_id: number
          limit_amount: number | null
          month: number | null
          user_id: number | null
          year: number | null
        }
        Insert: {
          budget_id?: number
          limit_amount?: number | null
          month?: number | null
          user_id?: number | null
          year?: number | null
        }
        Update: {
          budget_id?: number
          limit_amount?: number | null
          month?: number | null
          user_id?: number | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "budgets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      expense_analysis: {
        Row: {
          analysis_id: number
          category: string | null
          created_at: string | null
          month: number | null
          top_game: string | null
          total_spending: number | null
          user_id: number | null
          year: number | null
        }
        Insert: {
          analysis_id?: number
          category?: string | null
          created_at?: string | null
          month?: number | null
          top_game?: string | null
          total_spending?: number | null
          user_id?: number | null
          year?: number | null
        }
        Update: {
          analysis_id?: number
          category?: string | null
          created_at?: string | null
          month?: number | null
          top_game?: string | null
          total_spending?: number | null
          user_id?: number | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_analysis_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number | null
          created_at: string
          id: number
          item_name: string | null
          user_id: string | null
        }
        Insert: {
          amount?: number | null
          created_at?: string
          id?: number
          item_name?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number | null
          created_at?: string
          id?: number
          item_name?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      game_playtime: {
        Row: {
          game_id: number | null
          hours_played: number | null
          last_played: string | null
          playtime_id: number
          user_id: number | null
        }
        Insert: {
          game_id?: number | null
          hours_played?: number | null
          last_played?: string | null
          playtime_id?: number
          user_id?: number | null
        }
        Update: {
          game_id?: number | null
          hours_played?: number | null
          last_played?: string | null
          playtime_id?: number
          user_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "game_playtime_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["game_id"]
          },
          {
            foreignKeyName: "game_playtime_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      games: {
        Row: {
          game_id: number
          game_name: string
          platform_id: number | null
        }
        Insert: {
          game_id?: number
          game_name: string
          platform_id?: number | null
        }
        Update: {
          game_id?: number
          game_name?: string
          platform_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "games_platform_id_fkey"
            columns: ["platform_id"]
            isOneToOne: false
            referencedRelation: "platforms"
            referencedColumns: ["platform_id"]
          },
        ]
      }
      platforms: {
        Row: {
          platform_id: number
          platform_name: string
        }
        Insert: {
          platform_id?: number
          platform_name: string
        }
        Update: {
          platform_id?: number
          platform_name?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string | null
          email: string
          google_id: string | null
          user_id: number
          username: string | null
        }
        Insert: {
          created_at?: string | null
          email: string
          google_id?: string | null
          user_id?: number
          username?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          google_id?: string | null
          user_id?: number
          username?: string | null
        }
        Relationships: []
      }
      receipts: {
        Row: {
          account_name: string | null
          amount: number | null
          created_at: string | null
          currency: string | null
          game_id: number | null
          gmail_message_id: string | null
          ip_address: string | null
          item_name: string | null
          location: string | null
          order_number: string | null
          payment_method: string | null
          platform_id: number | null
          purchase_date: string | null
          receipt_id: number
          receipt_number: string | null
          seller_name: string | null
          sender_email: string | null
          tax_amount: number | null
          total_amount: number | null
          user_id: number
        }
        Insert: {
          account_name?: string | null
          amount?: number | null
          created_at?: string | null
          currency?: string | null
          game_id?: number | null
          gmail_message_id?: string | null
          ip_address?: string | null
          item_name?: string | null
          location?: string | null
          order_number?: string | null
          payment_method?: string | null
          platform_id?: number | null
          purchase_date?: string | null
          receipt_id?: number
          receipt_number?: string | null
          seller_name?: string | null
          sender_email?: string | null
          tax_amount?: number | null
          total_amount?: number | null
          user_id: number
        }
        Update: {
          account_name?: string | null
          amount?: number | null
          created_at?: string | null
          currency?: string | null
          game_id?: number | null
          gmail_message_id?: string | null
          ip_address?: string | null
          item_name?: string | null
          location?: string | null
          order_number?: string | null
          payment_method?: string | null
          platform_id?: number | null
          purchase_date?: string | null
          receipt_id?: number
          receipt_number?: string | null
          seller_name?: string | null
          sender_email?: string | null
          tax_amount?: number | null
          total_amount?: number | null
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "receipts_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["game_id"]
          },
          {
            foreignKeyName: "receipts_platform_id_fkey"
            columns: ["platform_id"]
            isOneToOne: false
            referencedRelation: "platforms"
            referencedColumns: ["platform_id"]
          },
          {
            foreignKeyName: "receipts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["user_id"]
          },
        ]
      }
      users: {
        Row: {
          created_at: string | null
          email: string
          google_id: string | null
          user_id: number
          username: string | null
        }
        Insert: {
          created_at?: string | null
          email: string
          google_id?: string | null
          user_id?: number
          username?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          google_id?: string | null
          user_id?: number
          username?: string | null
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

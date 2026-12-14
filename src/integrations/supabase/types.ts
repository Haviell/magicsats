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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      deposits: {
        Row: {
          amount_sats: number
          checkout_url: string | null
          created_at: string
          credited_at: string | null
          expires_at: string | null
          id: string
          idempotency_key: string
          provider: string
          provider_checkout_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_sats: number
          checkout_url?: string | null
          created_at?: string
          credited_at?: string | null
          expires_at?: string | null
          id?: string
          idempotency_key: string
          provider?: string
          provider_checkout_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_sats?: number
          checkout_url?: string | null
          created_at?: string
          credited_at?: string | null
          expires_at?: string | null
          id?: string
          idempotency_key?: string
          provider?: string
          provider_checkout_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          expires_at: string
          token_hash: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          token_hash: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          token_hash?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ledger_entries: {
        Row: {
          amount_sats: number
          created_at: string
          entry_type: string
          id: string
          reference: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_sats: number
          created_at?: string
          entry_type: string
          id?: string
          reference: string
          user_id: string
        }
        Update: {
          amount_sats?: number
          created_at?: string
          entry_type?: string
          id?: string
          reference?: string
          user_id?: string
        }
        Relationships: []
      }
      payment_provider_events: {
        Row: {
          created_at: string
          deposit_id: string | null
          event_type: string
          external_event_id: string
          id: string
          payload: NonNullable<Json>
          processed_at: string | null
          provider: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deposit_id?: string | null
          event_type: string
          external_event_id: string
          id?: string
          payload: NonNullable<Json>
          processed_at?: string | null
          provider: string
        }
        Update: {
          created_at?: string
          deposit_id?: string | null
          event_type?: string
          external_event_id?: string
          id?: string
          payload?: NonNullable<Json>
          processed_at?: string | null
          provider?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_provider_events_deposit_id_fkey"
            columns: ["deposit_id"]
            isOneToOne: false
            referencedRelation: "deposits"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          balance: number
          created_at: string
          display_currency: string
          id: string
          in_game_balance: number
          marketing_opt_in: boolean
          transactional_opt_in: boolean
          username: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          created_at?: string
          display_currency?: string
          id: string
          in_game_balance?: number
          marketing_opt_in?: boolean
          transactional_opt_in?: boolean
          username: string
        }
        Update: {
          balance?: number
          created_at?: string
          display_currency?: string
          id?: string
          in_game_balance?: number
          marketing_opt_in?: boolean
          transactional_opt_in?: boolean
          username?: string
        }
        Relationships: []
      }
      raffle_winners: {
        Row: {
          created_at: string
          has_claimed_next_round_number: boolean | null
          id: number
          prize_satoshis: number
          raffle_id: number | null
          round_number: number
          user_id: string | null
          winning_number: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          has_claimed_next_round_number?: boolean | null
          id?: number
          prize_satoshis: number
          raffle_id?: number | null
          round_number: number
          user_id?: string | null
          winning_number: number
        }
        Update: {
          created_at?: string
          has_claimed_next_round_number?: boolean | null
          id?: number
          prize_satoshis?: number
          raffle_id?: number | null
          round_number?: number
          user_id?: string | null
          winning_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "raffle_winners_raffle_id_fkey"
            columns: ["raffle_id"]
            isOneToOne: false
            referencedRelation: "raffles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "raffle_winners_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      raffles: {
        Row: {
          created_at: string
          draw_block_hash: string | null
          id: number
          round_number: number
          status: string | null
          ticket_price: number
          total_numbers: number
          total_prize: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          draw_block_hash?: string | null
          id?: number
          round_number: number
          status?: string | null
          ticket_price: number
          total_numbers?: number
          total_prize: number
        }
        Update: {
          created_at?: string
          draw_block_hash?: string | null
          id?: number
          round_number?: number
          status?: string | null
          ticket_price?: number
          total_numbers?: number
          total_prize?: number
        }
        Relationships: []
      }
      ticket_purchases: {
        Row: {
          amount_sats: number
          created_at: string
          id: string
          idempotency_key: string
          numbers: number[]
          raffle_id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_sats: number
          created_at?: string
          id?: string
          idempotency_key: string
          numbers: number[]
          raffle_id: number
          user_id: string
        }
        Update: {
          amount_sats?: number
          created_at?: string
          id?: string
          idempotency_key?: string
          numbers?: number[]
          raffle_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_purchases_raffle_id_fkey"
            columns: ["raffle_id"]
            isOneToOne: false
            referencedRelation: "raffles"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          created_at: string
          id: string
          raffle_id: number | null
          ticket_number: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          raffle_id?: number | null
          ticket_number: number
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          raffle_id?: number | null
          ticket_number?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tickets_raffle_id_fkey"
            columns: ["raffle_id"]
            isOneToOne: false
            referencedRelation: "raffles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wallets: {
        Row: {
          balance_sats: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance_sats?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          balance_sats?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      withdrawals: {
        Row: {
          amount_sats: number
          created_at: string
          destination: string
          id: string
          idempotency_key: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_sats: number
          created_at?: string
          destination: string
          id?: string
          idempotency_key?: string | null
          status?: string
          user_id: string
        }
        Update: {
          amount_sats?: number
          created_at?: string
          destination?: string
          id?: string
          idempotency_key?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      cancel_wallet_withdrawal: {
        Args: { _user_id: string; _withdrawal_id: string }
        Returns: boolean
      }
      claim_winner_number: { Args: { target_round: number }; Returns: number }
      credit_confirmed_deposit: {
        Args: { _deposit_id: string }
        Returns: boolean
      }
      current_open_round: { Args: Record<PropertyKey, never>; Returns: number }
      finalize_round: {
        Args: { _block_hash: string; _round_number: number }
        Returns: Json
      }
      get_my_winning_numbers: {
        Args: Record<PropertyKey, never>
        Returns: {
          has_claimed_next_round_number: boolean
          prize_satoshis: number
          round_number: number
          winning_number: number
        }[]
      }
      get_public_winners: {
        Args: Record<PropertyKey, never>
        Returns: {
          nickname_masked: string
          prize_satoshis: number
          round_number: number
          winning_number: number
        }[]
      }
      get_round_access: {
        Args: { target_round: number }
        Returns: {
          allowed_number: number
          can_view: boolean
          early_access: boolean
          number_claimed: boolean
          open_round: number
        }[]
      }
      get_sold_numbers: { Args: { target_round: number }; Returns: number[] }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_current_round_winner: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_username_available: { Args: { uname: string }; Returns: boolean }
      purchase_raffle_tickets: {
        Args: {
          _key: string
          _numbers: number[]
          _round_number: number
          _user_id: string
        }
        Returns: Json
      }
      request_wallet_withdrawal: {
        Args: {
          _amount_sats: number
          _destination: string
          _key: string
          _user_id: string
        }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const

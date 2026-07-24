export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ai_conversations: {
        Row: {
          created_at: string
          id: string
          title: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_conversations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          quick_actions: Json | null
          role: Database["public"]["Enums"]["chat_role"]
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          quick_actions?: Json | null
          role: Database["public"]["Enums"]["chat_role"]
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          quick_actions?: Json | null
          role?: Database["public"]["Enums"]["chat_role"]
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      crops: {
        Row: {
          category: string | null
          created_at: string
          icon: string | null
          id: string
          name_en: string
          name_hi: string
          season: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          name_en: string
          name_hi: string
          season?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          name_en?: string
          name_hi?: string
          season?: string | null
        }
        Relationships: []
      }
      fields: {
        Row: {
          area_acres: number
          boundary_geojson: Json | null
          created_at: string
          crop_id: string | null
          expected_harvest_date: string | null
          health_status:
            | Database["public"]["Enums"]["field_health_status"]
            | null
          id: string
          latitude: number | null
          longitude: number | null
          name: string
          pesticide_use_level: string | null
          photo_url: string | null
          planting_date: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          area_acres?: number
          boundary_geojson?: Json | null
          created_at?: string
          crop_id?: string | null
          expected_harvest_date?: string | null
          health_status?:
            | Database["public"]["Enums"]["field_health_status"]
            | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name: string
          pesticide_use_level?: string | null
          photo_url?: string | null
          planting_date?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          area_acres?: number
          boundary_geojson?: Json | null
          created_at?: string
          crop_id?: string | null
          expected_harvest_date?: string | null
          health_status?:
            | Database["public"]["Enums"]["field_health_status"]
            | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string
          pesticide_use_level?: string | null
          photo_url?: string | null
          planting_date?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fields_crop_id_fkey"
            columns: ["crop_id"]
            isOneToOne: false
            referencedRelation: "crops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fields_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      market_prices: {
        Row: {
          created_at: string
          crop_id: string | null
          district: string | null
          id: string
          mandi_name: string
          price_date: string
          price_max: number | null
          price_min: number | null
          price_modal: number | null
          state: string | null
          unit: string | null
        }
        Insert: {
          created_at?: string
          crop_id?: string | null
          district?: string | null
          id?: string
          mandi_name: string
          price_date?: string
          price_max?: number | null
          price_min?: number | null
          price_modal?: number | null
          state?: string | null
          unit?: string | null
        }
        Update: {
          created_at?: string
          crop_id?: string | null
          district?: string | null
          id?: string
          mandi_name?: string
          price_date?: string
          price_max?: number | null
          price_min?: number | null
          price_modal?: number | null
          state?: string | null
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "market_prices_crop_id_fkey"
            columns: ["crop_id"]
            isOneToOne: false
            referencedRelation: "crops"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body_en: string | null
          body_hi: string | null
          created_at: string
          id: string
          is_read: boolean
          title_en: string | null
          title_hi: string | null
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Insert: {
          body_en?: string | null
          body_hi?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          title_en?: string | null
          title_hi?: string | null
          type?: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Update: {
          body_en?: string | null
          body_hi?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          title_en?: string | null
          title_hi?: string | null
          type?: Database["public"]["Enums"]["notification_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      pest_scans: {
        Row: {
          confidence_pct: number | null
          field_id: string | null
          id: string
          image_url: string
          nearby_store_query: string | null
          pest_name_en: string | null
          pest_name_hi: string | null
          safety_warning: string | null
          scanned_at: string
          severity: Database["public"]["Enums"]["pest_severity"] | null
          treatment_chemical: Json | null
          treatment_organic: Json | null
          user_id: string
        }
        Insert: {
          confidence_pct?: number | null
          field_id?: string | null
          id?: string
          image_url: string
          nearby_store_query?: string | null
          pest_name_en?: string | null
          pest_name_hi?: string | null
          safety_warning?: string | null
          scanned_at?: string
          severity?: Database["public"]["Enums"]["pest_severity"] | null
          treatment_chemical?: Json | null
          treatment_organic?: Json | null
          user_id: string
        }
        Update: {
          confidence_pct?: number | null
          field_id?: string | null
          id?: string
          image_url?: string
          nearby_store_query?: string | null
          pest_name_en?: string | null
          pest_name_hi?: string | null
          safety_warning?: string | null
          scanned_at?: string
          severity?: Database["public"]["Enums"]["pest_severity"] | null
          treatment_chemical?: Json | null
          treatment_organic?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pest_scans_field_id_fkey"
            columns: ["field_id"]
            isOneToOne: false
            referencedRelation: "fields"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pest_scans_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          district: string | null
          full_name: string
          id: string
          phone: string | null
          preferred_language: Database["public"]["Enums"]["app_language"]
          state: string | null
          total_area_acres: number | null
          updated_at: string
          village: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          district?: string | null
          full_name: string
          id: string
          phone?: string | null
          preferred_language?: Database["public"]["Enums"]["app_language"]
          state?: string | null
          total_area_acres?: number | null
          updated_at?: string
          village?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          district?: string | null
          full_name?: string
          id?: string
          phone?: string | null
          preferred_language?: Database["public"]["Enums"]["app_language"]
          state?: string | null
          total_area_acres?: number | null
          updated_at?: string
          village?: string | null
        }
        Relationships: []
      }
      reports: {
        Row: {
          created_at: string
          file_url: string | null
          id: string
          period_end: string | null
          period_start: string | null
          report_type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          file_url?: string | null
          id?: string
          period_end?: string | null
          period_start?: string | null
          report_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          file_url?: string | null
          id?: string
          period_end?: string | null
          period_start?: string | null
          report_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      scheme_documents: {
        Row: {
          doc_name_en: string
          doc_name_hi: string
          id: string
          scheme_id: string
          sort_order: number
        }
        Insert: {
          doc_name_en: string
          doc_name_hi: string
          id?: string
          scheme_id: string
          sort_order?: number
        }
        Update: {
          doc_name_en?: string
          doc_name_hi?: string
          id?: string
          scheme_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "scheme_documents_scheme_id_fkey"
            columns: ["scheme_id"]
            isOneToOne: false
            referencedRelation: "schemes"
            referencedColumns: ["id"]
          },
        ]
      }
      schemes: {
        Row: {
          benefit_en: string | null
          benefit_hi: string | null
          category: string | null
          created_at: string
          department: string | null
          desc_en: string | null
          desc_hi: string | null
          id: string
          name_en: string
          name_hi: string
          official_url: string | null
        }
        Insert: {
          benefit_en?: string | null
          benefit_hi?: string | null
          category?: string | null
          created_at?: string
          department?: string | null
          desc_en?: string | null
          desc_hi?: string | null
          id?: string
          name_en: string
          name_hi: string
          official_url?: string | null
        }
        Update: {
          benefit_en?: string | null
          benefit_hi?: string | null
          category?: string | null
          created_at?: string
          department?: string | null
          desc_en?: string | null
          desc_hi?: string | null
          id?: string
          name_en?: string
          name_hi?: string
          official_url?: string | null
        }
        Relationships: []
      }
      service_providers: {
        Row: {
          category: string
          created_at: string
          district: string | null
          id: string
          latitude: number | null
          longitude: number | null
          name: string
          phone: string | null
          rating: number | null
          state: string | null
          village: string | null
        }
        Insert: {
          category: string
          created_at?: string
          district?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name: string
          phone?: string | null
          rating?: number | null
          state?: string | null
          village?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          district?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string
          phone?: string | null
          rating?: number | null
          state?: string | null
          village?: string | null
        }
        Relationships: []
      }
      tasks: {
        Row: {
          assigned_to: string | null
          created_at: string
          due_date: string | null
          field_id: string | null
          id: string
          priority: Database["public"]["Enums"]["task_priority"] | null
          status: Database["public"]["Enums"]["task_status"]
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          assigned_to?: string | null
          created_at?: string
          due_date?: string | null
          field_id?: string | null
          id?: string
          priority?: Database["public"]["Enums"]["task_priority"] | null
          status?: Database["public"]["Enums"]["task_status"]
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          due_date?: string | null
          field_id?: string | null
          id?: string
          priority?: Database["public"]["Enums"]["task_priority"] | null
          status?: Database["public"]["Enums"]["task_status"]
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_field_id_fkey"
            columns: ["field_id"]
            isOneToOne: false
            referencedRelation: "fields"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_scheme_eligibility: {
        Row: {
          checked_at: string
          id: string
          reason_en: string | null
          reason_hi: string | null
          scheme_id: string
          status: Database["public"]["Enums"]["eligibility_status"]
          user_id: string
        }
        Insert: {
          checked_at?: string
          id?: string
          reason_en?: string | null
          reason_hi?: string | null
          scheme_id: string
          status?: Database["public"]["Enums"]["eligibility_status"]
          user_id: string
        }
        Update: {
          checked_at?: string
          id?: string
          reason_en?: string | null
          reason_hi?: string | null
          scheme_id?: string
          status?: Database["public"]["Enums"]["eligibility_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_scheme_eligibility_scheme_id_fkey"
            columns: ["scheme_id"]
            isOneToOne: false
            referencedRelation: "schemes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_scheme_eligibility_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      weather_logs: {
        Row: {
          ai_recommendation: string | null
          condition: string | null
          created_at: string
          forecast_json: Json | null
          humidity_pct: number | null
          id: string
          location_name: string
          log_date: string
          rainfall_mm: number | null
          temp_c: number | null
          user_id: string | null
          wind_kmh: number | null
        }
        Insert: {
          ai_recommendation?: string | null
          condition?: string | null
          created_at?: string
          forecast_json?: Json | null
          humidity_pct?: number | null
          id?: string
          location_name: string
          log_date?: string
          rainfall_mm?: number | null
          temp_c?: number | null
          user_id?: string | null
          wind_kmh?: number | null
        }
        Update: {
          ai_recommendation?: string | null
          condition?: string | null
          created_at?: string
          forecast_json?: Json | null
          humidity_pct?: number | null
          id?: string
          location_name?: string
          log_date?: string
          rainfall_mm?: number | null
          temp_c?: number | null
          user_id?: string | null
          wind_kmh?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "weather_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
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
      app_language: "hi" | "en"
      chat_role: "user" | "assistant"
      eligibility_status: "eligible" | "check" | "not_eligible"
      field_health_status: "good" | "moderate" | "poor"
      notification_type:
        | "weather"
        | "pest"
        | "scheme"
        | "task"
        | "market"
        | "system"
      pest_severity: "low" | "moderate" | "severe"
      task_priority: "low" | "medium" | "high"
      task_status: "pending" | "in_progress" | "completed" | "cancelled"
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

export const Constants = {
  public: {
    Enums: {
      app_language: ["hi", "en"],
      chat_role: ["user", "assistant"],
      eligibility_status: ["eligible", "check", "not_eligible"],
      field_health_status: ["good", "moderate", "poor"],
      notification_type: [
        "weather",
        "pest",
        "scheme",
        "task",
        "market",
        "system",
      ],
      pest_severity: ["low", "moderate", "severe"],
      task_priority: ["low", "medium", "high"],
      task_status: ["pending", "in_progress", "completed", "cancelled"],
    },
  },
} as const

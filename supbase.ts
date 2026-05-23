import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ilqjjycclolfvaezklup.supabase.co";

const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlscWpqeWNjbG9sZnZhZXprbHVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5NjE3MjYsImV4cCI6MjA5NDUzNzcyNn0.xEhT7IDArXUkDzh9Jc3nUK_0ZKzAoaTdJFNePwyDdXA";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
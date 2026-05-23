import "react-native-url-polyfill/auto";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, Session } from "@supabase/supabase-js";

import HomeScreen from "./src/components/HomeScreen";
import LoginScreen from "./src/components/loginScreen";
import UserScreen from "./src/components/user";

export const supabaseUrl = "https://ilqjjycclolfvaezklup.supabase.co";

export const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlscWpqeWNjbG9sZnZhZXprbHVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5NjE3MjYsImV4cCI6MjA5NDUzNzcyNn0.xEhT7IDArXUkDzh9Jc3nUK_0ZKzAoaTdJFNePwyDdXA";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export default function App() {
  const [screen, setScreen] = useState<"login" | "register" | "home">("login");
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setScreen(data.session ? "home" : "login");
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setScreen(session ? "home" : "login");
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (screen === "register") {
    return <UserScreen onBackToLogin={() => setScreen("login")} />;
  }

  if (session) {
    return <HomeScreen userEmail={session.user.email ?? ""} />;
  }

  return <LoginScreen onCreateAccount={() => setScreen("register")} />;
}
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { supabase } from "../../../App";
import { Entry } from "./type";

export default function useEntries() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchEntries = async () => {
    setLoading(true);

    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("learnings")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      Alert.alert("Error", error.message);
    } else {
      setEntries(data || []);
    }

    setLoading(false);
  };

  const addEntry = async (title: string, description: string) => {
    const { data: userData } = await supabase.auth.getUser();

    if (!userData.user) {
      Alert.alert("Error", "You must be logged in.");
      return;
    }

    const { error } = await supabase.from("learnings").insert([
      {
        user_id: userData.user.id,
        title,
        description,
      },
    ]);

    if (error) {
      Alert.alert("Error", error.message);
      return;
    }

    fetchEntries();
  };

  const deleteEntry = async (id: string) => {
    const { error } = await supabase.from("learnings").delete().eq("id", id);

    if (error) {
      Alert.alert("Error", error.message);
      return;
    }

    fetchEntries();
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  return {
    entries,
    loading,
    addEntry,
    deleteEntry,
  };
}
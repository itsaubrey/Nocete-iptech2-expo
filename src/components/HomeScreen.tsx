import React from "react";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import Header from "./header";
import Footer from "./footer";
import Form from "../features/entries/form";
import List from "../features/entries/list";
import useEntries from "../features/entries/useEntries";
import { supabase } from "../../App";

type Props = {
  userEmail: string;
};

export default function HomeScreen({ userEmail }: Props) {
  const { entries, loading, addEntry, deleteEntry } = useEntries();

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.content}>
        <Text style={styles.welcome}>Welcome, {userEmail}</Text>

        <Form onAdd={addEntry} />

        <List entries={entries} loading={loading} onDelete={deleteEntry} />

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F7F7" },
  content: { flex: 1, padding: 20 },
  welcome: {
    fontSize: 15,
    color: "#7A1F2B",
    fontWeight: "600",
    marginBottom: 15,
  },
  logoutButton: {
    backgroundColor: "#333",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  logoutText: { color: "#fff", fontWeight: "bold" },
});
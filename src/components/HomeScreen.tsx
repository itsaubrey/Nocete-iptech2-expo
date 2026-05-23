import React from "react";
import { View, StyleSheet, Text } from "react-native";
import Header from "./header";
import Footer from "./footer";
import Form from "../features/entries/form";
import List from "../features/entries/list";
import useEntries from "../features/entries/useEntries";

type Props = {
  userEmail: string;
};

export default function HomeScreen({ userEmail }: Props) {
  const { entries, addEntry, deleteEntry } = useEntries();

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.content}>
        <Text style={styles.welcome}>Welcome, {userEmail}</Text>
        <Form onAdd={addEntry} />
        <List entries={entries} onDelete={deleteEntry} />
      </View>

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  welcome: {
    fontSize: 15,
    color: "#7A1F2B",
    fontWeight: "600",
    marginBottom: 15,
  },
});
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Entry } from "./type";

type Props = {
  entry: Entry;
  onDelete: (id: string) => void;
};

export default function Item({ entry, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{entry.title}</Text>
      <Text style={styles.description}>{entry.description}</Text>
      <Text style={styles.date}>
        {new Date(entry.created_at).toLocaleDateString()}
      </Text>

      <TouchableOpacity onPress={() => onDelete(entry.id)}>
        <Text style={styles.delete}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#7A1F2B",
  },
  description: {
    color: "#333",
    marginTop: 5,
  },
  date: {
    color: "#777",
    fontSize: 12,
    marginTop: 8,
  },
  delete: {
    color: "#B00020",
    marginTop: 10,
    fontWeight: "bold",
  },
});
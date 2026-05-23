import React from "react";
import { FlatList, Text, StyleSheet } from "react-native";
import Item from "./item";
import { Entry } from "./type";

type Props = {
  entries: Entry[];
  loading: boolean;
  onDelete: (id: string) => void;
};

export default function List({ entries, loading, onDelete }: Props) {
  if (loading) {
    return <Text style={styles.empty}>Loading learnings...</Text>;
  }

  if (entries.length === 0) {
    return <Text style={styles.empty}>No learnings added yet.</Text>;
  }

  return (
    <FlatList
      data={entries}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Item entry={item} onDelete={onDelete} />}
    />
  );
}

const styles = StyleSheet.create({
  empty: {
    textAlign: "center",
    color: "#777",
    marginTop: 30,
  },
});
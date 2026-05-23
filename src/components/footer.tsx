import React from "react";
import { Text, StyleSheet } from "react-native";

export default function Footer() {
  return <Text style={styles.footer}>Keep learning one thing at a time.</Text>;
}

const styles = StyleSheet.create({
  footer: {
    textAlign: "center",
    color: "#777",
    marginVertical: 15,
    fontSize: 13,
  },
});
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function Categoria({ nombre, icono }) {
  return (
    <View style={styles.categoria}>
      <MaterialCommunityIcons name={icono} size={28} color="#6C63FF" />
      <Text style={styles.texto}>{nombre}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  categoria: {
    alignItems: "center",
    marginRight: 20,
  },
  texto: {
    marginTop: 5,
    fontSize: 14,
    color: "#555",
  },
});
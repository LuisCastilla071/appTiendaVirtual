import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Producto({ nombre, precio, tiempo }) {
  return (
    <View style={styles.card}>
      <Text style={styles.precio}>${precio}</Text>
      <Text style={styles.nombre}>{nombre}</Text>
      <Text style={styles.tiempo}>{tiempo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  precio: { fontSize: 18, fontWeight: "bold", color: "#000" },
  nombre: { fontSize: 16, color: "#333", marginTop: 5 },
  tiempo: { fontSize: 12, color: "#888", marginTop: 3 },
});
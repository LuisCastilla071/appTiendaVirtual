import React from "react";
import { StyleSheet, Text, View, ScrollView, FlatList } from "react-native";
import Categoria from "./components/Categoria";
import Producto from "./components/Producto";

export default function App() {
  const categorias = [
    { id: "1", nombre: "Fashion", icono: "shoe-formal" },
    { id: "2", nombre: "Cars", icono: "car" },
    { id: "3", nombre: "Babies", icono: "baby-carriage" },
    { id: "4", nombre: "Sport", icono: "basketball" },
  ];

  const productos = [
    { id: "1", nombre: "A Room of One's Own", precio: 12, tiempo: "4 hours ago" },
    { id: "2", nombre: "Wireless headphones", precio: 50, tiempo: "8 hours ago" },
    { id: "3", nombre: "White sneakers", precio: 27, tiempo: "10 hours ago" },
    { id: "4", nombre: "Camera - Video & photo", precio: 170, tiempo: "14 hours ago" },
    { id: "5", nombre: "Teddy", precio: 12, tiempo: "16 hours ago" },
    { id: "6", nombre: "Nylon travel bag", precio: 50, tiempo: "20 hours ago" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>News</Text>

      {/* Categorías */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollCategorias}>
        {categorias.map((cat) => (
          <Categoria key={cat.id} nombre={cat.nombre} icono={cat.icono} />
        ))}
      </ScrollView>

      {/* Lista de productos */}
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Producto nombre={item.nombre} precio={item.precio} tiempo={item.tiempo} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40, paddingHorizontal: 15 },
  titulo: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  scrollCategorias: { marginBottom: 20 },
});
import { useEffect, useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const [Judul, setJudul] = useState("");
  const [taskItems, setTaskItems] = useState<string[]>([]);

  const simpan = async () => {
    if (Judul.trim().length === 0) return;
    try {
      const updated = [...taskItems, Judul];
      setTaskItems(updated);
      await AsyncStorage.setItem("task", JSON.stringify(updated));
      setJudul("");
    } catch (e) {
      console.error("Error saving data", e);
    }
  };

  const renderdata = async () => {
    try {
      const hasil1 = await AsyncStorage.getItem("task");
      if (hasil1 != null) {
        setTaskItems(JSON.parse(hasil1));
      }
    } catch (e) {
      console.error("Error reading data", e);
    }
  };

  const deleteitem = async () => {
    await AsyncStorage.removeItem("task");
    setTaskItems([]);
  };

  useEffect(() => {
    renderdata();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>To Do List</Text>

      <ScrollView contentContainerStyle={styles.taskList}>
        {taskItems.length === 0 ? (
          <Text style={styles.emptyText}></Text>
        ) : (
          taskItems.map((item, index) => (
            <View key={index} style={styles.taskBox}>
              <Text style={styles.taskText}>{item}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Masukkan tugas..."
          value={Judul}
          onChangeText={setJudul}
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.addButton} onPress={simpan}>
          <Text style={styles.addButtonText}> Tambah</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={deleteitem} style={styles.deleteButton}>
          <Text style={styles.deleteText}> Hapus Semua</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2d3748",
    textAlign: "center",
    marginBottom: 20,
  },
  taskList: {
    paddingBottom: 20,
  },
  emptyText: {
    textAlign: "center",
    color: "#a0aec0",
    fontStyle: "italic",
    marginTop: 40,
  },
  taskBox: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#edf2f7",
  },
  taskText: {
    fontSize: 16,
    color: "#2d3748",
  },
  inputContainer: {
    marginTop: "auto",
  },
  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    fontSize: 16,
    marginBottom: 12,
    color: "#2d3748",
  },
  addButton: {
    backgroundColor: "#3182ce",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  deleteButton: {
    alignItems: "center",
  },
  deleteText: {
    color: "#e53e3e",
    fontWeight: "600",
    fontSize: 16,
  },
});
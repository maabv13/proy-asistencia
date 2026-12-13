import { collection, getDocs, query, where } from "firebase/firestore";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { db } from "../firebase/firebase";

const fechaHoy = () => {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return hoy.getFullYear() + "-" + mes + "-" + dia;
}

export default function Reporte() {
  const [fecha, setFecha] = useState<string>(fechaHoy());
  const [lista, setLista] = useState<any[]>([]);
  const [buscado, setBuscado] = useState<boolean>(false);

  const Buscar = async () => {
    try {
      const q = query(collection(db, "asistencias"), where("Fecha", "==", fecha.trim()));
      const resultado = await getDocs(q);

      const datos: any[] = [];
      resultado.forEach((d) => {
        datos.push({ id: d.id, ...d.data() });
      });

      setLista(datos);
      setBuscado(true);
    } catch (error) {
      console.log("Error al buscar", error);
      alert("No se pudo cargar el reporte");
    }
  }

  return (
    <ScrollView style={{ backgroundColor: '#e8f0fe' }}>
      <View style={styles.container}>
        <Text style={styles.titulo}>REPORTE DE ASISTENCIAS</Text>

        <View style={styles.formulario}>
          <Text style={styles.label}>Fecha (año-mes-dia):</Text>
          <TextInput
            placeholder='2026-12-10'
            style={styles.input}
            onChangeText={(text) => setFecha(text)}
            value={fecha}
          />

          <TouchableOpacity style={styles.button} onPress={Buscar}>
            <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>BUSCAR</Text>
          </TouchableOpacity>
        </View>

        {buscado && (
          <Text style={styles.total}>Total de asistencias: {lista.length}</Text>
        )}

        {lista.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.nombre}>{item.Nombre}</Text>
            <Text style={styles.dato}>DNI: {item.Dni}</Text>
            <Text style={styles.dato}>Entrada: {item.Entrada}</Text>
            <Text style={styles.dato}>Salida: {item.Salida == "" ? "Aun no marca salida" : item.Salida}</Text>
          </View>
        ))}

        {buscado && lista.length == 0 && (
          <Text style={{ textAlign: 'center', marginTop: 20 }}>No hay asistencias en esa fecha</Text>
        )}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    minHeight: 600,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1e3a8a',
    marginBottom: 20,
  },
  formulario: {
    backgroundColor: 'white',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#c7d7f5',
    padding: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  button: {
    backgroundColor: '#1e40af',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginVertical: 15,
  },
  card: {
    backgroundColor: 'white',
    borderLeftWidth: 6,
    borderLeftColor: '#2563eb',
    borderWidth: 1,
    borderColor: '#c7d7f5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 4,
  },
  dato: {
    fontSize: 15,
    marginBottom: 2,
  },
});

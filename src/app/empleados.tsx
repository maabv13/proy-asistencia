import { deleteDoc, doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { db } from "../firebase/firebase";

export default function Empleados() {
  const [dni, setDni] = useState<string>("");
  const [nombre, setNombre] = useState<string>("");
  const [cargo, setCargo] = useState<string>("");
  const [celular, setCelular] = useState<string>("");
  const [empleado, setEmpleado] = useState<any | undefined>(null);

  const limpiar = () => {
    setDni("");
    setNombre("");
    setCargo("");
    setCelular("");
  }

  const Create = async () => {
    if (dni.trim().length != 8 || !nombre.trim() || !cargo.trim() || !celular.trim()) {
      alert("Completa todos los datos (el DNI debe tener 8 digitos)");
      return;
    }
    try {
      await setDoc(doc(db, "empleados", dni.trim()), {
        Dni: dni.trim(),
        Nombre: nombre.trim(),
        Cargo: cargo.trim(),
        Celular: celular.trim(),
      });
      alert("Empleado registrado");
      limpiar();
    } catch (error: any) {
      console.log("Error al crear", error);
      alert("No se pudo registrar");
    }
  }

  const Read = async () => {
    try {
      const docSnap = await getDoc(doc(db, "empleados", dni.trim()));

      if (docSnap.exists()) {
        const datos = docSnap.data();
        setEmpleado(datos);
        setNombre(datos.Nombre ?? "");
        setCargo(datos.Cargo ?? "");
        setCelular(datos.Celular ?? "");
      } else {
        setEmpleado(null);
        alert("No se encontro el empleado");
      }
    } catch (error: any) {
      console.log("Error al leer", error);
    }
  }

  const Update = async () => {
    const id = dni.trim();
    if (!id || !nombre.trim() || !cargo.trim() || !celular.trim()) {
      alert("Completa el DNI, nombre, cargo y celular");
      return;
    }
    const nuevosDatos = {
      Nombre: nombre.trim(),
      Cargo: cargo.trim(),
      Celular: celular.trim(),
    };
    try {
      await updateDoc(doc(db, "empleados", id), nuevosDatos);
      setEmpleado({ Dni: id, ...nuevosDatos });
      alert("Empleado actualizado");
    } catch (error) {
      console.log("Error al actualizar", error);
      alert("No se pudo actualizar, verifica el DNI");
    }
  }

  const Delete = async () => {
    if (!dni.trim()) {
      alert("Escribe el DNI del empleado");
      return;
    }
    try {
      await deleteDoc(doc(db, "empleados", dni.trim()));
      setEmpleado(null);
      limpiar();
      alert("Empleado eliminado");
    } catch (error: any) {
      console.log("Error al eliminar", error);
    }
  }

  return (
    <ScrollView style={{ backgroundColor: '#e8f0fe' }}>
      <View style={styles.container}>
        <Text style={styles.titulo}>REGISTRO DE EMPLEADOS</Text>

        <View style={styles.formulario}>
          <Text style={styles.label}>DNI</Text>
          <TextInput
            placeholder='DNI (8 digitos)'
            maxLength={8}
            style={styles.input}
            keyboardType='numeric'
            onChangeText={(text) => setDni(text)}
            value={dni}
          />
          <Text style={styles.label}>Nombres y apellidos</Text>
          <TextInput
            placeholder='Nombres y apellidos'
            style={styles.input}
            onChangeText={(text) => setNombre(text)}
            value={nombre}
          />
          <Text style={styles.label}>Cargo</Text>
          <TextInput
            placeholder='Cargo'
            style={styles.input}
            onChangeText={(text) => setCargo(text)}
            value={cargo}
          />
          <Text style={styles.label}>Celular</Text>
          <TextInput
            placeholder='Celular'
            maxLength={9}
            style={styles.input}
            keyboardType='number-pad'
            onChangeText={(text) => setCelular(text)}
            value={celular}
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#16a34a' }]} onPress={Create}>
              <Text style={styles.buttonText}>CREATE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#2563eb' }]} onPress={Read}>
              <Text style={styles.buttonText}>READ</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#f59e0b' }]} onPress={Update}>
              <Text style={styles.buttonText}>UPDATE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#dc2626' }]} onPress={Delete}>
              <Text style={styles.buttonText}>DELETE</Text>
            </TouchableOpacity>
          </View>
        </View>

        {empleado && (
          <View style={styles.datos}>
            <Text style={styles.datosTitulo}>Datos del empleado</Text>
            <Text style={styles.datosTexto}>DNI: {empleado.Dni}</Text>
            <Text style={styles.datosTexto}>Nombre: {empleado.Nombre}</Text>
            <Text style={styles.datosTexto}>Cargo: {empleado.Cargo}</Text>
            <Text style={styles.datosTexto}>Celular: {empleado.Celular}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    minHeight: 700,
  },
  titulo: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 15,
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
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    minWidth: 68,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  datos: {
    backgroundColor: '#1e3a8a',
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
  },
  datosTitulo: {
    color: '#bfdbfe',
    fontSize: 14,
    marginBottom: 8,
  },
  datosTexto: {
    color: 'white',
    fontSize: 20,
    marginBottom: 3,
  },
});

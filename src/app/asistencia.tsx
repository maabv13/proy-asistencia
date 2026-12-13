import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { db } from "../firebase/firebase";

// devuelve la fecha de hoy como 2026-12-10
const fechaHoy = () => {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return hoy.getFullYear() + "-" + mes + "-" + dia;
}

// devuelve la hora actual como 08:30
const horaActual = () => {
  const ahora = new Date();
  const h = String(ahora.getHours()).padStart(2, '0');
  const m = String(ahora.getMinutes()).padStart(2, '0');
  return h + ":" + m;
}

export default function Asistencia() {
  const [dni, setDni] = useState<string>("");
  const [mensaje, setMensaje] = useState<string>("");
  const [reloj, setReloj] = useState<string>(new Date().toLocaleTimeString('es-PE'));

  // actualiza el reloj cada segundo
  useEffect(() => {
    const timer = setInterval(() => {
      setReloj(new Date().toLocaleTimeString('es-PE'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const MarcarEntrada = async () => {
    const id = dni.trim();
    if (id.length != 8) {
      alert("Escribe un DNI de 8 digitos");
      return;
    }
    try {
      // primero buscamos si el empleado esta registrado
      const empleado = await getDoc(doc(db, "empleados", id));
      if (!empleado.exists()) {
        alert("Ese DNI no esta registrado como empleado");
        return;
      }

      // el id del documento es dni + fecha, asi solo hay 1 por dia
      const idAsistencia = id + "_" + fechaHoy();
      const asistencia = await getDoc(doc(db, "asistencias", idAsistencia));
      if (asistencia.exists()) {
        alert("Ya marcaste tu entrada hoy");
        return;
      }

      const hora = horaActual();
      await setDoc(doc(db, "asistencias", idAsistencia), {
        Dni: id,
        Nombre: empleado.data().Nombre,
        Fecha: fechaHoy(),
        Entrada: hora,
        Salida: "",
      });
      setMensaje(empleado.data().Nombre + " - Entrada registrada a las " + hora);
      setDni("");
    } catch (error) {
      console.log("Error al marcar entrada", error);
      alert("No se pudo marcar la entrada");
    }
  }

  const MarcarSalida = async () => {
    const id = dni.trim();
    if (id.length != 8) {
      alert("Escribe un DNI de 8 digitos");
      return;
    }
    try {
      const idAsistencia = id + "_" + fechaHoy();
      const asistencia = await getDoc(doc(db, "asistencias", idAsistencia));

      if (!asistencia.exists()) {
        alert("Primero tienes que marcar tu entrada");
        return;
      }
      if (asistencia.data().Salida != "") {
        alert("Ya marcaste tu salida hoy");
        return;
      }

      const hora = horaActual();
      await updateDoc(doc(db, "asistencias", idAsistencia), {
        Salida: hora,
      });
      setMensaje(asistencia.data().Nombre + " - Salida registrada a las " + hora);
      setDni("");
    } catch (error) {
      console.log("Error al marcar salida", error);
      alert("No se pudo marcar la salida");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>MARCAR ASISTENCIA</Text>

      <View style={styles.relojBox}>
        <Text style={styles.reloj}>{reloj}</Text>
        <Text style={styles.fecha}>Fecha: {fechaHoy()}</Text>
      </View>

      <View style={styles.formulario}>
        <Text style={styles.label}>Ingresa tu DNI</Text>
        <TextInput
          placeholder='Coloca tu DNI'
          maxLength={8}
          style={styles.input}
          keyboardType='numeric'
          onChangeText={(text) => setDni(text)}
          value={dni}
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.button, { backgroundColor: '#16a34a' }]} onPress={MarcarEntrada}>
            <Text style={styles.buttonText}>ENTRADA</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, { backgroundColor: '#dc2626' }]} onPress={MarcarSalida}>
            <Text style={styles.buttonText}>SALIDA</Text>
          </TouchableOpacity>
        </View>
      </View>

      {mensaje != "" && (
        <View style={styles.mensajeBox}>
          <Text style={styles.mensaje}>✅ {mensaje}</Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#e8f0fe',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1e3a8a',
    marginBottom: 15,
  },
  relojBox: {
    backgroundColor: '#1e3a8a',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  reloj: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'white',
  },
  fecha: {
    fontSize: 16,
    color: '#bfdbfe',
    marginTop: 5,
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
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 18,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  mensajeBox: {
    backgroundColor: '#dcfce7',
    borderWidth: 1,
    borderColor: '#86efac',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  mensaje: {
    fontSize: 17,
    textAlign: 'center',
    color: '#166534',
  },
});

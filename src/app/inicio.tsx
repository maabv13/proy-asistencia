import { router } from 'expo-router';
import { signOut } from 'firebase/auth';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth } from '../firebase/firebase';

const inicio = () => {
  const correo = auth.currentUser?.email;

  const cerrarSesion = async () => {
    await signOut(auth);
    router.replace("/login");
  }

  return (
    <View style={styles.container}>
      <View style={styles.bienvenida}>
        <Text style={styles.titulo}>BIENVENIDO</Text>
        <Text style={styles.correo}>{correo ? correo : "Sin sesion iniciada"}</Text>
      </View>

      <Text style={styles.texto}>
        Este es el sistema de control de asistencias. Elige una opcion:
      </Text>

      <TouchableOpacity style={styles.opcion} onPress={() => router.push("/asistencia")}>
        <Text style={styles.opcionIcono}>🕒</Text>
        <Text style={styles.opcionTexto}>Marcar Asistencia</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.opcion} onPress={() => router.push("/empleados")}>
        <Text style={styles.opcionIcono}>👥</Text>
        <Text style={styles.opcionTexto}>Empleados</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.opcion} onPress={() => router.push("/reporte")}>
        <Text style={styles.opcionIcono}>📋</Text>
        <Text style={styles.opcionTexto}>Reporte</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={cerrarSesion}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>CERRAR SESION</Text>
      </TouchableOpacity>
    </View>
  )
}

export default inicio

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#e8f0fe',
  },
  bienvenida: {
    backgroundColor: '#1e3a8a',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },
  correo: {
    textAlign: 'center',
    fontSize: 16,
    color: '#bfdbfe',
    marginTop: 5,
  },
  texto: {
    fontSize: 16,
    marginBottom: 15,
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#c7d7f5',
    borderRadius: 12,
    padding: 18,
    marginBottom: 12,
  },
  opcionIcono: {
    fontSize: 28,
    marginRight: 15,
  },
  opcionTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  button: {
    backgroundColor: '#dc2626',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
});

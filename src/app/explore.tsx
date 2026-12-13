import { StyleSheet, Text, View } from 'react-native';

const explore = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>NOSOTROS</Text>
        <Text style={styles.texto}>
          Somos estudiantes de Desarrollo de Sistemas. Este proyecto es una aplicacion movil
          hecha con React Native, Expo y Firebase para llevar el control de asistencias de los empleados.
        </Text>
        <Text style={styles.texto}>
          Integrantes: Luz Galvez Y Mabel Vargas
        </Text>
      </View>
    </View>
  )
}

export default explore

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#e8f0fe',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#c7d7f5',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1e3a8a',
  },
  texto: {
    fontSize: 16,
    marginBottom: 15,
  },
});

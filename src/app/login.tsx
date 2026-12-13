import { router } from 'expo-router';
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth } from "../firebase/firebase";

export default function login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSignin = async () => {
    if (!email.trim() || !password) {
      alert("Completa tu correo y contraseña");
      return;
    }
    setLoading(true);

    await signInWithEmailAndPassword(auth, email.trim(), password)
      .then(() => {
        alert("Acceso correcto");
        router.replace("/inicio");
      })
      .catch((err) => {
        alert("Correo o contraseña incorrectos");
        console.log(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <View style={styles.container}>
      <View style={styles.loginHeader}>
        <Text style={{ fontSize: 50 }}>🕒</Text>
        <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#1e3a8a' }}>CONTROL DE ASISTENCIA</Text>
        <Text style={{ fontSize: 16, textAlign: 'center', color: 'gray' }}>Ingresa aqui</Text>
      </View>

      <View style={styles.loginContainer}>
        <Text style={styles.label}>Email:</Text>
        <TextInput
          placeholder='Coloca tu correo'
          style={styles.input}
          keyboardType='email-address'
          autoCapitalize='none'
          onChangeText={(text) => setEmail(text)}
          value={email}
        />

        <Text style={styles.label}>Contraseña:</Text>
        <TextInput
          placeholder='Coloca tu contraseña'
          style={styles.input}
          secureTextEntry={true}
          onChangeText={(text) => setPassword(text)}
          value={password}
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleSignin}>
          <Text style={styles.loginButtonText}>
            {loading ? "Cargando..." : "Login"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/signup")}>
          <Text style={styles.signup}>CREAR CUENTA</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#e8f0fe",
    alignItems: "center",
    paddingHorizontal: 25,
  },
  loginHeader: {
    marginBottom: 25,
    alignItems: 'center',
  },
  loginContainer: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "white",
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#c7d7f5",
    elevation: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    minHeight: 50,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  loginButton: {
    marginTop: 10,
    width: "100%",
    height: 50,
    backgroundColor: "#1e40af",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  loginButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  signup: {
    marginTop: 20,
    textAlign: 'center',
    color: "#1e40af",
    fontWeight: "bold",
    fontSize: 16,
  }
})

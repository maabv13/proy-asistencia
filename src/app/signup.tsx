import { router } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from "firebase/firestore";
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from "../firebase/firebase";

export default function signup() {
  const [nombres, setNombres] = useState<string>("");
  const [celular, setCelular] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSignup = async () => {
    if (!nombres.trim() || !celular.trim() || !email.trim() || !password) {
      alert("Completa todos los campos");
      return;
    }
    if (password.length < 6) {
      alert("La contraseña debe tener minimo 6 caracteres");
      return;
    }
    setLoading(true);

    try {
      const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password);

      // guardamos los datos del usuario en la coleccion "usuarios"
      await setDoc(doc(db, "usuarios", user.uid), {
        nombres: nombres.trim(),
        celular: celular.trim(),
        email: email.trim(),
      });

      alert("Cuenta creada correctamente");
      router.replace("/inicio");
    } catch (error: any) {
      alert("No se pudo crear la cuenta");
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#1e3a8a' }}>REGISTRATE AHORA</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Nombres:</Text>
        <TextInput
          placeholder='Coloca tus nombres'
          style={styles.input}
          onChangeText={(text) => setNombres(text)}
          value={nombres}
        />

        <Text style={styles.label}>Celular:</Text>
        <TextInput
          placeholder='Coloca tu celular'
          style={styles.input}
          maxLength={9}
          keyboardType='number-pad'
          onChangeText={(text) => setCelular(text)}
          value={celular}
        />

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
          placeholder='Minimo 6 caracteres'
          style={styles.input}
          secureTextEntry={true}
          onChangeText={(text) => setPassword(text)}
          value={password}
        />

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>
            {loading ? "Creando..." : "REGISTRARME"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.volver}>Ya tengo cuenta</Text>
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
  header: {
    marginBottom: 20,
  },
  formContainer: {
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
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 6,
  },
  input: {
    width: '100%',
    minHeight: 45,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 12,
  },
  button: {
    marginTop: 10,
    width: "100%",
    height: 50,
    backgroundColor: "#1e40af",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  volver: {
    marginTop: 15,
    textAlign: 'center',
    color: "#1e40af",
    fontWeight: "bold",
    fontSize: 16,
  }
})

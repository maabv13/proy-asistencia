# Control de Asistencia

App movil hecha con React Native (TSX), Expo Router y Firebase.

## Como ejecutarlo
1. Abrir la carpeta en Visual Studio Code
2. En la terminal: `npm install`
3. Luego: `npx expo install @react-navigation/drawer` (solo si sale error del Drawer)
4. `npx expo start` y escanear el QR con Expo Go (o presionar `w` para web)

## Firebase (configurar una vez)
- Authentication -> Metodo de acceso -> activar **Correo electronico/Contraseña**
- Firestore Database -> crear base de datos
- Firestore -> Reglas (para las pruebas del curso):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Colecciones
- `usuarios` -> datos de quien se registra en la app
- `empleados` -> DNI, nombre, cargo, celular (el id es el DNI)
- `asistencias` -> id = dni_fecha, con entrada y salida

## Pantallas
Login, Registro, Inicio, Marcar Asistencia, Empleados (CRUD), Reporte y Nosotros.
